import { useRef, useEffect, useState } from 'react';
import * as echarts from 'echarts';
import type { KBDocumentExt } from '../../data/mockKnowledgeBase';
import { clusterColors, clusterLabels } from '../../data/mockKnowledgeBase';
import { playSearchResult } from '../../utils/sounds';

interface Props {
  documents: KBDocumentExt[];
  searchQuery: string;
  searchResults: KBDocumentExt[];
  hoveredDoc: KBDocumentExt | null;
  onHoverDoc: (doc: KBDocumentExt | null) => void;
}

export default function VectorSpace({ documents, searchQuery, searchResults, hoveredDoc, onHoverDoc }: Props) {
  const chartRef = useRef<HTMLDivElement>(null);
  const instRef = useRef<echarts.ECharts | null>(null);
  const [animFrame, setAnimFrame] = useState(0);

  // Subtle animation loop
  useEffect(() => {
    const interval = setInterval(() => setAnimFrame((f) => f + 1), 50);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!chartRef.current) return;

    if (!instRef.current) {
      instRef.current = echarts.init(chartRef.current, 'dark');
    }

    const inst = instRef.current;
    const resultIds = new Set(searchResults.map((r) => r.id));
    const hoveredId = hoveredDoc?.id;

    // Prepare scatter data grouped by cluster
    const clusters = new Map<string, { name: string; data: [number, number, string, string, number][] }>();

    for (const doc of documents) {
      const c = doc.cluster;
      if (!clusters.has(c)) {
        clusters.set(c, { name: clusterLabels[c] || c, data: [] });
      }
      const isResult = resultIds.has(doc.id);
      const isHovered = doc.id === hoveredId;
      const size = isHovered ? 18 : isResult ? 14 : 6;
      // Subtle jitter animation
      const jitter = isResult ? Math.sin(animFrame * 0.1 + parseFloat(doc.id) * 100) * 0.005 : 0;
      clusters.get(c)!.data.push([
        doc.vector[0] + jitter,
        doc.vector[1] + jitter,
        doc.title,
        doc.id,
        size,
      ]);
    }

    const series: echarts.SeriesOption[] = [];
    for (const [cluster, { name, data }] of clusters) {
      series.push({
        name,
        type: 'scatter',
        data,
        symbolSize: (val: unknown) => (val as [number, number, string, string, number])[4],
        itemStyle: {
          color: clusterColors[cluster],
          opacity: 0.7,
          borderColor: '#ffffff',
          borderWidth: 0.5,
        },
        emphasis: {
          scale: 2,
          itemStyle: { opacity: 1 },
        },
      });
    }

    // Search query point
    if (searchQuery.trim()) {
      const qx = 0.4 + Math.sin(searchQuery.length * 0.3) * 0.15;
      const qy = 0.5 + Math.cos(searchQuery.length * 0.3) * 0.15;
      series.push({
        name: '搜索查询',
        type: 'effectScatter',
        data: [[qx, qy]],
        symbolSize: 20,
        rippleEffect: {
          brushType: 'stroke',
          scale: 4,
          period: 3,
        },
        itemStyle: {
          color: '#ffffff',
          shadowBlur: 20,
          shadowColor: '#D4AF37',
        },
        zlevel: 1,
      });

      // Lines from query to results
      for (const r of searchResults.slice(0, 5)) {
        series.push({
          type: 'lines',
          coordinateSystem: 'cartesian2d',
          polyline: false,
          data: [{
            coords: [[qx, qy], [r.vector[0], r.vector[1]]],
          }],
          lineStyle: {
            color: '#D4AF37',
            width: 0.5,
            opacity: 0.3,
            type: 'dashed',
          },
          zlevel: 0,
          silent: true,
          animation: false,
        } as echarts.SeriesOption);
      }
    }

    inst.setOption({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        backgroundColor: '#131820',
        borderColor: '#1E2836',
        textStyle: { color: '#E0E6ED', fontSize: 12 },
        formatter: (params: unknown) => {
          const p = params as { data?: unknown[] };
          if (!p.data || !Array.isArray(p.data) || p.data.length < 3) return '';
          const title = p.data[2] as string;
          const clusterId = documents.find((d) => d.id === p.data![3])?.cluster;
          const cat = clusterId ? clusterLabels[clusterId] : '';
          return `<strong>${title}</strong><br/><span style="color:#8B95A5">${cat}</span>`;
        },
      },
      legend: {
        bottom: 0,
        textStyle: { color: '#8B95A5', fontSize: 10 },
        itemWidth: 10,
        itemHeight: 10,
      },
      grid: { top: 10, right: 10, bottom: 50, left: 10 },
      xAxis: {
        type: 'value',
        min: -0.05,
        max: 1.05,
        show: false,
      },
      yAxis: {
        type: 'value',
        min: -0.05,
        max: 1.05,
        show: false,
      },
      series,
    }, true);

    // Click handler
    inst.off('click');
    inst.on('click', (params: unknown) => {
      const p = params as { data?: unknown[] };
      if (p.data && Array.isArray(p.data) && p.data.length >= 4) {
        const docId = p.data[3] as string;
        const doc = documents.find((d) => d.id === docId);
        if (doc) {
          onHoverDoc(doc);
          playSearchResult();
        }
      }
    });

    const handleResize = () => inst.resize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [documents, searchQuery, searchResults, hoveredDoc, animFrame, onHoverDoc]);

  return (
    <div className="relative">
      <div className="flex items-center gap-1.5 mb-2">
        <span className="text-[10px] text-text-secondary">RAG 向量空间投影</span>
        <span className="text-[10px] text-diamond-gold/60">
          · {documents.length} 篇文档 · 5 个知识簇
        </span>
      </div>
      <div ref={chartRef} className="w-full h-[340px]" />
    </div>
  );
}

import { useRef, useEffect, useState, useCallback } from 'react';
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
  const animRef = useRef(0);
  const [frame, setFrame] = useState(0);

  // Animation loop
  useEffect(() => {
    const id = setInterval(() => {
      animRef.current += 0.02;
      setFrame(animRef.current);
    }, 40);
    return () => clearInterval(id);
  }, []);

  const getClusterCentroid = useCallback((cluster: string): [number, number] => {
    const docs = documents.filter((d) => d.cluster === cluster);
    if (docs.length === 0) return [0.5, 0.5];
    const x = docs.reduce((s, d) => s + d.vector[0], 0) / docs.length;
    const y = docs.reduce((s, d) => s + d.vector[1], 0) / docs.length;
    return [x, y];
  }, [documents]);

  useEffect(() => {
    if (!chartRef.current) return;
    if (!instRef.current) {
      instRef.current = echarts.init(chartRef.current, 'dark');
    }
    const inst = instRef.current;
    const resultIds = new Set(searchResults.map((r) => r.id));
    const hoveredId = hoveredDoc?.id;
    const hasQuery = searchQuery.trim().length > 0;

    // Query position (varies by query string)
    const qx = 0.4 + Math.sin(searchQuery.length * 0.4) * 0.2;
    const qy = 0.5 + Math.cos(searchQuery.length * 0.4) * 0.15;

    // Group by cluster
    const clusters = new Map<string, { name: string; items: KBDocumentExt[] }>();
    for (const doc of documents) {
      if (!clusters.has(doc.cluster)) {
        clusters.set(doc.cluster, { name: clusterLabels[doc.cluster] || doc.cluster, items: [] });
      }
      clusters.get(doc.cluster)!.items.push(doc);
    }

    const series: echarts.SeriesOption[] = [];
    const graphic: echarts.GraphicComponentOption[] = [];

    // 1. Cluster region ellipses (subtle colored areas)
    for (const [cluster] of clusters) {
      const [cx, cy] = getClusterCentroid(cluster);
      const color = clusterColors[cluster];

      // Slightly animated floating label
      const floatX = Math.sin(frame * 0.7 + cx * 5) * 0.005;
      const floatY = Math.cos(frame * 0.7 + cy * 5) * 0.005;

      series.push({
        type: 'scatter',
        name: clusterLabels[cluster],
        data: [{
          value: [cx + floatX, cy + floatY],
          symbolSize: 0,
        }],
        markArea: {
          silent: true,
          data: [[
            { xAxis: cx - 0.1, yAxis: cy - 0.08, itemStyle: { color: `${color}08` } },
            { xAxis: cx + 0.1, yAxis: cy + 0.08, itemStyle: { color: `${color}03` } },
          ]],
        },
        z: 0,
      } as never);
    }

    // 2. Document points — one series per cluster with rich visual
    for (const [cluster, { name, items }] of clusters) {
      const color = clusterColors[cluster];
      const data: [number, number, string, string, number, number, string][] = [];

      for (const doc of items) {
        const isResult = resultIds.has(doc.id);
        const isHovered = doc.id === hoveredId;

        // Subtle orbiting animation
        const orbit = frame * 0.5 + parseFloat(doc.id.slice(3)) * 1.2;
        const jitterX = Math.cos(orbit) * 0.004;
        const jitterY = Math.sin(orbit) * 0.004;

        let size: number;
        let ptOpacity: number;
        if (isHovered) {
          size = 16;
          ptOpacity = 1;
        } else if (isResult) {
          size = 12;
          ptOpacity = 0.95;
        } else if (hasQuery) {
          size = 4;
          ptOpacity = 0.25;
        } else {
          size = 5;
          ptOpacity = 0.6;
        }

        data.push([
          doc.vector[0] + jitterX,
          doc.vector[1] + jitterY,
          doc.title,
          doc.id,
          size,
          ptOpacity,
          color,
        ]);
      }

      series.push({
        name,
        type: 'scatter',
        data,
        symbolSize: (val: unknown) => (val as number[])[4],
        itemStyle: {
          color: color,
          opacity: 0.7,
          borderColor: '#fff',
          borderWidth: 0,
          shadowBlur: 8,
          shadowColor: color,
        },
        emphasis: {
          scale: 2.5,
          itemStyle: {
            shadowBlur: 20,
            borderWidth: 2,
            borderColor: '#fff',
          },
        },
        z: 1,
      });
    }

    // 3. Search query point — glowing pulsing diamond
    if (hasQuery) {
      series.push({
        name: '搜索查询',
        type: 'effectScatter',
        data: [[qx, qy]],
        symbolSize: 22,
        rippleEffect: {
          brushType: 'stroke',
          scale: 5,
          period: 2.5,
        },
        itemStyle: {
          color: '#ffffff',
          shadowBlur: 25,
          shadowColor: '#D4AF37',
        },
        z: 3,
      });

      // 4. Connection lines from query to top results — with dash animation
      for (const r of searchResults.slice(0, 6)) {
        series.push({
          type: 'lines',
          coordinateSystem: 'cartesian2d',
          polyline: false,
          data: [{
            coords: [[qx, qy], [r.vector[0], r.vector[1]]],
          }],
          lineStyle: {
            color: '#D4AF37',
            width: 0.6,
            opacity: 0.35,
            type: 'dashed',
          },
          z: 2,
          silent: true,
          animation: false,
        } as echarts.SeriesOption);
      }
    }

    // 5. Graphic elements: cluster labels
    for (const [cluster] of clusters) {
      const [cx, cy] = getClusterCentroid(cluster);
      graphic.push({
        type: 'text',
        left: `${cx * 100}%`,
        top: `${(cy - 0.06) * 100}%`,
        style: {
          text: clusterLabels[cluster] || cluster,
          fill: clusterColors[cluster],
          fontSize: 10,
          fontWeight: 'bold',
          opacity: 0.5,
          fontFamily: 'sans-serif',
        },
        z: 10,
      });
    }

    inst.setOption({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(19, 24, 32, 0.95)',
        borderColor: '#1E2836',
        borderWidth: 1,
        padding: [12, 16],
        textStyle: { color: '#E0E6ED', fontSize: 12 },
        formatter: (params: unknown) => {
          const p = params as { data?: unknown[] };
          if (!p.data || !Array.isArray(p.data) || p.data.length < 3) return '';
          const title = p.data[2] as string;
          const clusterId = (p.data as string[])[3]
            ? documents.find((d) => d.id === (p.data as string[])[3])?.cluster
            : null;
          const cat = clusterId ? clusterLabels[clusterId] : '';
          const color = clusterId ? clusterColors[clusterId] : '#8B95A5';
          return `<div style="max-width:200px"><strong style="font-size:13px">${title}</strong><br/><span style="color:${color};font-size:11px">${cat}</span></div>`;
        },
      },
      grid: { top: 10, right: 10, bottom: 10, left: 10 },
      xAxis: { type: 'value', min: -0.02, max: 1.02, show: false, animation: false },
      yAxis: { type: 'value', min: -0.02, max: 1.02, show: false, animation: false },
      series,
      graphic,
      animationDuration: 500,
      animationEasing: 'cubicOut',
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
  }, [documents, searchQuery, searchResults, hoveredDoc, frame, getClusterCentroid, onHoverDoc]);

  return (
    <div className="relative">
      {/* Background grid decoration */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.03]" style={{ zIndex: 0 }}>
        <defs>
          <pattern id="vec-grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <circle cx="15" cy="15" r="0.5" fill="#D4AF37" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#vec-grid)" />
        <radialGradient id="vec-vignette" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="transparent" />
          <stop offset="100%" stopColor="#0A0E14" stopOpacity="0.4" />
        </radialGradient>
        <rect width="100%" height="100%" fill="url(#vec-vignette)" />
      </svg>

      <div className="flex items-center justify-between mb-1 relative z-10">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-text-secondary font-medium">RAG 向量空间投影</span>
          <span className="w-1 h-1 rounded-full bg-diamond-gold/40" />
          <span className="text-[10px] text-text-secondary/60">
            {documents.length} 文档 · 5 知识簇 · 768 维 → 2D t-SNE
          </span>
        </div>
        {searchQuery && (
          <span className="text-[10px] text-diamond-gold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-diamond-gold animate-pulse" />
            检索到 {searchResults.length} 个相关节点
          </span>
        )}
      </div>

      {/* Legend */}
      <div className="absolute bottom-2 left-2 flex flex-wrap gap-x-3 gap-y-1 z-10">
        {Object.entries(clusterColors).map(([key, color]) => (
          <div key={key} className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color, boxShadow: `0 0 4px ${color}` }} />
            <span className="text-[9px] text-text-secondary/70">{clusterLabels[key]}</span>
          </div>
        ))}
      </div>

      <div ref={chartRef} className="w-full h-[240px] relative z-[1]" />
    </div>
  );
}

import { useRef, useEffect, useMemo } from 'react';
import * as echarts from 'echarts';
import type { KBDocumentExt } from '../../data/mockKnowledgeBase';
import { clusterColors, clusterLabels } from '../../data/mockKnowledgeBase';
import { playSearchResult, playClick } from '../../utils/sounds';

interface Props {
  documents: KBDocumentExt[];
  searchQuery: string;
  searchResults: KBDocumentExt[];
  selectedDoc: KBDocumentExt | null;
  nearbyDocs: KBDocumentExt[];
  onSelectDoc: (doc: KBDocumentExt | null) => void;
  frame: number;
}

export default function VectorSpace({ documents, searchQuery, searchResults, selectedDoc, nearbyDocs, onSelectDoc, frame }: Props) {
  const chartRef = useRef<HTMLDivElement>(null);
  const instRef = useRef<echarts.ECharts | null>(null);

  const hasQuery = searchQuery.trim().length > 0;
  const resultIds = useMemo(() => new Set(searchResults.map((r) => r.id)), [searchResults]);
  const nearbyIds = useMemo(() => new Set(nearbyDocs.map((r) => r.id)), [nearbyDocs]);

  useEffect(() => {
    if (!chartRef.current) return;
    if (!instRef.current) {
      instRef.current = echarts.init(chartRef.current, 'dark');
    }
    const inst = instRef.current;

    // Query position
    const qx = 0.42 + Math.sin(searchQuery.length * 0.37) * 0.18;
    const qy = 0.48 + Math.cos(searchQuery.length * 0.37) * 0.12;

    // Build scatter data
    const series: echarts.SeriesOption[] = [];

    for (const [cluster, label] of Object.entries(clusterLabels)) {
      const color = clusterColors[cluster];
      const clusterDocs = documents.filter((d) => d.cluster === cluster);
      if (clusterDocs.length === 0) continue;

      const data: (number | string)[][] = [];

      for (const doc of clusterDocs) {
        const isSelected = doc.id === selectedDoc?.id;
        const isNearby = nearbyIds.has(doc.id);
        const isResult = resultIds.has(doc.id);
        const isDimmed = (hasQuery || selectedDoc) && !isSelected && !isNearby && !isResult;

        // Position with animation
        const seed = parseFloat(doc.id.slice(3)) * 1.3;
        let dx = 0;
        let dy = 0;

        if (isSelected) {
          // Shake effect
          dx = Math.sin(frame * 30 + seed) * 0.008 + Math.cos(frame * 45) * 0.006;
          dy = Math.cos(frame * 30 + seed) * 0.008 + Math.sin(frame * 42) * 0.006;
        } else {
          // Gentle orbit
          dx = Math.cos(frame * 0.6 + seed) * 0.003;
          dy = Math.sin(frame * 0.6 + seed) * 0.003;
        }

        let size: number;
        if (isSelected) size = 26;
        else if (isNearby) size = 16;
        else if (isResult) size = 13;
        else if (isDimmed) size = 4;
        else size = 8;

        data.push([
          doc.vector[0] + dx,
          doc.vector[1] + dy,
          doc.title,
          doc.id,
          doc.category,
          doc.author,
          size,
        ]);
      }

      series.push({
        name: label,
        type: 'scatter' as const,
        data,
        symbolSize: (val: unknown) => {
          const arr = val as (string | number)[];
          return arr[6] as number;
        },
        itemStyle: {
          color,
          borderColor: '#fff',
          borderWidth: 0,
          shadowBlur: 6,
          shadowColor: color,
          opacity: 0.75,
        },
        emphasis: {
          scale: 2.2,
          itemStyle: {
            shadowBlur: 24,
            borderWidth: 2,
            borderColor: '#fff',
          },
        },
        z: 2,
      });
    }

    // Connection lines: selected → nearby
    if (selectedDoc) {
      for (const nd of nearbyDocs) {
        series.push({
          type: 'lines' as const,
          coordinateSystem: 'cartesian2d',
          polyline: false,
          data: [{
            coords: [[selectedDoc.vector[0], selectedDoc.vector[1]], [nd.vector[0], nd.vector[1]]],
          }],
          lineStyle: {
            color: clusterColors[selectedDoc.cluster] || '#D4AF37',
            width: 1.2,
            opacity: 0.55,
            curveness: 0.15,
          },
          effect: {
            show: true,
            period: 2.5,
            trailLength: 0.3,
            symbol: 'circle',
            symbolSize: 3,
            color: clusterColors[selectedDoc.cluster] || '#D4AF37',
          },
          z: 3,
          silent: true,
          animation: false,
        });
      }
    }

    // Search query point
    if (hasQuery) {
      series.push({
        name: '检索向量',
        type: 'effectScatter' as const,
        data: [[qx, qy]],
        symbolSize: 18,
        rippleEffect: { brushType: 'stroke', scale: 4.5, period: 2.5 },
        itemStyle: { color: '#ffffff', shadowBlur: 20, shadowColor: '#D4AF37' },
        z: 4,
      });

      // Query → result connections
      for (const r of searchResults.slice(0, 5)) {
        series.push({
          type: 'lines' as const,
          coordinateSystem: 'cartesian2d',
          polyline: false,
          data: [{ coords: [[qx, qy], [r.vector[0], r.vector[1]]] }],
          lineStyle: { color: '#D4AF37', width: 0.5, opacity: 0.25, type: 'dashed' as const },
          z: 1,
          silent: true,
          animation: false,
        });
      }
    }

    // Cluster centroids for labels
    const centroids: Record<string, [number, number]> = {};
    for (const cluster of Object.keys(clusterLabels)) {
      const docs = documents.filter((d) => d.cluster === cluster);
      if (docs.length === 0) continue;
      const cx = docs.reduce((s, d) => s + d.vector[0], 0) / docs.length;
      const cy = docs.reduce((s, d) => s + d.vector[1], 0) / docs.length;
      centroids[cluster] = [cx, cy - 0.05];
    }

    inst.setOption({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(10, 14, 20, 0.95)',
        borderColor: (() => selectedDoc ? clusterColors[selectedDoc.cluster] || '#D4AF37' : '#1E2836')(),
        borderWidth: 1,
        padding: [12, 14],
        extraCssText: 'border-radius: 12px; backdrop-filter: blur(12px);',
        textStyle: { color: '#E0E6ED', fontSize: 12 },
        formatter: (params: unknown) => {
          const p = params as { data?: (string | number)[]; seriesName?: string };
          if (!p.data || !Array.isArray(p.data) || p.data.length < 4) return '';
          const title = p.data[2];
          const cat = p.data[4];
          const author = p.data[5];
          return `<div style="max-width:220px"><strong style="font-size:13px;color:#E0E6ED">${title}</strong><br/><span style="color:${clusterColors[(p.seriesName || '').toLowerCase()] || '#8B95A5'};font-size:11px">${cat}</span><br/><span style="color:#8B95A5;font-size:10px">作者: ${author}</span></div>`;
        },
      },
      grid: { top: 8, right: 8, bottom: 8, left: 8 },
      xAxis: { type: 'value' as const, min: -0.02, max: 1.02, show: false, animation: false },
      yAxis: { type: 'value' as const, min: -0.02, max: 1.02, show: false, animation: false },
      series,
      graphic: Object.entries(centroids).map(([cluster, [cx, cy]]) => ({
        type: 'text' as const,
        left: `${cx * 100}%`,
        top: `${cy * 100}%`,
        style: {
          text: (clusterLabels[cluster] || cluster).slice(0, 2),
          fill: clusterColors[cluster],
          fontSize: 9,
          fontWeight: 'bold',
          opacity: 0.45,
        },
        z: 8,
      })),
      animationDuration: 400,
      animationEasing: 'cubicOut',
    }, true);

    // Click handler
    inst.off('click');
    inst.on('click', (params: unknown) => {
      const p = params as { data?: (string | number)[] };
      if (p.data && Array.isArray(p.data) && p.data.length >= 4) {
        const docId = p.data[3] as string;
        const doc = documents.find((d) => d.id === docId);
        if (doc) {
          if (selectedDoc?.id === doc.id) {
            onSelectDoc(null);
          } else {
            onSelectDoc(doc);
            playSearchResult();
          }
        }
      } else {
        // Clicked empty space → deselect
        if (selectedDoc) {
          onSelectDoc(null);
          playClick();
        }
      }
    });

    const handleResize = () => inst.resize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [documents, searchQuery, searchResults, selectedDoc, nearbyDocs, nearbyIds, resultIds, hasQuery, frame, onSelectDoc]);

  return (
    <div className="relative">
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0, opacity: 0.04 }}>
        <defs>
          <pattern id="grid-dots" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="0.5" fill="#D4AF37" />
          </pattern>
          <radialGradient id="bg-glow-1" cx="30%" cy="40%" r="35%">
            <stop offset="0%" stopColor="#4FC3F7" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#4FC3F7" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="bg-glow-2" cx="70%" cy="60%" r="30%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-dots)" />
        <rect width="100%" height="100%" fill="url(#bg-glow-1)" />
        <rect width="100%" height="100%" fill="url(#bg-glow-2)" />
      </svg>

      <div className="flex items-center justify-between mb-1 relative z-10">
        <span className="text-[10px] text-text-secondary/70">
          {documents.length} 文档 · 5 知识簇 · t-SNE 投影
        </span>
        {selectedDoc && (
          <span className="text-[10px] text-diamond-gold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-diamond-gold animate-pulse" />
            已选中: {selectedDoc.title.slice(0, 16)}...
            <button
              onClick={(e) => { e.stopPropagation(); onSelectDoc(null); }}
              className="ml-1 text-text-secondary hover:text-text-primary"
            >
              ✕
            </button>
          </span>
        )}
      </div>

      <div ref={chartRef} className="w-full h-[320px] relative z-[1]" />

      {/* Bottom legend */}
      <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1 relative z-10">
        {Object.entries(clusterColors).map(([key, color]) => (
          <button
            key={key}
            className="flex items-center gap-1 group"
            onClick={() => {
              const firstDoc = documents.find((d) => d.cluster === key);
              if (firstDoc) onSelectDoc(firstDoc);
            }}
          >
            <span
              className="w-2 h-2 rounded-full transition-transform group-hover:scale-150"
              style={{ backgroundColor: color, boxShadow: `0 0 4px ${color}` }}
            />
            <span className="text-[9px] text-text-secondary/60 group-hover:text-text-secondary transition-colors">
              {clusterLabels[key]}
            </span>
          </button>
        ))}
        <span className="text-[9px] text-text-secondary/40 ml-2">点击节点查看关联</span>
      </div>
    </div>
  );
}

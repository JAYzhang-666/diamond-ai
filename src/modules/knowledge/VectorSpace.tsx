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
      instRef.current = echarts.init(chartRef.current, undefined, {
        devicePixelRatio: window.devicePixelRatio || 1,
      });
    }
    const inst = instRef.current;

    // Query anchor position
    const qx = 0.42 + Math.sin(searchQuery.length * 0.37) * 0.18;
    const qy = 0.48 + Math.cos(searchQuery.length * 0.37) * 0.12;

    const series: echarts.SeriesOption[] = [];

    // ---- Background: cluster halo regions ----
    const clusterCentroids: Record<string, [number, number]> = {};
    for (const cluster of Object.keys(clusterLabels)) {
      const docs = documents.filter((d) => d.cluster === cluster);
      if (docs.length < 2) continue;
      const cx = docs.reduce((s, d) => s + d.vector[0], 0) / docs.length;
      const cy = docs.reduce((s, d) => s + d.vector[1], 0) / docs.length;
      clusterCentroids[cluster] = [cx, cy];

      const color = clusterColors[cluster];
      // Subtle elliptical halo per cluster
      series.push({
        type: 'scatter' as const,
        name: `_halo_${cluster}`,
        data: [[cx, cy]],
        symbolSize: 60,
        itemStyle: { color: `${color}10`, borderColor: 'transparent' },
        silent: true,
        z: 0,
        animation: false,
      });
    }

    // ---- Main data points ----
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
        const seed = parseFloat(doc.id.slice(3)) * 1.3;

        // Position animation
        let dx = 0, dy = 0;
        if (isSelected) {
          dx = Math.sin(frame * 0.5 + seed) * 0.01 + Math.cos(frame * 0.7) * 0.008;
          dy = Math.cos(frame * 0.5 + seed) * 0.01 + Math.sin(frame * 0.65) * 0.008;
        } else {
          dx = Math.cos(frame * 0.025 + seed) * 0.002;
          dy = Math.sin(frame * 0.025 + seed) * 0.002;
        }

        let size: number;
        if (isSelected) size = 24;
        else if (isNearby) size = 15;
        else if (isResult) size = 12;
        else if (isDimmed) size = 3;
        else size = 7;

        data.push([
          doc.vector[0] + dx,
          doc.vector[1] + dy,
          doc.title,
          doc.id,
          doc.category,
          doc.author,
          size,
          isSelected ? 1 : isNearby ? 2 : isResult ? 3 : 0,
        ]);
      }

      series.push({
        name: label,
        type: 'scatter' as const,
        data,
        symbolSize: (val: unknown) => (val as (string | number)[])[6] as number,
        itemStyle: {
          color,
          borderColor: '#fff',
          borderWidth: 0,
          shadowBlur: 8,
          shadowColor: color,
          opacity: 0.8,
        },
        emphasis: {
          scale: 2,
          itemStyle: { shadowBlur: 20, borderWidth: 2, borderColor: '#fff', opacity: 1 },
        },
        z: 2,
      });
    }

    // ---- Connection lines: selected → nearby (with animated flow) ----
    if (selectedDoc && nearbyDocs.length > 0) {
      const selColor = clusterColors[selectedDoc.cluster] || '#D4AF37';
      for (const nd of nearbyDocs) {
        series.push({
          type: 'lines' as const,
          coordinateSystem: 'cartesian2d',
          polyline: false,
          data: [{ coords: [[selectedDoc.vector[0], selectedDoc.vector[1]], [nd.vector[0], nd.vector[1]]] }],
          lineStyle: { color: selColor, width: 1, opacity: 0.45, curveness: 0.2 },
          effect: {
            show: true,
            period: 3,
            trailLength: 0.25,
            symbol: 'circle',
            symbolSize: 2.5,
            color: selColor,
          },
          z: 3,
          silent: true,
          animation: false,
        });
      }
    }

    // ---- Search query anchor ----
    if (hasQuery) {
      series.push({
        name: '检索锚点',
        type: 'effectScatter' as const,
        data: [[qx, qy]],
        symbolSize: 16,
        rippleEffect: { brushType: 'stroke', scale: 5, period: 3 },
        itemStyle: { color: '#ffffff', shadowBlur: 24, shadowColor: '#D4AF37' },
        z: 5,
      });

      // Faint query→result guides
      for (const r of searchResults.slice(0, 5)) {
        series.push({
          type: 'lines' as const,
          coordinateSystem: 'cartesian2d',
          polyline: false,
          data: [{ coords: [[qx, qy], [r.vector[0], r.vector[1]]] }],
          lineStyle: { color: '#D4AF37', width: 0.4, opacity: 0.18, type: 'dashed' as const },
          z: 1,
          silent: true,
          animation: false,
        });
      }
    }

    // ---- Cluster labels (graphic) ----
    const graphic: echarts.GraphicComponentOption[] = Object.entries(clusterCentroids).map(([cluster, [cx, cy]]) => ({
      type: 'text' as const,
      left: `${cx * 100}%`,
      top: `${(cy - 0.04) * 100}%`,
      style: {
        text: clusterLabels[cluster] || cluster,
        fill: clusterColors[cluster],
        fontSize: 9,
        fontWeight: 'bold' as const,
        opacity: 0.4,
        fontFamily: 'system-ui, sans-serif',
        textShadowColor: clusterColors[cluster],
        textShadowBlur: 4,
      },
      z: 7,
    }));

    inst.setOption({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(6, 10, 16, 0.96)',
        borderColor: selectedDoc ? (clusterColors[selectedDoc.cluster] || '#D4AF37') : '#1E2836',
        borderWidth: 1,
        padding: [12, 14],
        extraCssText: 'border-radius: 12px; backdrop-filter: blur(16px);',
        textStyle: { color: '#E0E6ED', fontSize: 12 },
        formatter: (params: unknown) => {
          const p = params as { data?: (string | number)[]; seriesName?: string };
          if (!p.data || !Array.isArray(p.data) || p.data.length < 5) return '';
          return [
            `<strong style="font-size:13px;color:#E0E6ED">${p.data[2]}</strong>`,
            `<span style="color:${clusterColors[p.data[4] as string] || '#8B95A5'};font-size:11px">${p.data[4]}</span>`,
            `<span style="color:#8B95A5;font-size:10px">${p.data[5]}</span>`,
          ].join('<br/>');
        },
      },
      grid: { top: 4, right: 4, bottom: 4, left: 4 },
      xAxis: { type: 'value', min: 0, max: 1, show: false, animation: false },
      yAxis: { type: 'value', min: 0, max: 1, show: false, animation: false },
      series,
      graphic,
      animationDuration: 350,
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
            playClick();
          } else {
            onSelectDoc(doc);
            playSearchResult();
          }
        }
      } else {
        if (selectedDoc) { onSelectDoc(null); playClick(); }
      }
    });

    const handleResize = () => inst.resize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [documents, searchQuery, searchResults, selectedDoc, nearbyDocs, nearbyIds, resultIds, hasQuery, frame, onSelectDoc]);

  return (
    <div className="relative select-none">
      {/* Premium background */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
        <defs>
          {/* Micro-dot grid */}
          <pattern id="v-dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="8" cy="8" r="0.35" fill="#D4AF37" opacity="0.12" />
          </pattern>
          {/* Soft ambient lighting */}
          <radialGradient id="v-glow-blue" cx="25%" cy="35%" r="40%">
            <stop offset="0%" stopColor="#4FC3F7" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#4FC3F7" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="v-glow-gold" cx="75%" cy="65%" r="35%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="v-vignette" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="100%" stopColor="#0A0E14" stopOpacity="0.25" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#v-dots)" />
        <rect width="100%" height="100%" fill="url(#v-glow-blue)" />
        <rect width="100%" height="100%" fill="url(#v-glow-gold)" />
        <rect width="100%" height="100%" fill="url(#v-vignette)" />
      </svg>

      {/* Header */}
      <div className="flex items-center justify-between mb-1 relative z-10">
        <span className="text-[10px] text-text-secondary/60 font-medium tracking-wide">
          {documents.length} DOCUMENTS · 5 CLUSTERS · t-SNE PROJECTION
        </span>
        {selectedDoc && (
          <span className="text-[10px] text-diamond-gold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-diamond-gold animate-pulse" />
            {selectedDoc.title.slice(0, 20)}...
            <button
              onClick={(e) => { e.stopPropagation(); onSelectDoc(null); }}
              className="ml-1 px-1.5 py-0.5 rounded text-[9px] text-text-secondary/50 hover:text-text-primary hover:bg-surface-border transition-colors"
            >
              ESC
            </button>
          </span>
        )}
      </div>

      {/* Chart */}
      <div ref={chartRef} className="w-full h-[330px] relative z-[1]" />

      {/* Legend + hint */}
      <div className="flex items-center justify-between mt-1 relative z-10">
        <div className="flex flex-wrap gap-x-3 gap-y-0.5">
          {Object.entries(clusterColors).map(([key, color]) => (
            <button
              key={key}
              onClick={() => {
                const doc = documents.find((d) => d.cluster === key);
                if (doc) onSelectDoc(doc);
              }}
              className="flex items-center gap-1.5 group"
            >
              <span
                className="w-2 h-2 rounded-full transition-transform duration-150 group-hover:scale-[1.8]"
                style={{ backgroundColor: color, boxShadow: `0 0 5px ${color}60` }}
              />
              <span className="text-[9px] text-text-secondary/50 group-hover:text-text-secondary/80 transition-colors">
                {clusterLabels[key]}
              </span>
            </button>
          ))}
        </div>
        <span className="text-[9px] text-text-secondary/30">click node · see links</span>
      </div>
    </div>
  );
}

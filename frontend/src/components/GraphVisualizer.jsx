import React, { useRef, useEffect, useState } from 'react';
import ForceGraph2D from 'react-force-graph-2d';

export default function GraphVisualizer({ data }) {
  const fgRef = useRef();
  const containerRef = useRef();
  const [dimensions, setDimensions] = useState({ width: 0, height: 400 });

  // 1. مراقبة حجم الحاوية لجعل الـ Canvas متجاوب تماماً (Responsive)
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: window.innerWidth < 640 ? 320 : 450, // ارتفاع أقل للشاشات الصغيرة
        });
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // 2. ضبط الكاميرا وإيقاف المحرك بعد تحريك العُقد لتخفيف السكرول
  const handleEngineStop = () => {
    if (fgRef.current) {
      fgRef.current.zoomToFit(400, 30);
    }
  };

  return (
    <div 
      ref={containerRef} 
      className="w-full bg-stone-950 rounded-2xl border border-stone-800 relative overflow-hidden shadow-2xl min-h-[320px]"
    >
      {/* دليل أنواع العُقد (Responsive Legend) */}
      <div className="absolute top-3 left-3 right-3 sm:right-auto z-10 bg-stone-900/90 backdrop-blur-md p-2.5 rounded-xl border border-stone-800 text-[11px] sm:text-xs flex flex-wrap gap-2.5 sm:gap-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-500 inline-block" />
          <span className="text-stone-300">Person</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-blue-500 inline-block" />
          <span className="text-stone-300">Skill</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-500 inline-block" />
          <span className="text-stone-300">Job</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-purple-500 inline-block" />
          <span className="text-stone-300">Company</span>
        </div>
      </div>

      {/* الـ Canvas بأبعاد ديناميكية مع إلغاء سحب الشاشة للماوس عند السكرول */}
      {dimensions.width > 0 && (
        <ForceGraph2D
          ref={fgRef}
          width={dimensions.width}
          height={dimensions.height}
          graphData={data}
          nodeLabel="id"
          nodeColor={(node) => node.color || '#d97706'}
          nodeRelSize={6}
          linkColor={() => '#44403c'}
          linkWidth={1.5}
          linkDirectionalParticles={1} // تقليل النقاط المضيئة لتحسين الأداء
          linkDirectionalParticleSpeed={0.005}
          linkDirectionalParticleWidth={2}
          linkDirectionalParticleColor={() => '#fbbf24'}
          cooldownTicks={100} // إيقاف الحسابات بعد 100 حركة لتخفيف السكرول
          onEngineStop={handleEngineStop}
          enableZoomInteraction={false} // منع التعارض مع سكرول الموبايل
          nodeCanvasObject={(node, ctx, globalScale) => {
            const label = node.id;
            const fontSize = 11 / globalScale;
            ctx.font = `${fontSize}px Sans-Serif`;

            // رسم العقدة
            ctx.beginPath();
            ctx.arc(node.x, node.y, 5, 0, 2 * Math.PI, false);
            ctx.fillStyle = node.color || '#d97706';
            ctx.fill();

            // اسم العقدة
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#e7e5e4';
            ctx.fillText(label, node.x, node.y + 10);
          }}
        />
      )}
    </div>
  );
}
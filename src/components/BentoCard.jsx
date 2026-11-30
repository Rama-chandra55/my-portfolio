import { useRef, useState } from 'react';

export default function BentoCard({ children, className = '', as: Component = 'div', ...props }) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handlePointerMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  return (
    <Component
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-500/25 via-indigo-500/10 to-purple-500/20 p-[1px] shadow-[0_8px_32px_rgba(0,0,0,0.45)] transition-all duration-300 ${className}`}
      {...props}
    >
      {/* Inner glassmorphic surface with top-edge inner highlight */}
      <div className="relative h-full w-full rounded-[calc(1.5rem-1px)] bg-[#090818]/75 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]">
        {/* Interactive cursor-following radial spotlight glow in purple/indigo tones */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[calc(1.5rem-1px)] transition-opacity duration-300 motion-reduce:hidden"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, rgba(139, 92, 246, 0.18), rgba(99, 102, 241, 0.08) 42%, transparent 72%)`,
          }}
        />
        <div className="relative z-10 h-full w-full">{children}</div>
      </div>
    </Component>
  );
}

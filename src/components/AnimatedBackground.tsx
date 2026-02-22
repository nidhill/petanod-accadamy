import { useEffect, useRef } from "react";

const NUM_PARTICLES = 60;
const NUM_ORBS = 4;

const orbs = [
    { cx: "15%", cy: "20%", r: 420, color: "hsl(258 90% 66% / 0.13)", dur: "18s", delay: "0s" },
    { cx: "85%", cy: "70%", r: 340, color: "hsl(185 80% 50% / 0.1)", dur: "22s", delay: "-6s" },
    { cx: "70%", cy: "15%", r: 260, color: "hsl(310 70% 60% / 0.08)", dur: "26s", delay: "-12s" },
    { cx: "30%", cy: "85%", r: 300, color: "hsl(258 90% 66% / 0.07)", dur: "20s", delay: "-9s" },
];

/* Deterministic pseudo-random based on index */
const seededRand = (seed: number) => {
    const x = Math.sin(seed + 1) * 10000;
    return x - Math.floor(x);
};

const particles = Array.from({ length: NUM_PARTICLES }, (_, i) => ({
    id: i,
    x: seededRand(i * 7.1) * 100,
    y: seededRand(i * 3.3) * 100,
    size: 1 + seededRand(i * 5.7) * 2.5,
    opacity: 0.15 + seededRand(i * 2.9) * 0.5,
    dur: 4 + seededRand(i * 1.3) * 8,
    delay: seededRand(i * 4.1) * 8,
    driftX: (seededRand(i * 6.2) - 0.5) * 30,
    driftY: (seededRand(i * 8.5) - 0.5) * 30,
}));

const AnimatedBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    return (
        <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none" aria-hidden="true">

            {/* ── Dark base ── */}
            <div className="absolute inset-0" style={{ background: "hsl(240 15% 6%)" }} />

            {/* ── Subtle dot grid ── */}
            <div
                className="absolute inset-0 opacity-[0.07]"
                style={{
                    backgroundImage: "radial-gradient(circle, hsl(240 10% 70%) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                    animation: "gridDrift 30s linear infinite",
                }}
            />

            {/* ── Animated gradient orbs ── */}
            {orbs.map((orb, i) => (
                <div
                    key={i}
                    className="absolute rounded-full"
                    style={{
                        left: orb.cx,
                        top: orb.cy,
                        width: orb.r * 2,
                        height: orb.r * 2,
                        transform: "translate(-50%, -50%)",
                        background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
                        filter: "blur(40px)",
                        animation: `orbFloat ${orb.dur} ease-in-out infinite alternate`,
                        animationDelay: orb.delay,
                    }}
                />
            ))}

            {/* ── Floating particles ── */}
            <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                {particles.map((p) => (
                    <circle
                        key={p.id}
                        cx={`${p.x}%`}
                        cy={`${p.y}%`}
                        r={p.size}
                        fill={p.id % 3 === 0 ? "hsl(258 90% 75%)" : p.id % 3 === 1 ? "hsl(185 80% 65%)" : "hsl(0 0% 80%)"}
                        opacity={p.opacity}
                    >
                        <animateTransform
                            attributeName="transform"
                            type="translate"
                            values={`0,0; ${p.driftX},${p.driftY}; 0,0`}
                            dur={`${p.dur}s`}
                            begin={`${p.delay}s`}
                            repeatCount="indefinite"
                            calcMode="spline"
                            keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
                        />
                        <animate
                            attributeName="opacity"
                            values={`${p.opacity}; ${p.opacity * 0.3}; ${p.opacity}`}
                            dur={`${p.dur * 0.8}s`}
                            begin={`${p.delay}s`}
                            repeatCount="indefinite"
                            calcMode="spline"
                            keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
                        />
                    </circle>
                ))}
            </svg>

            {/* ── Shooting stars ── */}
            <div className="absolute inset-0">
                {[0, 1, 2].map((i) => (
                    <div
                        key={i}
                        className="absolute h-px"
                        style={{
                            top: `${15 + i * 25}%`,
                            left: "-10%",
                            width: "120px",
                            background: "linear-gradient(90deg, transparent, hsl(258 90% 75%), transparent)",
                            animation: `shootingStar ${10 + i * 7}s linear infinite`,
                            animationDelay: `${i * 4}s`,
                            opacity: 0.4,
                        }}
                    />
                ))}
            </div>

            {/* ── Top-center radial glow ── */}
            <div
                className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-25"
                style={{
                    background: "radial-gradient(ellipse at center top, hsl(258 90% 60%), transparent 70%)",
                    filter: "blur(20px)",
                    animation: "breathe 8s ease-in-out infinite",
                }}
            />

            {/* ── CSS keyframes injected inline ── */}
            <style>{`
        @keyframes orbFloat {
          0%   { transform: translate(-50%, -50%) scale(1); }
          33%  { transform: translate(calc(-50% + 40px), calc(-50% - 25px)) scale(1.08); }
          66%  { transform: translate(calc(-50% - 30px), calc(-50% + 35px)) scale(0.95); }
          100% { transform: translate(calc(-50% + 15px), calc(-50% + 10px)) scale(1.04); }
        }

        @keyframes gridDrift {
          0%   { background-position: 0 0; }
          100% { background-position: 40px 40px; }
        }

        @keyframes shootingStar {
          0%   { left: -15%; opacity: 0; }
          5%   { opacity: 0.5; }
          30%  { left: 115%; opacity: 0; }
          100% { left: 115%; opacity: 0; }
        }

        @keyframes breathe {
          0%, 100% { opacity: 0.2; transform: translateX(-50%) scaleY(1); }
          50%       { opacity: 0.35; transform: translateX(-50%) scaleY(1.15); }
        }
      `}</style>
        </div>
    );
};

export default AnimatedBackground;

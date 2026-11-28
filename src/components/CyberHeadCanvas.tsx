import React, {useEffect, useRef, useState} from 'react';

type ShaderMode = 'DOT_MATRIX' | 'VOXEL_GLITCH' | 'ASCII_MATRIX';

const BUST_IMAGE_SRC = '/src/assets/images/cyber_bust_sculpture_1795878451346.jpg';
const ASCII_RAMP = ' .:-=+*#%@';

interface GlitchBlock {
  rx: number;
  ry: number;
  rw: number;
  rh: number;
  speed: number;
  phase: number;
  depth: number;
  color: 'lime' | 'white';
  alpha: number;
}

const FLOATING_GLITCH_BLOCKS: GlitchBlock[] = [
  {rx: 0.14, ry: 0.41, rw: 0.14, rh: 0.022, speed: 1.7, phase: 0.2, depth: 1.45, color: 'lime', alpha: 0.88},
  {rx: 0.71, ry: 0.27, rw: 0.17, rh: 0.044, speed: 1.2, phase: 1.5, depth: 1.75, color: 'lime', alpha: 0.8},
  {rx: 0.65, ry: 0.34, rw: 0.12, rh: 0.032, speed: 2.1, phase: 2.4, depth: 0.85, color: 'lime', alpha: 0.55},
  {rx: 0.19, ry: 0.22, rw: 0.07, rh: 0.014, speed: 2.6, phase: 0.9, depth: 1.25, color: 'lime', alpha: 0.65},
  {rx: 0.74, ry: 0.56, rw: 0.09, rh: 0.016, speed: 1.9, phase: 3.1, depth: 1.55, color: 'lime', alpha: 0.72},
  {rx: 0.22, ry: 0.69, rw: 0.13, rh: 0.015, speed: 1.4, phase: 4.0, depth: 0.55, color: 'white', alpha: 0.25},
  {rx: 0.58, ry: 0.73, rw: 0.11, rh: 0.02, speed: 2.3, phase: 5.2, depth: 1.1, color: 'lime', alpha: 0.45},
  {rx: 0.32, ry: 0.14, rw: 0.05, rh: 0.012, speed: 2.8, phase: 1.1, depth: 0.65, color: 'white', alpha: 0.3},
];

export const CyberHeadCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({nx: 0, ny: 0, active: false});
  const modeRef = useRef<ShaderMode>('DOT_MATRIX');
  const pulseRef = useRef<number>(0);

  const [mode, setMode] = useState<ShaderMode>('DOT_MATRIX');
  const [renderPct, setRenderPct] = useState<number>(87);
  const [coords, setCoords] = useState({x: '36.1749', y: '-86.7676', z: '46.6827'});

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Offscreen sampler canvas
    const offscreen = document.createElement('canvas');
    const offCtx = offscreen.getContext('2d', {willReadFrequently: true});

    let imgLoaded = false;
    let gridCols = 0;
    let gridRows = 0;
    let lumGrid: Float32Array = new Float32Array(0);

    const img = new Image();
    img.src = BUST_IMAGE_SRC;

    const rebuildGrid = (w: number, h: number) => {
      if (!imgLoaded || !offCtx || w === 0 || h === 0) return;

      const cell = w < 460 ? 5 : 4;
      gridCols = Math.max(40, Math.floor(w / cell));
      gridRows = Math.max(40, Math.floor(h / cell));

      offscreen.width = gridCols;
      offscreen.height = gridRows;
      offCtx.clearRect(0, 0, gridCols, gridRows);

      const imgAspect = img.width / img.height;
      const gridAspect = gridCols / gridRows;
      let drawW = gridCols;
      let drawH = gridRows;
      if (gridAspect > imgAspect) {
        drawH = gridRows * 0.92;
        drawW = drawH * imgAspect;
      } else {
        drawW = gridCols * 0.92;
        drawH = drawW / imgAspect;
      }
      const dx = (gridCols - drawW) * 0.5;
      const dy = (gridRows - drawH) * 0.53;

      offCtx.drawImage(img, dx, dy, drawW, drawH);
      const pixels = offCtx.getImageData(0, 0, gridCols, gridRows).data;
      lumGrid = new Float32Array(gridCols * gridRows);

      for (let i = 0; i < gridCols * gridRows; i++) {
        const idx = i * 4;
        const r = pixels[idx];
        const g = pixels[idx + 1];
        const b = pixels[idx + 2];
        lumGrid[i] = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = parent.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuildGrid(rect.width, rect.height);
    };

    // Global window pointer tracking relative to canvas center for fluid all-direction follow
    const handleWindowPointerMove = (e: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const rawNx = (e.clientX - cx) / Math.max(240, rect.width * 0.75);
      const rawNy = (e.clientY - cy) / Math.max(220, rect.height * 0.75);
      const nx = Math.tanh(rawNx);
      const ny = Math.tanh(rawNy);

      pointerRef.current = {nx, ny, active: true};

      setCoords({
        x: (36.1749 + nx * 14.8).toFixed(4),
        y: (-86.7676 + ny * 9.6).toFixed(4),
        z: (46.6827 + (Math.abs(nx) - Math.abs(ny)) * 4.2).toFixed(4),
      });
    };

    const handleDocumentMouseLeave = () => {
      pointerRef.current.active = false;
      setCoords({x: '36.1749', y: '-86.7676', z: '46.6827'});
    };

    window.addEventListener('pointermove', handleWindowPointerMove, {passive: true});
    document.addEventListener('mouseleave', handleDocumentMouseLeave);

    let animId = 0;
    let time = 0;
    let lastPerf = performance.now();
    let smoothNx = 0;
    let smoothNy = 0;

    const render = (now: number = performance.now()) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastPerf) / 1000));
      lastPerf = now;

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) {
        if (!prefersReducedMotion) animId = requestAnimationFrame(render);
        return;
      }

      if (!prefersReducedMotion) {
        time += dt;
      }

      // Smooth frame-rate-independent exponential lerp/damping
      const idleNx = Math.sin(time * 0.65) * 0.22;
      const idleNy = Math.cos(time * 0.45) * 0.14;
      const targetNx = pointerRef.current.active ? pointerRef.current.nx : idleNx;
      const targetNy = pointerRef.current.active ? pointerRef.current.ny : idleNy;

      const damping = prefersReducedMotion ? 1 : 1 - Math.exp(-7.5 * dt);
      smoothNx += (targetNx - smoothNx) * damping;
      smoothNy += (targetNy - smoothNy) * damping;

      if (pulseRef.current > 0) {
        pulseRef.current = Math.max(0, pulseRef.current - dt * 1.8);
      }

      ctx.clearRect(0, 0, w, h);

      // Dynamic radial glow subtly tracking head center
      const glowCx = w * 0.49 + smoothNx * 26;
      const glowCy = h * 0.47 + smoothNy * 18;
      const bgGrad = ctx.createRadialGradient(glowCx, glowCy, 12, glowCx, glowCy, Math.min(w, h) * 0.54);
      bgGrad.addColorStop(0, 'rgba(223, 255, 0, 0.075)');
      bgGrad.addColorStop(0.45, 'rgba(255, 255, 255, 0.03)');
      bgGrad.addColorStop(1, 'rgba(10, 10, 10, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Vertical laser scanline position (0..1)
      const scanNorm = prefersReducedMotion ? 0.38 : (time * 0.22) % 1;
      const scanY = scanNorm * h;

      // Subtle glitch row trigger
      const glitchTick = Math.floor(time * 6);
      const activeGlitchRow1 = (glitchTick * 37) % Math.max(1, gridRows);
      const activeGlitchRow2 = (glitchTick * 73 + 19) % Math.max(1, gridRows);

      // 3D rotation angles driven by cursor
      const yaw = smoothNx * 0.28; // left/right 3D turn
      const pitch = -smoothNy * 0.22; // up/down 3D tilt
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const fov = 3.2;

      // Directional cursor-follow translation
      const followX = smoothNx * 22;
      const followY = smoothNy * 16;

      if (imgLoaded && gridCols > 0 && gridRows > 0) {
        const cellW = w / gridCols;
        const cellH = h / gridRows;
        const halfW = w * 0.5;
        const halfH = h * 0.5;
        const currentMode = modeRef.current;

        // Subtle underlying monochrome metallic relief in VOXEL_GLITCH mode
        if (currentMode === 'VOXEL_GLITCH') {
          const imgAspect = img.width / img.height;
          const canvasAspect = w / h;
          let drawW = w;
          let drawH = h;
          if (canvasAspect > imgAspect) {
            drawH = h * 0.92;
            drawW = drawH * imgAspect;
          } else {
            drawW = w * 0.92;
            drawH = drawW / imgAspect;
          }
          const baseDx = (w - drawW) * 0.5 + followX * 0.85;
          const baseDy = (h - drawH) * 0.53 + followY * 0.85;

          ctx.save();
          ctx.globalAlpha = 0.32;
          ctx.filter = 'contrast(122%) brightness(92%)';
          ctx.drawImage(img, baseDx, baseDy, drawW, drawH);
          ctx.restore();
        }

        if (currentMode === 'ASCII_MATRIX') {
          ctx.font = `700 ${Math.max(5, Math.floor(cellH * 1.15))}px "JetBrains Mono", monospace`;
          ctx.textBaseline = 'middle';
          ctx.textAlign = 'center';
        }

        for (let r = 0; r < gridRows; r++) {
          const pyBase = r * cellH;
          const nyLocal = (pyBase + cellH * 0.5 - halfH) / halfH;
          const distToScan = Math.abs(pyBase + followY - scanY);
          const inLaserBand = distToScan < 14;
          const inTrail = pyBase + followY < scanY && scanY - (pyBase + followY) < 48;

          let rowShift = 0;
          if (!prefersReducedMotion && (Math.abs(r - activeGlitchRow1) <= 1 || Math.abs(r - activeGlitchRow2) <= 1)) {
            rowShift = (glitchTick % 2 === 0 ? 1 : -1) * (5 + (glitchTick % 7));
          }

          for (let c = 0; c < gridCols; c++) {
            const lum = lumGrid[r * gridCols + c];
            if (lum < 0.055) continue;

            const hash = ((r * 73856093) ^ (c * 19349663)) & 255;

            // 3D volumetric surface elevation from luminance
            const nxLocal = (c * cellW + cellW * 0.5 - halfW) / halfW;
            const zLocal = (lum - 0.22) * 0.44;

            // Rotate in 3D space (yaw around Y, pitch around X)
            const x1 = nxLocal * cosY + zLocal * sinY;
            const z1 = -nxLocal * sinY + zLocal * cosY;
            const y2 = nyLocal * cosP - z1 * sinP;
            const z2 = nyLocal * sinP + z1 * cosP;

            const persp = fov / (fov - z2);
            const px = halfW + x1 * halfW * persp + followX + rowShift;
            const py = halfH + y2 * halfH * persp + followY;

            const isLimeSpark =
              inLaserBand ||
              (inTrail && hash > 210) ||
              (pulseRef.current > 0.15 && hash > 180) ||
              (hash === 17 && lum > 0.25) ||
              (hash === 131 && lum > 0.45 && Math.sin(time * 4 + r) > 0.3);

            if (currentMode === 'DOT_MATRIX') {
              const radius = Math.max(0.6, cellW * 0.48 * lum * persp);
              if (isLimeSpark) {
                ctx.fillStyle = `rgba(223, 255, 0, ${inLaserBand ? 1 : 0.85})`;
              } else {
                const shade = Math.min(255, Math.floor(65 + lum * 190));
                ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, ${0.35 + lum * 0.65})`;
              }
              ctx.beginPath();
              ctx.arc(px, py, radius, 0, Math.PI * 2);
              ctx.fill();
            } else if (currentMode === 'VOXEL_GLITCH') {
              if (lum < 0.28 && hash < 34) continue;
              const voxSize = Math.max(1.2, cellW * (0.45 + lum * 0.55) * persp);

              if (isLimeSpark) {
                const alpha = inLaserBand ? 0.95 : 0.72;
                ctx.fillStyle = `rgba(223, 255, 0, ${alpha})`;
              } else {
                const shade = Math.min(255, Math.floor(45 + lum * 215));
                const alpha = 0.25 + lum * 0.72;
                ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, ${alpha})`;
              }
              ctx.fillRect(px - voxSize * 0.5, py - voxSize * 0.5, voxSize, voxSize);

              if (lum > 0.58 && (r % 3 === 0 || c % 3 === 0)) {
                ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
                ctx.fillRect(px - cellW * 0.45, py - cellH * 0.45, cellW * 0.9, 0.7);
              }
            } else {
              // ASCII_MATRIX
              const charIdx = Math.min(ASCII_RAMP.length - 1, Math.floor(lum * ASCII_RAMP.length));
              const ch = ASCII_RAMP[charIdx];
              if (ch === ' ') continue;

              if (isLimeSpark) {
                ctx.fillStyle = `rgba(223, 255, 0, ${inLaserBand ? 1 : 0.85})`;
              } else {
                const shade = Math.min(255, Math.floor(75 + lum * 180));
                ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, ${0.4 + lum * 0.6})`;
              }
              ctx.fillText(ch, px, py);
            }
          }
        }
      }

      // Multi-plane depth parallax for floating neon lime & white glitch blocks
      FLOATING_GLITCH_BLOCKS.forEach((b, idx) => {
        const jitterX = prefersReducedMotion ? 0 : Math.sin(time * b.speed + b.phase) * 7;
        const flicker = prefersReducedMotion ? 1 : Math.sin(time * 5 + idx * 2.1) > -0.75 ? 1 : 0.3;
        const parallaxX = smoothNx * 26 * b.depth;
        const parallaxY = smoothNy * 18 * b.depth;

        ctx.fillStyle =
          b.color === 'lime'
            ? `rgba(223, 255, 0, ${b.alpha * flicker})`
            : `rgba(255, 255, 255, ${b.alpha * flicker})`;
        ctx.fillRect(
          b.rx * w + jitterX + parallaxX,
          b.ry * h + parallaxY,
          b.rw * w,
          b.rh * h,
        );
      });

      // Vertical Laser Scanline Beam + Subtle Glow Trail
      const trailGrad = ctx.createLinearGradient(0, scanY - 42, 0, scanY + 2);
      trailGrad.addColorStop(0, 'rgba(223, 255, 0, 0)');
      trailGrad.addColorStop(0.85, 'rgba(223, 255, 0, 0.14)');
      trailGrad.addColorStop(1, 'rgba(223, 255, 0, 0.35)');
      ctx.fillStyle = trailGrad;
      ctx.fillRect(0, scanY - 42, w, 44);

      ctx.strokeStyle = 'rgba(223, 255, 0, 0.85)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(w, scanY);
      ctx.stroke();

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    img.onload = () => {
      imgLoaded = true;
      resize();
      if (prefersReducedMotion) {
        render();
      }
    };

    resize();
    window.addEventListener('resize', resize);
    if (prefersReducedMotion) {
      render();
    } else {
      animId = requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handleWindowPointerMove);
      document.removeEventListener('mouseleave', handleDocumentMouseLeave);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  const handleCycleMode = () => {
    const order: ShaderMode[] = ['DOT_MATRIX', 'VOXEL_GLITCH', 'ASCII_MATRIX'];
    const next = order[(order.indexOf(mode) + 1) % order.length];
    setMode(next);
    pulseRef.current = 1;
    setRenderPct(next === 'DOT_MATRIX' ? 87 : next === 'VOXEL_GLITCH' ? 94 : 100);
  };

  return (
    <div
      ref={containerRef}
      onClick={handleCycleMode}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCycleMode();
        }
      }}
      aria-label={`Interactive pixelated cybernetic bust canvas. Current shader: ${mode}. Click to switch shader mode.`}
      className="relative w-full h-full min-h-[420px] lg:min-h-[540px] bg-[#0B0B0B] hud-grid-bg overflow-hidden cursor-crosshair select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#DFFF00]"
    >
      {/* Scanline texture overlay */}
      <div className="pointer-events-none absolute inset-0 hud-scanlines z-10" />

      {/* Pixel/Voxel/ASCII Shader Canvas */}
      <canvas ref={canvasRef} className="w-full h-full block" />

      {/* Corner '+' crosshair markers */}
      <span aria-hidden="true" className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 text-neutral-600 text-xs font-mono-tech z-20">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 text-neutral-600 text-xs font-mono-tech z-20">+</span>

      {/* Top-Left HUD Readout: >RENDERING... 87% */}
      <div className="pointer-events-none absolute top-4 left-5 z-20 flex items-start gap-2.5 text-[11px] font-mono-tech">
        <span className="text-neutral-400">×</span>
        <div className="leading-tight">
          <div className="text-neutral-300 tracking-wider">&gt;RENDERING...</div>
          <div className="text-[#DFFF00] font-bold">
            {renderPct}% · {mode}
          </div>
        </div>
      </div>

      {/* Top-Right Wireframe Globe */}
      <div className="pointer-events-none absolute top-4 right-5 z-20 flex items-center gap-3 text-neutral-400">
        <svg viewBox="0 0 40 24" className="w-10 h-6" fill="none" stroke="currentColor" strokeWidth="1">
          <ellipse cx="20" cy="12" rx="17" ry="10" />
          <ellipse cx="20" cy="12" rx="9" ry="10" />
          <line x1="3" y1="12" x2="37" y2="12" />
          <line x1="6" y1="7" x2="34" y2="7" />
          <line x1="6" y1="17" x2="34" y2="17" />
        </svg>
      </div>

      {/* Left Vertical Barcode Graphic */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:flex flex-col gap-[2px] absolute left-4 bottom-12 z-20 opacity-45"
      >
        {[3, 1, 4, 1, 2, 3, 1, 1, 4, 2, 1, 3, 2, 1, 4, 1, 2, 1, 3, 1].map((h, i) => (
          <div key={i} className="w-5 bg-neutral-300" style={{height: `${h}px`}} />
        ))}
      </div>

      {/* Coordinate HUD Box */}
      <div className="pointer-events-none absolute right-5 bottom-14 z-20 border border-[#DFFF00]/45 bg-[#0A0A0A]/85 px-3 py-2 text-[11px] font-mono-tech leading-relaxed text-[#DFFF00]">
        <div>X_{coords.x}</div>
        <div>Y_{coords.y}</div>
        <div>Z_{coords.z}</div>
      </div>

      {/* Bottom-Right Scene Label + Interactive Hint */}
      <div className="pointer-events-none absolute bottom-3 left-5 right-5 z-20 flex items-center justify-between text-[11px] font-mono-tech">
        <span className="text-neutral-500 uppercase tracking-wider">[ CLICK TO CYCLE SHADER ]</span>
        <span className="text-neutral-300 tracking-widest">//SCN_01</span>
      </div>
    </div>
  );
};

'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { useMotionRuntime } from '@/components/motion/MotionProvider';

interface LivingHeroArtProps {
  src: string;
  width: number;
  height: number;
  sizes: string;
}

const VERTEX_SHADER = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  vUv.y = 1.0 - vUv.y;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision mediump float;
uniform sampler2D uTexture;
uniform vec2 uCanvasSize;
uniform vec2 uImageSize;
uniform float uTime;
uniform vec2 uPointer;
varying vec2 vUv;

void main() {
  float canvasAspect = uCanvasSize.x / max(uCanvasSize.y, 1.0);
  float imageAspect = uImageSize.x / max(uImageSize.y, 1.0);

  // Compute object-fit: contain + object-position: right bottom UV mapping
  vec2 scale;
  if (canvasAspect > imageAspect) {
    scale = vec2(imageAspect / canvasAspect, 1.0);
  } else {
    scale = vec2(1.0, canvasAspect / imageAspect);
  }

  vec2 uv = vec2(
    (vUv.x - (1.0 - scale.x)) / scale.x,
    (vUv.y - (1.0 - scale.y)) / scale.y
  );

  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    gl_FragColor = vec4(0.0);
    return;
  }

  // Pin rooftop/boots (uv.y > 0.78) and core stance; let scarf (upper-right) & cloak (mid-right) flow
  float pinBottom = smoothstep(0.84, 0.42, uv.y);
  float rightWindZone = smoothstep(0.45, 0.92, uv.x) * pinBottom;
  float scarfZone = smoothstep(0.55, 0.95, uv.x) * smoothstep(0.46, 0.16, uv.y);

  float waveA = sin(uv.y * 13.0 - uTime * 2.2 + uv.x * 5.0);
  float waveB = cos(uv.x * 16.0 - uTime * 1.65 + uv.y * 7.0);
  float pointerGust = (uPointer.x - 0.5) * 0.0045;

  vec2 disp = vec2(
    (waveA * 0.0042 + waveB * 0.0022 + pointerGust) * (rightWindZone * 0.7 + scarfZone * 1.15),
    (waveB * 0.0034 + waveA * 0.0018) * (rightWindZone * 0.55 + scarfZone * 1.05)
  );

  vec2 sampleUv = uv + disp;
  if (sampleUv.x < 0.0 || sampleUv.x > 1.0 || sampleUv.y < 0.0 || sampleUv.y > 1.0) {
    gl_FragColor = vec4(0.0);
    return;
  }
  gl_FragColor = texture2D(uTexture, sampleUv);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * LivingHeroArt — Client
 *
 * Renders a lightweight WebGL1 wind-displacement shader over the hero wanderer
 * illustration so the scarf and cloak flow continuously like the reference
 * `.living__canvas`, while keeping `.living__img` as the SSR/LCP and
 * reduced-motion fallback.
 */
export function LivingHeroArt({ src, width, height, sizes }: LivingHeroArtProps) {
  const { motionEnabled } = useMotionRuntime();
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const imgEl = imgRef.current;
    const canvas = canvasRef.current;
    if (!container || !imgEl || !canvas) return;

    if (!motionEnabled) {
      canvas.removeAttribute('data-ready');
      return;
    }

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'aPosition');
    const uTexture = gl.getUniformLocation(program, 'uTexture');
    const uCanvasSize = gl.getUniformLocation(program, 'uCanvasSize');
    const uImageSize = gl.getUniformLocation(program, 'uImageSize');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uPointer = gl.getUniformLocation(program, 'uPointer');

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let disposed = false;
    let imageLoaded = false;
    let isVisible = true;
    let rafId = 0;
    let startTime = performance.now();
    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    const drawFrame = (now: number) => {
      if (disposed || !imageLoaded || !isVisible) {
        rafId = 0;
        return;
      }

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);

      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(uTexture, 0);
      gl.uniform2f(uCanvasSize, canvas.width, canvas.height);
      gl.uniform2f(uImageSize, width, height);
      gl.uniform1f(uTime, (now - startTime) * 0.001);
      gl.uniform2f(uPointer, pointer.x, pointer.y);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafId = window.requestAnimationFrame(drawFrame);
    };

    const uploadTexture = () => {
      if (disposed || !imgEl.complete || imgEl.naturalWidth === 0) return;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imgEl);
      imageLoaded = true;
      syncSize();
      canvas.setAttribute('data-ready', 'true');
      startTime = performance.now();
      if (isVisible && !rafId) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    if (imgEl.complete && imgEl.naturalWidth > 0) {
      uploadTexture();
    } else {
      imgEl.addEventListener('load', uploadTexture, { once: true });
    }

    const ro = new ResizeObserver(() => {
      syncSize();
    });
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && imageLoaded && !rafId) {
          rafId = window.requestAnimationFrame(drawFrame);
        } else if (!isVisible && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    const onPointerMove = (ev: PointerEvent) => {
      pointer.targetX = ev.clientX / Math.max(window.innerWidth, 1);
      pointer.targetY = ev.clientY / Math.max(window.innerHeight, 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      disposed = true;
      imgEl.removeEventListener('load', uploadTexture);
      canvas.removeAttribute('data-ready');
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [motionEnabled, src, width, height]);

  return (
    <div ref={containerRef} className="living" aria-hidden="true">
      <Image
        ref={imgRef}
        className="living__img"
        src={src}
        width={width}
        height={height}
        alt=""
        priority
        sizes={sizes}
        style={{ objectPosition: 'right bottom' }}
      />
      <canvas ref={canvasRef} className="living__canvas" />
    </div>
  );
}

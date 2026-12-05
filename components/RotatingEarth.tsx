"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function RotatingEarth() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let gl: WebGLRenderingContext | null = null;
    try {
      gl =
        (canvas.getContext("webgl", {
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }) as WebGLRenderingContext | null) ||
        (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
    } catch {
      gl = null;
    }

    if (!gl) {
      setWebglSupported(false);
      return;
    }

    // Vertex Shader: Fullscreen quad
    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_uv;
      void main() {
        v_uv = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    // Fragment Shader: Spherical Orthographic Projection with axial tilt and continuous rotation
    const fsSource = `
      precision highp float;
      varying vec2 v_uv;
      uniform sampler2D u_texture;
      uniform int u_is_dark;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_center;
      uniform float u_radius;

      #define PI 3.141592653589793

      // Rotate 3D vector around X axis (Earth axial tilt)
      vec3 rotateX(vec3 p, float a) {
        float c = cos(a), s = sin(a);
        return vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
      }

      // Rotate 3D vector around Y axis (Earth spin)
      vec3 rotateY(vec3 p, float a) {
        float c = cos(a), s = sin(a);
        return vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
      }

      void main() {
        // gl_FragCoord origin is lower-left
        vec2 p = gl_FragCoord.xy - u_center;
        float d = length(p);
        float r = u_radius;

        // Aura and atmosphere palette
        vec3 purpleAura = vec3(0.68, 0.16, 0.96); // Vivid violet / magenta
        vec3 cyanAura   = vec3(0.00, 0.88, 1.00); // Electric cyan

        // Sunrise horizon color progression across horizontal axis
        float horizonGrad = clamp((p.x / (r * 0.75)) * 0.5 + 0.5, 0.0, 1.0);
        vec3 horizonColor = mix(cyanAura, purpleAura, smoothstep(0.15, 0.85, horizonGrad));

        // Atmospheric thickness in pixels
        float atmosWidth = r * 0.14;
        float distFromRim = d - r;

        // 1. OUTSIDE THE SPHERE: Outer atmospheric sunrise glow
        if (d > r) {
          float haze = exp(-pow(max(0.0, distFromRim) / atmosWidth, 1.35));
          // Glow primarily visible above the horizon (upper hemisphere)
          float topMask = smoothstep(-r * 0.1, r * 0.45, p.y);
          if (u_is_dark == 1) {
            vec3 outerAura = horizonColor * haze * 1.45 * topMask;
            float alpha = clamp(haze * topMask * 0.95, 0.0, 1.0);
            gl_FragColor = vec4(outerAura, alpha);
          } else {
            // Light mode: seamless integration with #F5F5F0 footer background
            vec3 lightBg = vec3(0.9607843, 0.9607843, 0.9411765);
            float auraStrength = haze * topMask * 0.85;
            vec3 outerAura = mix(lightBg, horizonColor, auraStrength);
            gl_FragColor = vec4(outerAura, 1.0);
          }
          return;
        }

        // 2. INSIDE THE SPHERE: True 3D spherical geometry
        float z = sqrt(max(0.0, r * r - d * d));
        vec3 N = vec3(p.x / r, p.y / r, z / r);

        // Apply Earth's axial tilt (approx 21 degrees toward viewer)
        float tiltAngle = 0.366;
        vec3 Ntilted = rotateX(N, tiltAngle);

        // Continuous 360-degree rotation around vertical axis (52 seconds per revolution)
        float rotAngle = u_time * (2.0 * PI / 52.0);
        vec3 Nrot = rotateY(Ntilted, rotAngle);

        // Spherical UV projection
        float lon = atan(Nrot.x, Nrot.z);
        float lat = asin(clamp(Nrot.y, -1.0, 1.0));
        vec2 texCoord = vec2(lon / (2.0 * PI) + 0.5, lat / PI + 0.5);

        // Deep ocean base
        vec3 ocean = (u_is_dark == 1) ? vec3(0.015, 0.024, 0.048) : vec3(0.020, 0.030, 0.058);
        vec3 surface = ocean;

        // Sample Earth night lights & continents
        vec4 texColor = texture2D(u_texture, texCoord);
        float brightness = max(texColor.r, max(texColor.g, texColor.b));

        // Land subtle baseline
        vec3 land = (u_is_dark == 1) ? vec3(0.035, 0.048, 0.082) : vec3(0.048, 0.062, 0.102);
        surface = mix(ocean, land, smoothstep(0.02, 0.18, brightness));

        // City lights in champagne gold & warm solar amber
        vec3 cityGold = mix(vec3(0.92, 0.72, 0.38), vec3(1.0, 0.96, 0.78), smoothstep(0.3, 0.9, brightness));
        surface += cityGold * pow(brightness, 1.4) * 2.2;

        // Electric cyan pulse network across continental routes
        float dataRoutes = sin(lon * 48.0 + u_time * 2.5) * sin(lat * 36.0);
        if (dataRoutes > 0.88 && brightness > 0.08) {
          surface += cyanAura * 0.75;
        }

        // Inner rim atmospheric glow (Fresnel effect)
        float fresnel = pow(1.0 - N.z, 3.2);
        float horizonFade = smoothstep(-0.25, 0.55, N.y);
        vec3 innerRimAura = horizonColor * fresnel * 1.5 * horizonFade;

        // Subtle sunrise ambient glow (pure atmospheric color, no harsh white flare)
        float topPeak = smoothstep(0.75, 1.0, N.y) * pow(N.z, 1.2);
        vec3 sunriseAura = horizonColor * topPeak * 0.35;

        vec3 finalColor = surface + innerRimAura + sunriseAura;
        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    function compileShader(source: string, type: number): WebGLShader | null {
      if (!gl) return null;
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("Shader error:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vs = compileShader(vsSource, gl.VERTEX_SHADER);
    const fs = compileShader(fsSource, gl.FRAGMENT_SHADER);
    if (!vs || !fs) {
      setWebglSupported(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Program link error:", gl.getProgramInfoLog(program));
      setWebglSupported(false);
      return;
    }

    gl.useProgram(program);

    // Quad buffer
    const quadVertices = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1,
    ]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, quadVertices, gl.STATIC_DRAW);

    const posAttrib = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posAttrib);
    gl.vertexAttribPointer(posAttrib, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    const uTimeLoc = gl.getUniformLocation(program, "u_time");
    const uResLoc = gl.getUniformLocation(program, "u_resolution");
    const uCenterLoc = gl.getUniformLocation(program, "u_center");
    const uRadiusLoc = gl.getUniformLocation(program, "u_radius");
    const uTextureLoc = gl.getUniformLocation(program, "u_texture");
    const uIsDarkLoc = gl.getUniformLocation(program, "u_is_dark");

    // Create and load texture
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    // Placeholder 1x1 dark navy pixel while image loads
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([5, 10, 20, 255])
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const uploadTexture = (img: HTMLImageElement) => {
      if (!gl || !canvas || !texture) return;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        img
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    };

    const earthImage = new Image();
    earthImage.onload = () => {
      uploadTexture(earthImage);
    };
    earthImage.src = "/assets/earth_lights_2048.png";
    if (earthImage.complete && earthImage.naturalWidth > 0) {
      uploadTexture(earthImage);
    }

    // Enable blending for atmospheric haze
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let animationFrameId: number;
    const startTime = performance.now();

    const render = (now: number) => {
      if (!gl || !canvas || !container) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const displayWidth = Math.floor(container.clientWidth * dpr);
      const displayHeight = Math.floor(container.clientHeight * dpr);

      if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
        canvas.width = displayWidth;
        canvas.height = displayHeight;
        gl.viewport(0, 0, displayWidth, displayHeight);
      }

      // Responsive half-globe sizing:
      // Radius scales gracefully from ~320px on mobile up to ~720px on desktop
      const isMobile = container.clientWidth < 640;
      const isTablet = container.clientWidth < 1024;
      const baseRadius = isMobile
        ? container.clientWidth * 0.72
        : isTablet
        ? container.clientWidth * 0.52
        : Math.min(container.clientWidth * 0.44, 720);

      const radiusPx = baseRadius * dpr;
      const centerX = displayWidth * 0.5;

      // Position center deeper below the canvas bottom so the upper hemisphere
      // emerges with a majestic, wide horizon curve without encroaching on the section above
      const centerY = isMobile ? -radiusPx * 0.42 : -radiusPx * 0.50;

      gl.useProgram(program);
      gl.uniform2f(uResLoc, displayWidth, displayHeight);
      gl.uniform2f(uCenterLoc, centerX, centerY);
      gl.uniform1f(uRadiusLoc, radiusPx);

      // Elapsed time in seconds; freeze if user prefers reduced motion
      const elapsed = shouldReduceMotion ? 12.0 : (now - startTime) * 0.001;
      gl.uniform1f(uTimeLoc, elapsed);

      const isDark = document.documentElement.classList.contains("dark");
      gl.uniform1i(uIsDarkLoc, isDark ? 1 : 0);

      // Bind texture
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(uTextureLoc, 0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      // Continuous loop
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (gl && program) {
        gl.deleteProgram(program);
        if (vs) gl.deleteShader(vs);
        if (fs) gl.deleteShader(fs);
        if (buffer) gl.deleteBuffer(buffer);
        if (texture) gl.deleteTexture(texture);
      }
    };
  }, [shouldReduceMotion]);

  return (
    <div
      ref={containerRef}
      aria-label="Rotating 3D Earth Planetary Centerpiece"
      className="relative w-full h-[300px] sm:h-[360px] md:h-[420px] lg:h-[460px] overflow-hidden bg-[#F5F5F0] dark:bg-[#060608] transition-colors duration-700 flex items-center justify-center select-none isolate"
    >
      {/* 3D WebGL Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      {/* Fallback for environments without WebGL */}
      {!webglSupported && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-[#F5F5F0] dark:from-[#060608] to-[#e4e4dd] dark:to-[#0d1020]">
          <div className="w-[600px] h-[600px] rounded-full border border-[#00E5FF]/20 shadow-[0_0_80px_rgba(99,36,252,0.3)]" />
        </div>
      )}
    </div>
  );
}

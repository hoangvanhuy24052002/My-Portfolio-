import React, { useEffect, useRef } from 'react';

/**
 * 3D "flying through space" starfield drawn on a <canvas>.
 * Each star has an (x, y, z) position; every frame it moves toward the viewer (z decreases)
 * and is projected onto the screen with a simple perspective divide (x / z, y / z).
 * It sits fixed behind the whole page. Scrolling makes the stars rush faster (warp effect)
 * and the mouse tilts the view slightly.
 * No libraries: plain Canvas 2D + requestAnimationFrame.
 */
const STAR_COUNT_DESKTOP = 700;
const STAR_COUNT_MOBILE = 300;
const DEPTH = 1000;        // how far away new stars spawn
const BASE_SPEED = 0.6;    // cruising speed
const MAX_WARP = 22;       // extra speed while scrolling fast
const COLORS = ['#ffffff', '#cfe3ff', '#9cc7ff', '#ffe9c4'];

function StarField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars = [];
    let frameId = null;

    let warp = 0;                 // current extra speed from scrolling
    let lastScrollY = window.scrollY;
    const tilt = { x: 0, y: 0 };  // smoothed mouse offset
    const target = { x: 0, y: 0 };

    const makeStar = (z = Math.random() * DEPTH) => ({
      x: (Math.random() - 0.5) * 2000,
      y: (Math.random() - 0.5) * 2000,
      z,
      pz: z,
      size: Math.random() * 1.4 + 0.4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    });

    const resize = () => {
      const widthChanged = canvas.clientWidth !== width;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // phones resize the height when the address bar hides, so only rebuild stars when the width changes
      if (widthChanged) {
        const count = width < 768 ? STAR_COUNT_MOBILE : STAR_COUNT_DESKTOP;
        stars = Array.from({ length: count }, () => makeStar());
      }
    };

    const project = (star, z) => {
      const fov = width * 0.6;
      return {
        x: (star.x / z) * fov + width / 2 + tilt.x * (DEPTH / z) * 0.02,
        y: (star.y / z) * fov + height / 2 + tilt.y * (DEPTH / z) * 0.02,
      };
    };

    const draw = () => {
      // translucent fill leaves short trails behind fast stars
      ctx.fillStyle = warp > 2 ? 'rgba(5, 8, 22, 0.35)' : 'rgba(5, 8, 22, 1)';
      ctx.fillRect(0, 0, width, height);

      const speed = BASE_SPEED + warp;
      tilt.x += (target.x - tilt.x) * 0.05;
      tilt.y += (target.y - tilt.y) * 0.05;

      for (const star of stars) {
        star.pz = star.z;
        star.z -= speed;

        if (star.z <= 1) {
          Object.assign(star, makeStar(DEPTH));
          continue;
        }

        const p = project(star, star.z);
        if (p.x < -50 || p.x > width + 50 || p.y < -50 || p.y > height + 50) {
          Object.assign(star, makeStar(DEPTH));
          continue;
        }

        const closeness = 1 - star.z / DEPTH;           // 0 far … 1 near
        const radius = star.size * (0.3 + closeness * 2.2);
        ctx.globalAlpha = Math.min(1, 0.2 + closeness * 1.1);

        if (speed > 3) {
          // streak from previous position: the "warp" look
          const prev = project(star, star.pz + speed * 2);
          ctx.strokeStyle = star.color;
          ctx.lineWidth = radius;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        } else {
          ctx.fillStyle = star.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      warp *= 0.92; // ease back to cruising speed when scrolling stops
    };

    const loop = () => {
      draw();
      frameId = requestAnimationFrame(loop);
    };

    const onScroll = () => {
      const y = window.scrollY;
      warp = Math.min(MAX_WARP, warp + Math.abs(y - lastScrollY) * 0.25);
      lastScrollY = y;
    };

    const onMouseMove = (e) => {
      target.x = e.clientX - width / 2;
      target.y = e.clientY - height / 2;
    };

    // pause while the browser tab is hidden, to save battery
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frameId);
        frameId = null;
      } else if (!frameId && !reduceMotion) {
        frameId = requestAnimationFrame(loop);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    if (reduceMotion) {
      draw(); // one still frame of stars for people who turn animations off
    } else {
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('mousemove', onMouseMove);
      document.addEventListener('visibilitychange', onVisibility);
      frameId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frameId);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}

export default StarField;

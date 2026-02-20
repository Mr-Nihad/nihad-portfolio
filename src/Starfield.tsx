import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  r: number;   // radius
  a: number;   // alpha
  s: number;   // speed
  hue: number; // color hue
  tw: number;  // twinkle speed
};

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const starsRef = useRef<Star[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = Math.max(1, window.devicePixelRatio || 1);

    const makeStars = (w: number, h: number) => {
      const area = w * h;

      // أقل كثافة حتى ما يصير ثلج
      const smallCount = Math.floor(area / 22000);
      const bigCount = Math.floor(area / 85000);

      const stars: Star[] = [];

      const pickHue = () => {
        // ألوان نجوم خفيفة (أزرق/بنفسجي/وردي)
        const hues = [205, 220, 240, 265, 285, 305]; 
        return hues[Math.floor(Math.random() * hues.length)];
      };

      for (let i = 0; i < smallCount; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.9 + Math.random() * 1.4,     // صغار
          a: 0.20 + Math.random() * 0.55,
          s: 0.02 + Math.random() * 0.06,   // حركة بطيئة جداً
          hue: pickHue(),
          tw: 0.6 + Math.random() * 1.4,
        });
      }

      for (let i = 0; i < bigCount; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 2.6 + Math.random() * 4.6,     // كبار
          a: 0.25 + Math.random() * 0.55,
          s: 0.01 + Math.random() * 0.04,
          hue: pickHue(),
          tw: 0.4 + Math.random() * 1.1,
        });
      }

      starsRef.current = stars;
    };

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeStars(w, h);
    };

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;

      ctx.clearRect(0, 0, w, h);

      const t = Date.now() * 0.001;

      for (const st of starsRef.current) {
        // حركة بطيئة جداً (مو ثلج)
        st.y += st.s;
        if (st.y > h + 8) st.y = -8;

        // twinkle
        const twinkle = 0.25 * Math.sin(t * st.tw + (st.x + st.y) * 0.01);
        const alpha = Math.min(1, Math.max(0, st.a + twinkle));

        const isBig = st.r > 2.3;

        // لون نجمة خفيف
        const color = `hsla(${st.hue}, 90%, ${isBig ? 78 : 85}%, ${alpha})`;

        ctx.beginPath();
        ctx.fillStyle = color;

        // Glow للنجوم الكبار فقط
        if (isBig) {
          ctx.shadowColor = `hsla(${st.hue}, 95%, 70%, 0.35)`;
          ctx.shadowBlur = 18;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "fixed", inset: 0, zIndex: -3, pointerEvents: "none" }}
    />
  );
}
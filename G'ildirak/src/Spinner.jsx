import { useRef, useState } from "react";

const Spinner = () => {
  const canvasRef = useRef(null);

  const items = [
    { text: "Hindiston", color: "#2563eb" },
    { text: "Afrika", color: "#dc2626" },
    { text: "Amerika", color: "#16a34a" },
    { text: "Koreya", color: "#facc15" },
    { text: "O'zbekiston", color: "#a52a2a" },
    { text: "Turkiya", color: "#ff69b4" },
    { text: "Ispaniya", color: "#00ced1" },
    { text: "Angliya", color: "#8a2be2" },
  ];

  const [angle, setAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);

  const size = 400;
  const center = size / 2;
  const radius = center;
  const arc = (2 * Math.PI) / items.length;

  const drawWheel = (rotation = 0) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, size, size);

    items.forEach((item, i) => {
      const start = arc * i + rotation;
      const end = start + arc;

      ctx.beginPath();
      ctx.fillStyle = item.color;
      ctx.moveTo(center, center);
      ctx.arc(center, center, radius, start, end);
      ctx.fill();

      ctx.save();
      ctx.translate(center, center);
      ctx.rotate(start + arc / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "#fff";
      ctx.font = "bold 18px sans-serif";
      ctx.fillText(item.text, radius - 20, 5);
      ctx.restore();
    });

    ctx.beginPath();
    ctx.fillStyle = "#fff";
    ctx.arc(center, center, 30, 0, Math.PI * 2);
    ctx.fill();
  };

  const spin = () => {
    if (spinning) return;
    setSpinning(true);

    let spinAngle = Math.random() * 3000 + 2000;
    let current = angle;
    const duration = 3000;
    const start = performance.now();

    const animate = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);

      const newAngle = current + spinAngle * ease;
      setAngle(newAngle);
      drawWheel((newAngle * Math.PI) / 180);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setSpinning(false);
      }
    };

    requestAnimationFrame(animate);
  };

  setTimeout(() => drawWheel((angle * Math.PI) / 180), 0);

  return (
    <div className="flex flex-col items-center gap-6 mt-10 relative">
     <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-10">

       <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] 
        border-r-transparent border-t-[20px] border-t-black"/>
       </div>

      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        className="rounded-full shadow-xl"
      />

      <button onClick={spin}
       className="p-5 px-10 text-lg">AYLANTIR 🎯</button>
    </div>
  );
};

export default Spinner;
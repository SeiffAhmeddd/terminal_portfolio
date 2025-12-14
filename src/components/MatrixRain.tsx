import React, { useEffect, useRef } from 'react';

interface MatrixRainProps {
  onExit: () => void;
}

export const MatrixRain: React.FC<MatrixRainProps> = ({ onExit }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン';
    const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const nums = '0123456789';
    const alphabet = katakana + latin + nums;

    const fontSize = 16;
    const columns = Math.floor(canvas.width / fontSize);

    const drops: number[] = [];
    for (let i = 0; i < columns; i++) {
        drops[i] = 1;
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      ctx.font = '900 120px "Orbitron", monospace'; // Heavy weight for title feel
      ctx.fillStyle = 'rgba(0, 255, 136, 0.15)'; // Slightly more visible
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      // Add Matrix-likeglow
      ctx.shadowColor = '#00ff88';
      ctx.shadowBlur = 20;

      ctx.fillText('PSYCHO', canvas.width / 2, canvas.height / 2);
      ctx.restore();

      ctx.fillStyle = '#00ff88'; // Terminal Theme Green
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 30);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <div 
        className="absolute inset-0 z-50 bg-black cursor-pointer overflow-hidden" 
        onClick={onExit}
    >
      <canvas ref={canvasRef} className="block" />
      <div className="absolute bottom-4 right-4 text-terminal-green text-xs font-mono opacity-50">
        Click anywhere to exit the Matrix
      </div>
    </div>
  );
};

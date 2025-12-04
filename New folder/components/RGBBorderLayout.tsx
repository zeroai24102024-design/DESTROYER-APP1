import React, { useState, useEffect } from 'react';

interface RGBBorderLayoutProps {
  children: React.ReactNode;
}

const RGBBorderLayout: React.FC<RGBBorderLayoutProps> = ({ children }) => {
  const [hue, setHue] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setHue((prevHue) => (prevHue + 45) % 360);
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const borderColor = `hsl(${hue}, 100%, 50%)`;
  const shadowColor = `hsla(${hue}, 100%, 50%, 0.5)`;

  return (
    <div className="min-h-screen w-full p-4 md:p-8 flex items-center justify-center bg-black">
      <div 
        className="w-full max-w-6xl min-h-[90vh] bg-neutral-900 rounded-3xl border-4 rgb-border-transition relative overflow-hidden flex flex-col"
        style={{ 
          borderColor: borderColor,
          boxShadow: `0 0 30px -5px ${shadowColor}`
        }}
      >
         {/* Ambient Glow Background Effect inside the container */}
         <div 
            className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 rgb-border-transition"
            style={{ backgroundColor: borderColor }}
         />
         
        {children}
      </div>
    </div>
  );
};

export default RGBBorderLayout;

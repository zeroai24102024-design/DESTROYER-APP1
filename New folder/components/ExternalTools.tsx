import React, { useEffect, useState } from 'react';

interface ExternalToolsProps {
  onOpenYoutube: () => void;
}

const ExternalTools: React.FC<ExternalToolsProps> = ({ onOpenYoutube }) => {
  const [toggle, setToggle] = useState(false);

  // Animation toggle every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setToggle(prev => !prev);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const borderStyle = {
    boxShadow: toggle ? '-4px -4px 0px 0px white' : '0px 0px 0px 0px transparent',
    transform: toggle ? 'translate(2px, 2px)' : 'translate(0px, 0px)',
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
      {/* YouTube Button */}
      <button
        onClick={onOpenYoutube}
        className="w-12 h-12 bg-red-600 rounded flex items-center justify-center transition-all duration-300 ease-linear hover:brightness-110"
        style={borderStyle}
        title="WATCH ON YOUTUBE"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-white">
          <path fillRule="evenodd" d="M1.66 6A3 3 0 0 1 4.657 3h14.686A3 3 0 0 1 22.34 6v12a3 3 0 0 1-2.997 3H4.657A3 3 0 0 1 1.66 18V6Zm13.772 5.153-6.173-3.702a1.003 1.003 0 0 0-1.52.866v7.404a1.003 1.003 0 0 0 1.52.866l6.173-3.702a1.003 1.003 0 0 0 0-1.732Z" clipRule="evenodd" />
        </svg>
      </button>

      {/* Google Button */}
      <a
        href="https://www.google.com"
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 bg-blue-600 rounded flex items-center justify-center transition-all duration-300 ease-linear hover:brightness-110"
        style={borderStyle}
        title="SEARCH GOOGLE"
      >
         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-white">
           <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm4.28 10.28a.75.75 0 0 0 0-1.06l-3-3a.75.75 0 1 0-1.06 1.06l1.72 1.72H8.25a.75.75 0 0 0 0 1.5h5.69l-1.72 1.72a.75.75 0 1 0 1.06 1.06l3-3Z" clipRule="evenodd" />
         </svg>
         <span className="font-black text-white text-xs absolute">G</span>
      </a>
    </div>
  );
};

export default ExternalTools;
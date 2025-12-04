import React, { useState, useEffect } from 'react';
import { XMarkIcon, MagnifyingGlassIcon, PlayIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

interface YouTubePanelProps {
  onClose: () => void;
  apiKey: string;
}

interface VideoResult {
  id: { videoId: string };
  snippet: {
    title: string;
    thumbnails: { medium: { url: string } };
    channelTitle: string;
    publishedAt: string;
  };
}

const YouTubePanel: React.FC<YouTubePanelProps> = ({ onClose, apiKey }) => {
  const [query, setQuery] = useState('');
  const [videos, setVideos] = useState<VideoResult[]>([]);
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Default search on load to populate the list
  useEffect(() => {
    searchVideos('AI technology future');
  }, []);

  const searchVideos = async (q: string) => {
    if (!q.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=20&q=${encodeURIComponent(q)}&type=video&key=${apiKey}`
      );
      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error.message || 'YouTube API Error');
      }
      
      setVideos(data.items || []);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'FAILED TO FETCH VIDEOS');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    searchVideos(query);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-xl bg-neutral-900 h-full border-l border-neutral-700 shadow-2xl flex flex-col animate-[slideIn_0.3s_ease-out] relative">
         
         {/* Header */}
         <div className="p-4 border-b border-neutral-800 flex justify-between items-center bg-black">
            <h3 className="font-bold text-red-500 flex items-center gap-2 text-lg tracking-tighter uppercase">
               <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
               YOUTUBE UPLINK
            </h3>
            <button onClick={onClose} className="text-neutral-400 hover:text-white transition-colors">
               <XMarkIcon className="w-6 h-6" />
            </button>
         </div>

         {/* Content Area */}
         <div className="flex-1 flex flex-col min-h-0 bg-neutral-900">
           
           {/* Player Section */}
           {selectedVideoId ? (
             <div className="w-full aspect-video bg-black border-b border-neutral-800 relative group">
                <iframe 
                    width="100%" 
                    height="100%" 
                    src={`https://www.youtube.com/embed/${selectedVideoId}?autoplay=1`}
                    title="YouTube video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="w-full h-full"
                ></iframe>
                <button 
                  onClick={() => setSelectedVideoId(null)}
                  className="absolute top-2 right-2 bg-black/50 hover:bg-red-600 text-white p-1 rounded transition-colors opacity-0 group-hover:opacity-100"
                >
                  <XMarkIcon className="w-4 h-4" />
                </button>
             </div>
           ) : (
             <div className="p-8 text-center text-neutral-600 border-b border-neutral-800 bg-neutral-900/50">
                <PlayIcon className="w-12 h-12 mx-auto mb-2 opacity-20" />
                <p className="text-xs font-mono uppercase">SELECT A VIDEO TRANSMISSION</p>
             </div>
           )}

           {/* Search Bar */}
           <div className="p-4 bg-black border-b border-neutral-800">
             <form onSubmit={handleSearch} className="relative">
               <input 
                 type="text" 
                 value={query}
                 onChange={(e) => setQuery(e.target.value)}
                 placeholder="SEARCH DATABASE..."
                 className="w-full bg-neutral-900 border border-neutral-700 p-3 pl-10 text-white focus:border-red-500 focus:outline-none transition-colors rounded-none font-mono text-sm uppercase"
               />
               <MagnifyingGlassIcon className="w-5 h-5 text-neutral-500 absolute left-3 top-3.5" />
               <button 
                 type="submit"
                 className="absolute right-1 top-1 bottom-1 px-4 bg-neutral-800 hover:bg-neutral-700 text-xs font-bold transition-colors uppercase"
               >
                 SCAN
               </button>
             </form>
           </div>

           {/* Results List */}
           <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
             {loading && (
               <div className="text-center py-8">
                 <div className="inline-block w-6 h-6 border-2 border-red-500 border-t-transparent rounded-full animate-spin mb-2"></div>
                 <p className="text-xs text-red-500 font-mono uppercase">FETCHING DATA...</p>
               </div>
             )}

             {error && (
               <div className="p-4 bg-red-900/20 border border-red-800/50 text-red-500 text-xs font-mono flex items-start gap-2 uppercase">
                 <ExclamationTriangleIcon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                 <span>{error}</span>
               </div>
             )}

             {!loading && !error && videos.length === 0 && (
               <p className="text-center text-neutral-500 text-xs py-8 uppercase">NO RESULTS FOUND.</p>
             )}

             {videos.map((video) => (
               <div 
                 key={video.id.videoId} 
                 onClick={() => setSelectedVideoId(video.id.videoId)}
                 className={`flex gap-3 p-2 hover:bg-neutral-800 cursor-pointer group transition-colors border border-transparent hover:border-neutral-700 ${selectedVideoId === video.id.videoId ? 'bg-neutral-800 border-red-900' : ''}`}
               >
                  <div className="relative w-32 aspect-video bg-black flex-shrink-0 overflow-hidden">
                    <img 
                      src={video.snippet.thumbnails.medium.url} 
                      alt={video.snippet.title} 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                       <PlayIcon className="w-8 h-8 text-white drop-shadow-lg" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                    <h4 className="text-sm font-bold text-neutral-200 line-clamp-2 group-hover:text-red-500 transition-colors leading-tight uppercase">
                      {video.snippet.title}
                    </h4>
                    <p className="text-[10px] text-neutral-500 font-mono uppercase">
                      {video.snippet.channelTitle}
                    </p>
                  </div>
               </div>
             ))}
           </div>
         </div>
      </div>
    </div>
  );
};

export default YouTubePanel;
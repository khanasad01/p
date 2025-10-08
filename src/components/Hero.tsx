import React, { useState } from 'react';
import { Upload, Mic, Globe, Shield } from 'lucide-react';

const Hero: React.FC = () => {
  const [inputType, setInputType] = useState('text');
  const [content, setContent] = useState('');
  const [isListening, setIsListening] = useState(false);

  const handleVerify = () => {
    if (content.trim()) {
      // Verification logic would go here
      console.log('Verifying:', content);
    }
  };

  const startVoiceInput = () => {
    setIsListening(true);
    // Voice recognition would be implemented here
    setTimeout(() => setIsListening(false), 3000);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 overflow-hidden">
      {/* Background Map */}
      <div className="absolute inset-0 opacity-30">
        <img 
          src="https://d64gsuwffb70l.cloudfront.net/68d1195ba9eaf6ec95a33938_1758534017220_9f34d753.webp"
          alt="Global Truth Network"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-20 pb-16">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <Shield className="w-12 h-12 text-green-400 mr-3" />
            <h1 className="text-5xl md:text-7xl font-bold text-white">
              Truth<span className="text-green-400">Net</span>
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-blue-100 mb-4">
            The Internet's Immune System
          </p>
          <p className="text-lg text-blue-200 max-w-3xl mx-auto mb-8">
            Verify any content instantly — text, audio, video, images, or URLs. 
            Real-time multimodal misinformation detection in 20+ languages.
          </p>
        </div>

        {/* Verification Interface */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <h2 className="text-2xl font-semibold text-white mb-6 text-center">
              Verify Content Instantly
            </h2>
            
            {/* Input Type Selector */}
            <div className="flex flex-wrap gap-2 mb-6 justify-center">
              {[
                { type: 'text', label: 'Text', icon: '📝' },
                { type: 'url', label: 'URL', icon: '🔗' },
                { type: 'image', label: 'Image', icon: '🖼️' },
                { type: 'audio', label: 'Audio', icon: '🎵' }
              ].map(({ type, label, icon }) => (
                <button
                  key={type}
                  onClick={() => setInputType(type)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    inputType === type
                      ? 'bg-green-500 text-white'
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  {icon} {label}
                </button>
              ))}
            </div>

            {/* Input Area */}
            <div className="mb-6">
              {inputType === 'text' && (
                <div className="relative">
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Paste text, claim, or news article to verify..."
                    className="w-full h-32 p-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200 resize-none focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                  <button
                    onClick={startVoiceInput}
                    className={`absolute bottom-4 right-4 p-2 rounded-full transition-all ${
                      isListening 
                        ? 'bg-red-500 animate-pulse' 
                        : 'bg-blue-500 hover:bg-blue-600'
                    }`}
                  >
                    <Mic className="w-5 h-5 text-white" />
                  </button>
                </div>
              )}
              
              {inputType === 'url' && (
                <input
                  type="url"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Enter URL to verify..."
                  className="w-full p-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              )}
              
              {(inputType === 'image' || inputType === 'audio') && (
                <div className="border-2 border-dashed border-white/30 rounded-lg p-8 text-center">
                  <Upload className="w-12 h-12 text-blue-200 mx-auto mb-4" />
                  <p className="text-blue-200 mb-2">
                    Drop your {inputType} file here or click to browse
                  </p>
                  <input
                    type="file"
                    accept={inputType === 'image' ? 'image/*' : 'audio/*'}
                    className="hidden"
                  />
                  <button className="text-green-400 hover:text-green-300 underline">
                    Choose File
                  </button>
                </div>
              )}
            </div>

            {/* Verify Button */}
            <button
              onClick={handleVerify}
              disabled={!content.trim()}
              className="w-full py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold rounded-lg hover:from-green-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              🔍 Verify Truth Score
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
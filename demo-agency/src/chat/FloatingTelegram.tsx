import { useState } from 'react';
import { FaTelegram } from 'react-icons/fa';
import { useAppContext } from '../contexts/AppContext';
import { siteSettings } from '../contents/siteContents';

export function FloatingTelegram() {
  const { language } = useAppContext();
  const settings = siteSettings();
  const [isHovered, setIsHovered] = useState(false);

  // Check if Telegram exists in socialLinks
  const telegramLink = settings?.socialLinks?.find(
    (link) => link.platform === 'telegram'
  );

  if (!telegramLink) return null;

  const handleClick = () => {
    window.open(telegramLink.url, '_blank');
  };

  const label = language === 'am' ? 'ያግኙን' : 'Contact us';

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Pulsing ring animation */}
      <div
        className="absolute inset-0 rounded-full animate-ping-slow opacity-30"
        style={{ backgroundColor: '#0088cc' }}
      />
      <div
        className="absolute inset-0 rounded-full animate-pulse-slow opacity-20"
        style={{ backgroundColor: '#0088cc' }}
      />

      {/* Main button */}
      <button
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleClick}
        className={`relative flex items-center cursor-pointer gap-3 rounded-full text-white shadow-lg transition-all duration-300 ease-out hover:shadow-xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#0088cc]/50 focus:ring-offset-2 ${
          isHovered ? 'px-5 py-3' : 'p-4'
        }`}
        style={{ backgroundColor: '#0088cc' }}
        aria-label="Contact us on Telegram"
      >
        <FaTelegram className="h-6 w-6 shrink-0" />

        <span
          className={`overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-300 ${
            isHovered ? 'max-w-[120px] opacity-100' : 'max-w-0 opacity-0'
          }`}
        >
          {label}
        </span>
      </button>
    </div>
  );
}
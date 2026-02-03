import React from 'react';
import { Card as CardType, Suit, Rank } from '../utils/blackjack';

interface CardProps {
  card?: CardType;
  hidden?: boolean;
}

const SuitIcon = ({ suit, className }: { suit: Suit; className?: string }) => {
  switch (suit) {
    case 'hearts':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      );
    case 'diamonds':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M19 12L12 22 5 12 12 2z" />
        </svg>
      );
    case 'clubs':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M19.33 13.9C19.8 14.4 20.08 15 20.08 15.68c0 1.6-1.31 2.91-2.91 2.91-1.12 0-2.09-.64-2.58-1.57-.45-.88-1.42-1.35-2.42-1.29-.29.02-.57.06-.85.11-.92.17-1.38 1.15-1.18 2.08l.18.84h3.69v2.25H10v-2.25H14l.18-.84c.2-1.07-.46-2.14-1.54-2.34-.14-.03-.27-.05-.41-.05-.98 0-1.87.5-2.35 1.34-.5.85-1.41 1.37-2.39 1.37-1.54 0-2.79-1.25-2.79-2.79 0-.66.23-1.28.62-1.78.36-.46.33-1.11-.08-1.53-.87-.87-.87-2.28 0-3.15.67-.67 1.68-.84 2.51-.5.35.14.75.03 1.01-.29.41-.5.99-.81 1.65-.81.65 0 1.24.31 1.65.81.25.31.66.43 1.01.29.83-.34 1.84-.17 2.51.5.87.87.87 2.28 0 3.15-.41.42-.44 1.07-.08 1.53z" />
        </svg>
      );
    case 'spades':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 2C9 7 4 9 4 14c0 2.21 1.79 4 4 4 1.58 0 2.97-.9 3.63-2.24.16-.32.48-.52.83-.53.38 0 .72.2.89.53.66 1.34 2.05 2.24 3.63 2.24 2.21 0 4-1.79 4-4 0-5-5-7-8-12zm0 18c-.55 0-1 .45-1 1v2h2v-2c0-.55-.45-1-1-1z" />
        </svg>
      );
  }
};

const FaceGraphic = ({ rank, className }: { rank: Rank; className?: string }) => {
  const strokeWidth = 1.5;

  if (rank === 'K') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
         {/* King: Royal Crown, Stern Brows, Fuller Beard */}
         <path d="M6 14c0 4 3 7 6 7s6-3 6-7" /> {/* Beard outline */}
         <circle cx="12" cy="12" r="5" /> {/* Face */}
         
         {/* Elaborate Crown */}
         <path d="M7 7l1-4 2 3 2-3 2 3 2-3 1 4H7z" />
         <circle cx="12" cy="2" r="0.8" fill="currentColor" stroke="none" />
         <circle cx="8" cy="3" r="0.5" fill="currentColor" stroke="none" />
         <circle cx="16" cy="3" r="0.5" fill="currentColor" stroke="none" />

         {/* Stern Brows */}
         <path d="M9 10l1.5 1" />
         <path d="M15 10l-1.5 1" />
         
         <circle cx="10" cy="12" r="0.5" fill="currentColor" stroke="none" />
         <circle cx="14" cy="12" r="0.5" fill="currentColor" stroke="none" />

         <path d="M10.5 15h3" /> {/* Flat mouth */}

         {/* Royal Collar */}
         <path d="M9 19q3 1 6 0" />
      </svg>
    );
  }

  if (rank === 'Q') {
    return (
       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
         {/* Queen: Long Hair, Tiara, Eyelashes */}
        <path d="M6 10c0-4 2.5-6 6-6s6 2 6 6c0 3 0 5 1 6" /> 
        <path d="M6 16c1 0 1-6 1-6" /> {/* Left hair strand */}
        <path d="M18 16c-1 0-1-6-1-6" /> {/* Right hair strand */}

        <circle cx="12" cy="12" r="5" /> {/* Face */}
        <path d="M9 4l1.5 2L12 3l1.5 3L15 4" /> {/* Tiara */}

        <path d="M9 11a1 1 0 0 1 2 0" /> {/* Left Eye lid */}
        <path d="M8.5 10.5L9 10" /> {/* Left Lash */}
        
        <path d="M13 11a1 1 0 0 1 2 0" /> {/* Right Eye lid */}
        <path d="M15.5 10.5L15 10" /> {/* Right Lash */}

        <path d="M10.5 15q1.5 1.5 3 0" /> {/* Smile */}
      </svg>
    );
  }

  if (rank === 'J') {
    return (
       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
          {/* Jack: Cap, Young Face */}
         <circle cx="12" cy="13" r="6" /> {/* Face */}
         <path d="M6 10c0-3 2.5-5 6-5s6 2 6 5" /> {/* Hat/Hair */}
         <circle cx="12" cy="5" r="1.5" /> {/* Pompom on hat */}
         <circle cx="10" cy="12" r="0.5" fill="currentColor" stroke="none" />
         <circle cx="14" cy="12" r="0.5" fill="currentColor" stroke="none" />
         <path d="M10 15h4" /> {/* Neutral/Smirk mouth */}
      </svg>
    );
  }

  return null;
};


export default function Card({ card, hidden }: CardProps) {
  if (hidden) {
    return (
      <div className="w-24 h-36 bg-indigo-200 rounded-xl border-4 border-white shadow-lg flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle,_#ffffff_3px,_transparent_3px)] [background-size:12px_12px]"></div>
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-50">
           <span className="text-indigo-300 text-2xl font-bold">?</span>
        </div>
      </div>
    );
  }

  if (!card) return null;

  const isRed = card.suit === 'hearts' || card.suit === 'diamonds';
  const colorClass = isRed ? 'text-rose-400' : 'text-slate-600';
  const isFaceCard = ['J', 'Q', 'K'].includes(card.rank);

  return (
    <div className="w-24 h-36 bg-white rounded-xl shadow-lg flex flex-col justify-between p-2 select-none transform transition-transform hover:-translate-y-1 relative border border-slate-100">
      <div className={`text-lg font-bold ${colorClass} leading-none`}>
        {card.rank}
        <SuitIcon suit={card.suit} className="w-4 h-4" />
      </div>
      
      <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ${colorClass}`}>
         {isFaceCard ? (
            <FaceGraphic rank={card.rank} className="w-16 h-16 opacity-80" />
         ) : (
            <SuitIcon suit={card.suit} className="w-10 h-10 opacity-20" />
         )}
      </div>

      <div className={`text-lg font-bold ${colorClass} leading-none self-end rotate-180`}>
        {card.rank}
        <SuitIcon suit={card.suit} className="w-4 h-4" />
      </div>
    </div>
  );
}

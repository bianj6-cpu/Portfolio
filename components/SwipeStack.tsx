
import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, useAnimation, PanInfo } from 'framer-motion';

interface SwipeStackProps {
  urls: string[];
}

const SwipeStack: React.FC<SwipeStackProps> = ({ urls }) => {
  // We keep track of the cards in state so we can reorder them
  const [cards, setCards] = useState(urls);

  // When a card is thrown out or completed, we move it to the back
  const moveToEnd = (fromIndex: number) => {
    setCards((prev) => {
      const newCards = [...prev];
      const movedItem = newCards.splice(fromIndex, 1)[0];
      newCards.unshift(movedItem);
      return newCards;
    });
  };

  return (
    <div className="relative w-full h-[80vh] flex items-center justify-center">
      {cards.map((url, index) => {
        // The last item in the array is "on top" visually in DOM order
        // but we want our state logic to treat the last index as the interactive one
        const isTop = index === cards.length - 1;
        
        return (
          <Card
            key={url}
            url={url}
            isTop={isTop}
            index={index}
            total={cards.length}
            onRemove={() => moveToEnd(index)}
          />
        );
      })}
    </div>
  );
};

interface CardProps {
  url: string;
  isTop: boolean;
  index: number;
  total: number;
  onRemove: () => void;
}

const Card: React.FC<CardProps> = ({ url, isTop, index, total, onRemove }) => {
  const controls = useAnimation();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  // Calculate visual offset based on position in stack (0 is bottom, total-1 is top)
  // We want the top card to be front and center
  const reverseIndex = total - 1 - index; 
  const scale = 1 - reverseIndex * 0.05;
  const yOffset = reverseIndex * 15;
  const zIndex = index;

  const handleDragEnd = async (_: any, info: PanInfo) => {
    const threshold = 150;
    const velocity = info.velocity.x;
    
    // Swipe Right or High Velocity Right
    if (info.offset.x > threshold || velocity > 500) {
      await controls.start({ x: 500, opacity: 0, transition: { duration: 0.2 } });
      onRemove();
    } 
    // Swipe Left or High Velocity Left
    else if (info.offset.x < -threshold || velocity < -500) {
      await controls.start({ x: -500, opacity: 0, transition: { duration: 0.2 } });
      onRemove();
    } 
    // Snap back
    else {
      controls.start({ x: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 20 } });
    }
  };

  return (
    <motion.div
      drag={isTop ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.6}
      onDragEnd={handleDragEnd}
      animate={controls}
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? rotate : 0,
        zIndex: zIndex,
        scale: isTop ? 1 : scale,
        y: isTop ? 0 : yOffset,
      }}
      initial={{ x: 0, opacity: 1 }}
      className={`absolute w-[300px] md:w-[400px] rounded-[24px] shadow-xl overflow-hidden cursor-grab active:cursor-grabbing bg-white border-4 border-white`}
    >
      <img 
        src={url} 
        alt="Stack card" 
        className="w-full h-auto pointer-events-none block" 
        referrerPolicy="no-referrer"
      />
    </motion.div>
  );
};

export default SwipeStack;

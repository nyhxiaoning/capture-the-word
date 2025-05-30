'use client';

import { useState, useEffect } from 'react';

interface LoadingDotsProps {
  text?: string;
}

export default function LoadingDots({ text = "分析中" }: LoadingDotsProps) {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prevDots) => {
        if (prevDots.length >= 3) return '';
        return prevDots + '.';
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center space-x-1 text-white font-bold">
      <span>{text}</span>
      <span className="min-w-[24px]">{dots}</span>
    </div>
  );
} 
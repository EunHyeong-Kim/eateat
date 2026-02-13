"use client";

import { Mood } from "@/lib/types";

interface MoodCardProps {
  mood: Mood;
  onSelect: (mood: Mood) => void;
}

// PRD F4. 무드 선택 - 2x3 그리드 형태의 직관적인 기분 선택 버튼
export default function MoodCard({ mood, onSelect }: MoodCardProps) {
  return (
    <button
      onClick={() => onSelect(mood)}
      className="group flex flex-col items-center justify-center gap-2 p-5 bg-white/80 backdrop-blur-sm border border-gray-100 rounded-2xl hover:border-primary-300 hover:bg-primary-50/80 hover:shadow-lg transition-all duration-200 active:scale-95"
    >
      <span className="text-3xl group-hover:scale-110 transition-transform duration-200">
        {mood.emoji}
      </span>
      <span className="text-sm font-medium text-gray-700 group-hover:text-primary-500 transition-colors">
        {mood.label}
      </span>
    </button>
  );
}

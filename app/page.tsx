"use client";

import { useState } from "react";
import LocationInput from "@/components/LocationInput";
import MoodCard from "@/components/MoodCard";
import RestaurantCard from "@/components/RestaurantCard";
import Loading from "@/components/Loading";
import { MOODS } from "@/lib/moods";
import { Mood, Restaurant } from "@/lib/types";

// 앱 단계 정의
type Step = "intro" | "mood" | "loading" | "result";

export default function Home() {
  const [step, setStep] = useState<Step>("intro");
  const [location, setLocation] = useState("");
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [error, setError] = useState("");

  // F2. 위치 설정 완료 → 무드 선택 단계로 이동
  const handleLocationSet = (loc: string) => {
    setLocation(loc);
    setStep("mood");
  };

  // F3. 기분 선택 → API 호출
  const handleMoodSelect = async (mood: Mood) => {
    setSelectedMood(mood);
    setStep("loading");
    setError("");

    try {
      const response = await fetch(
        `/api/search?location=${encodeURIComponent(location)}&mood=${mood.id}`
      );
      const data = await response.json();

      if (data.success && data.restaurants && data.restaurants.length > 0) {
        setRestaurants(data.restaurants);
        setStep("result");
      } else {
        setError(data.error || "추천 결과를 찾지 못했습니다.");
        setStep("mood");
      }
    } catch {
      setError("서버 연결에 실패했습니다. 잠시 후 다시 시도해주세요.");
      setStep("mood");
    }
  };

  // 처음으로 돌아가기
  const handleReset = () => {
    setStep("intro");
    setLocation("");
    setSelectedMood(null);
    setRestaurants([]);
    setError("");
  };

  // 같은 위치에서 다시 추천 받기
  const handleRetry = () => {
    setStep("mood");
    setRestaurants([]);
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-4 py-8">
      {/* ===== Step: 인트로 ===== */}
      {step === "intro" && (
        <div className="flex flex-col items-center gap-8 animate-fade-in">
          <div className="text-center space-y-2">
            <h1 className="text-6xl title-brand">
              직딩이 점심
            </h1>
            <p className="text-lg text-gray-500">
              오늘 점심 뭐 먹지?
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl px-10 py-12 shadow-lg w-[36rem]">
            <LocationInput onLocationSet={handleLocationSet} />
          </div>

          <p className="text-sm text-gray-400">
            실시간 데이터를 기반으로 추천합니다
          </p>
        </div>
      )}

      {/* ===== Step: 기분 선택 ===== */}
      {step === "mood" && (
        <div className="flex flex-col items-center gap-6 w-full max-w-md animate-fade-in">
          <div className="text-center space-y-2">
            <p className="text-sm text-primary-500 font-medium inline-flex items-center justify-center gap-1">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
              {location}
            </p>
            <h2 className="text-2xl font-bold text-gray-900">
              오늘 기분이 어떠세요?
            </h2>
            <p className="text-gray-500 text-sm">
              셰프가 기분에 맞는 메뉴를 골라드릴게요
            </p>
          </div>

          {error && (
            <div className="w-full p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm text-center">
              {error}
            </div>
          )}

          {/* PRD F4. 2x3 그리드 형태 */}
          <div className="grid grid-cols-2 gap-3 w-full">
            {MOODS.map((mood) => (
              <MoodCard
                key={mood.id}
                mood={mood}
                onSelect={handleMoodSelect}
              />
            ))}
          </div>

          <button
            onClick={handleReset}
            className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
          >
            ← 위치 다시 설정하기
          </button>
        </div>
      )}

      {/* ===== Step: 로딩 ===== */}
      {step === "loading" && <Loading />}

      {/* ===== Step: 결과 ===== */}
      {step === "result" && restaurants.length > 0 && (
        <div className="flex flex-col items-center gap-6 w-full max-w-4xl animate-fade-in">
          <div className="text-center space-y-1">
            <p className="text-sm text-primary-500 font-medium inline-flex items-center justify-center gap-1">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
              {location} · {selectedMood?.emoji} {selectedMood?.label}
            </p>
            <h2 className="text-2xl font-bold text-gray-900">
              오늘의 추천이에요!
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 w-full">
            {restaurants.map((restaurant, index) => (
              <RestaurantCard
                key={index}
                restaurant={restaurant}
              />
            ))}
          </div>

          <div className="flex gap-3 mt-2">
            <button
              onClick={handleRetry}
              className="px-5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors text-sm font-medium"
            >
              🔄 다른 기분으로
            </button>
            <button
              onClick={handleReset}
              className="px-5 py-2.5 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors text-sm font-medium"
            >
              🏠 처음으로
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

"use client";

import { useState, useRef } from "react";

interface LocationInputProps {
  onLocationSet: (location: string) => void;
}

// PRD F2. 위치 설정 - 키워드 검색 + GPS
export default function LocationInput({ onLocationSet }: LocationInputProps) {
  const [query, setQuery] = useState("");
  const [isLoadingGps, setIsLoadingGps] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [hintMessage, setHintMessage] = useState("위치를 입력해 주세요!");
  const inputRef = useRef<HTMLInputElement>(null);

  // 키워드 검색으로 위치 설정
  const handleSearch = async () => {
    if (!query.trim()) {
      // 빈 입력 시 흔들림 애니메이션 + 안내 텍스트
      setHintMessage("위치를 입력해 주세요!");
      setShaking(true);
      setShowHint(true);
      inputRef.current?.focus();
      setTimeout(() => setShaking(false), 400);
      setTimeout(() => setShowHint(false), 1500);
      return;
    }

    // 위치 유효성 검증
    setIsValidating(true);
    try {
      const response = await fetch(
        `/api/validate-location?location=${encodeURIComponent(query.trim())}`
      );
      const data = await response.json();

      if (data.valid) {
        // 검증 성공 시 기분 선택 단계로 이동
        onLocationSet(query.trim());
      } else {
        // 검증 실패 시 안내 메시지 표시
        setHintMessage(
          data.message ||
            "검색 결과가 없습니다. '역삼역', '강남역'처럼 지역명으로 검색해보세요."
        );
        setShaking(true);
        setShowHint(true);
        inputRef.current?.focus();
        setTimeout(() => setShaking(false), 400);
        setTimeout(() => setShowHint(false), 3000);
      }
    } catch (error) {
      // 검증 API 오류 시에도 안내 메시지 표시
      setHintMessage(
        "위치를 확인하는 중 오류가 발생했습니다. 다시 시도해주세요."
      );
      setShaking(true);
      setShowHint(true);
      setTimeout(() => setShaking(false), 400);
      setTimeout(() => setShowHint(false), 3000);
    } finally {
      setIsValidating(false);
    }
  };

  // GPS로 현재 위치 가져오기
  const handleGps = () => {
    if (!navigator.geolocation) {
      alert("이 브라우저에서는 위치 서비스를 지원하지 않습니다.");
      return;
    }

    setIsLoadingGps(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          onLocationSet(`${latitude},${longitude}`);
        } catch {
          alert("위치를 가져오는데 실패했습니다.");
        } finally {
          setIsLoadingGps(false);
        }
      },
      () => {
        alert("위치 권한을 허용해주세요.");
        setIsLoadingGps(false);
      }
    );
  };

  return (
    <div className="w-full space-y-3">
      {/* 핑크 핀 아이콘 내장 입력창 */}
      <div>
        <div className={`relative ${shaking ? "animate-shake" : ""}`}>
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-primary-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
            <circle cx="12" cy="9" r="2.5" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (showHint) setShowHint(false);
            }}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="어디에 계신가요?"
            disabled={isValidating}
            className={`w-full pl-12 pr-4 py-4 rounded-full border bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent transition-all text-base disabled:opacity-50 ${
              showHint ? "border-primary-400" : "border-gray-200"
            }`}
          />
        </div>
        {/* 안내 텍스트 */}
        <div className="w-full min-h-[1.5rem] mt-1.5">
          <p className={`text-sm text-primary-500 text-center transition-opacity duration-300 ${showHint ? "opacity-100" : "opacity-0"}`}>
            {hintMessage}
          </p>
        </div>
      </div>

      {/* 풀폭 핑크 검색 버튼 - 항상 활성화 */}
      <button
        onClick={handleSearch}
        disabled={isValidating}
        className="w-full py-4 bg-primary-500 hover:bg-primary-600 disabled:bg-primary-400 disabled:cursor-not-allowed text-white font-bold rounded-2xl transition-all shadow-md hover:shadow-lg active:scale-[0.98] text-lg"
      >
        <span className="flex items-center justify-center gap-2">
          {isValidating ? (
            <>
              <svg className="animate-spin w-6 h-6" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              위치 확인 중...
            </>
          ) : (
            <>
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              식사 장소 정하기
            </>
          )}
        </span>
      </button>

      {/* GPS 버튼 */}
      <button
        onClick={handleGps}
        disabled={isLoadingGps || isValidating}
        className="w-full py-4 border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 rounded-2xl font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2 text-base"
      >
        {isLoadingGps ? (
          "위치를 찾는 중..."
        ) : (
          <>
            <svg className="w-5 h-5 text-primary-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2L11 13" />
              <path d="M22 2L15 22l-4-9-9-4z" />
            </svg>
            내 현재 위치로 찾기
          </>
        )}
      </button>
    </div>
  );
}

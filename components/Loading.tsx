"use client";

// PRD F4. 결과 노출 - 로딩 애니메이션
export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12">
      {/* 셰프 아이콘 애니메이션 */}
      <div className="text-5xl animate-bounce">👨‍🍳</div>
      <p className="text-gray-600 font-medium animate-pulse">
        셰프가 메뉴를 고르고 있습니다...
      </p>
    </div>
  );
}

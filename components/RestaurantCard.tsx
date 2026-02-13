"use client";

import { Restaurant } from "@/lib/types";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

// PRD F4. 결과 노출 - 식당 이름, 평점
export default function RestaurantCard({
  restaurant,
}: RestaurantCardProps) {
  return (
    <div className="w-full max-w-md mx-auto">
      {/* 식당 정보 카드 */}
      <div className="bg-white/90 backdrop-blur-sm border border-gray-100 rounded-2xl p-6 shadow-lg space-y-3">
        <h2 className="text-xl font-bold text-gray-900">{restaurant.name}</h2>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span className="px-2 py-0.5 bg-gray-100 rounded-full text-xs">
            {restaurant.category}
          </span>
        </div>

        <p className="text-sm text-gray-600">📍 {restaurant.address}</p>

        {restaurant.mapUrl && (
          <a
            href={restaurant.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded-xl transition-colors"
          >
            🗺️ 지도에서 보기
          </a>
        )}
      </div>
    </div>
  );
}

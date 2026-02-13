import { NextRequest, NextResponse } from "next/server";
import { geocodeLocation, searchKakaoKeyword } from "@/lib/kakao";
import { getMoodById, getAllKeywords } from "@/lib/moods";
import { Restaurant, SearchResponse, KakaoSearchItem } from "@/lib/types";

// PRD F1. 실시간 데이터 파이프라인 - 카카오 로컬 API 기반 반경 검색
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const location = searchParams.get("location");
    const moodId = searchParams.get("mood");

    // 파라미터 검증
    if (!location || !moodId) {
      return NextResponse.json<SearchResponse>(
        { success: false, error: "location과 mood 파라미터가 필요합니다." },
        { status: 400 }
      );
    }

    // 기분 데이터 조회
    const mood = getMoodById(moodId);
    if (!mood) {
      return NextResponse.json<SearchResponse>(
        { success: false, error: "유효하지 않은 기분(mood)입니다." },
        { status: 400 }
      );
    }

    // 좌표 확보: GPS 좌표 형식(lat,lng)인지 텍스트 지명인지 판별
    let x: string;
    let y: string;

    const coordMatch = location.match(/^(-?\d+\.?\d*),\s*(-?\d+\.?\d*)$/);
    if (coordMatch) {
      // GPS 좌표 형식: lat,lng → 카카오 API는 x=경도(lng), y=위도(lat)
      y = coordMatch[1]; // 위도
      x = coordMatch[2]; // 경도
    } else {
      // 텍스트 지명: 지오코딩으로 좌표 변환
      const geocoded = await geocodeLocation(location);
      if (!geocoded) {
        return NextResponse.json<SearchResponse>({
          success: false,
          error:
            "위치를 찾을 수 없습니다. '역삼역', '강남역'처럼 지역명으로 검색해보세요.",
        });
      }
      x = geocoded.x;
      y = geocoded.y;
    }

    // 같은 기분의 여러 키워드로 각각 검색하여 다양성 확보
    // 아무거나인 경우 모든 키워드 사용, 그 외는 해당 기분의 키워드 사용
    const keywords =
      mood.id === "random" ? getAllKeywords() : mood.keywords;
    const maxKeywords = Math.min(keywords.length, 3); // 최대 3개 키워드 사용

    // 키워드 중 랜덤으로 선택
    const selectedKeywords: string[] = [];
    const usedIndices = new Set<number>();

    while (
      selectedKeywords.length < maxKeywords &&
      usedIndices.size < keywords.length
    ) {
      const randomIndex = Math.floor(Math.random() * keywords.length);
      if (!usedIndices.has(randomIndex)) {
        usedIndices.add(randomIndex);
        selectedKeywords.push(keywords[randomIndex]);
      }
    }

    // 각 키워드로 카카오 반경 검색 수행
    const allItems: KakaoSearchItem[] = [];
    const seenNames = new Set<string>();

    for (const keyword of selectedKeywords) {
      try {
        const searchQuery = `${keyword} 맛집`;
        const data = await searchKakaoKeyword(searchQuery, x, y);

        if (data.documents && data.documents.length > 0) {
          // 중복 제거 (장소명 기준)
          for (const item of data.documents) {
            if (!seenNames.has(item.place_name)) {
              seenNames.add(item.place_name);
              allItems.push(item);
            }
          }
        }
      } catch (error) {
        // 개별 키워드 검색 실패 시 무시하고 계속 진행
        console.warn(`키워드 "${keyword}" 검색 실패:`, error);
      }
    }

    if (allItems.length === 0) {
      return NextResponse.json<SearchResponse>({
        success: false,
        error:
          "주변 1km 내에 검색 결과가 없습니다. 다른 위치나 기분을 선택해보세요.",
      });
    }

    // 최대 3개 선택 (오마카세 컨셉)
    const maxCount = Math.min(allItems.length, 3);
    const selectedItems: KakaoSearchItem[] = [];
    const usedItemIndices = new Set<number>();

    // 중복 없이 랜덤으로 최대 3개 선택
    while (
      selectedItems.length < maxCount &&
      usedItemIndices.size < allItems.length
    ) {
      const randomIndex = Math.floor(Math.random() * allItems.length);
      if (!usedItemIndices.has(randomIndex)) {
        usedItemIndices.add(randomIndex);
        selectedItems.push(allItems[randomIndex]);
      }
    }

    const restaurants: Restaurant[] = selectedItems.map((item) => ({
      name: item.place_name,
      category: item.category_name,
      rating: 0, // 추후 상세 API 연동 시 반영
      reviewCount: 0,
      address: item.road_address_name || item.address_name,
      mapUrl: item.place_url,
      comment: mood.chefComment,
    }));

    return NextResponse.json<SearchResponse>({
      success: true,
      restaurants,
    });
  } catch (error) {
    console.error("검색 API 에러:", error);
    return NextResponse.json<SearchResponse>(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "서버 오류가 발생했습니다.",
      },
      { status: 500 }
    );
  }
}

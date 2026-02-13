import { NextRequest, NextResponse } from "next/server";
import { geocodeLocation } from "@/lib/kakao";

// 위치 유효성 검증 API - 카카오 지오코딩 기반
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const location = searchParams.get("location");

    if (!location) {
      return NextResponse.json(
        { valid: false, message: "위치를 입력해주세요." },
        { status: 400 }
      );
    }

    // 카카오 지오코딩으로 위치 유효성 확인
    const geocoded = await geocodeLocation(location);

    if (geocoded) {
      return NextResponse.json({ valid: true });
    } else {
      return NextResponse.json({
        valid: false,
        message:
          "검색 결과가 없습니다. '역삼역', '강남역'처럼 지역명으로 검색해보세요.",
      });
    }
  } catch (error) {
    console.error("위치 검증 API 에러:", error);
    return NextResponse.json(
      {
        valid: false,
        message:
          "위치를 확인하는 중 오류가 발생했습니다. 다시 시도해주세요.",
      },
      { status: 500 }
    );
  }
}

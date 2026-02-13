import { KakaoSearchResponse, GeocodedLocation } from "./types";

const KAKAO_API_BASE = "https://dapi.kakao.com/v2/local";
const DEFAULT_RADIUS = 1000; // 기본 반경 1km (미터 단위)

// 카카오 API 공통 헤더
function getKakaoHeaders(): HeadersInit {
  const apiKey = process.env.KAKAO_REST_API_KEY;

  if (!apiKey) {
    throw new Error(
      "카카오 API 키가 설정되지 않았습니다. .env.local 파일을 확인해주세요."
    );
  }

  return {
    Authorization: `KakaoAK ${apiKey}`,
  };
}

// 위치명을 좌표로 변환 (지오코딩)
// 카카오 키워드 검색으로 장소의 좌표를 얻는다
export async function geocodeLocation(
  query: string
): Promise<GeocodedLocation | null> {
  const encodedQuery = encodeURIComponent(query);
  const url = `${KAKAO_API_BASE}/search/keyword.json?query=${encodedQuery}&size=1`;

  const response = await fetch(url, {
    headers: getKakaoHeaders(),
  });

  if (!response.ok) {
    throw new Error(`카카오 지오코딩 API 요청 실패: ${response.status}`);
  }

  const data: KakaoSearchResponse = await response.json();

  if (data.documents.length === 0) {
    return null;
  }

  const place = data.documents[0];
  return {
    x: place.x,
    y: place.y,
    address: place.road_address_name || place.address_name || place.place_name,
  };
}

// 카카오 키워드 검색 (좌표 + 반경 기반)
// 지정된 좌표 중심으로 반경 내의 장소를 키워드로 검색한다
export async function searchKakaoKeyword(
  query: string,
  x: string,
  y: string,
  radius: number = DEFAULT_RADIUS
): Promise<KakaoSearchResponse> {
  const encodedQuery = encodeURIComponent(query);
  const url = `${KAKAO_API_BASE}/search/keyword.json?query=${encodedQuery}&x=${x}&y=${y}&radius=${radius}&size=15&sort=accuracy`;

  const response = await fetch(url, {
    headers: getKakaoHeaders(),
  });

  if (!response.ok) {
    throw new Error(`카카오 검색 API 요청 실패: ${response.status}`);
  }

  return response.json();
}

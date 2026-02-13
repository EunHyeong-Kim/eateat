// 식당 데이터 구조 (PRD 기준)
export interface Restaurant {
  name: string;
  category: string;
  rating: number;
  reviewCount: number;
  address: string;
  mapUrl: string;
  comment: string;
}

// 기분(Mood) 타입 정의
export type MoodId =
  | "stress"
  | "hearty"
  | "hangover"
  | "greasy"
  | "light"
  | "random";

export interface Mood {
  id: MoodId;
  emoji: string;
  label: string;
  keywords: string[];
  chefComment: string;
}

// 위치 관련 타입
export interface Location {
  query: string; // 사용자 입력 키워드 또는 변환된 주소
  lat?: number;
  lng?: number;
}

// 네이버 검색 API 응답 타입
export interface NaverSearchItem {
  title: string;
  link: string;
  category: string;
  description: string;
  telephone: string;
  address: string;
  roadAddress: string;
  mapx: string;
  mapy: string;
}

export interface NaverSearchResponse {
  lastBuildDate: string;
  total: number;
  start: number;
  display: number;
  items: NaverSearchItem[];
}

// 카카오 로컬 API 응답 타입
export interface KakaoSearchItem {
  id: string;
  place_name: string;
  category_name: string;
  category_group_code: string;
  phone: string;
  address_name: string;
  road_address_name: string;
  x: string; // 경도 (longitude)
  y: string; // 위도 (latitude)
  place_url: string;
  distance: string; // 중심 좌표로부터의 거리 (m)
}

export interface KakaoSearchMeta {
  total_count: number;
  pageable_count: number;
  is_end: boolean;
  same_name: {
    region: string[];
    keyword: string;
    selected_region: string;
  };
}

export interface KakaoSearchResponse {
  meta: KakaoSearchMeta;
  documents: KakaoSearchItem[];
}

// 지오코딩 결과 타입
export interface GeocodedLocation {
  x: string; // 경도
  y: string; // 위도
  address: string; // 변환된 주소명
}

// API 요청/응답 타입
export interface SearchRequest {
  location: string;
  mood: MoodId;
}

export interface SearchResponse {
  success: boolean;
  restaurants?: Restaurant[];
  error?: string;
}

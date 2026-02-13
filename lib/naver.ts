import { NaverSearchResponse } from "./types";

// 네이버 검색 API 호출 (서버 사이드 전용)
// PRD F1. Next.js API Route에서 서버 사이드로 호출하여 CORS 문제 해결
export async function searchNaverLocal(
  query: string
): Promise<NaverSearchResponse> {
  const clientId = process.env.NAVER_CLIENT_ID;
  const clientSecret = process.env.NAVER_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error(
      "네이버 API 키가 설정되지 않았습니다. .env.local 파일을 확인해주세요."
    );
  }

  const encodedQuery = encodeURIComponent(query);
  const url = `https://openapi.naver.com/v1/search/local.json?query=${encodedQuery}&display=15&sort=random`;

  const response = await fetch(url, {
    headers: {
      "X-Naver-Client-Id": clientId,
      "X-Naver-Client-Secret": clientSecret,
    },
  });

  if (!response.ok) {
    throw new Error(`네이버 API 요청 실패: ${response.status}`);
  }

  return response.json();
}

// HTML 태그 제거 및 엔티티 디코딩 유틸리티
export function stripHtml(text: string): string {
  // HTML 태그 제거
  let result = text.replace(/<[^>]*>/g, "");
  
  // HTML 엔티티 디코딩
  result = result
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#[0-9]+;/g, (match) => {
      const code = parseInt(match.slice(2, -1));
      return String.fromCharCode(code);
    });
  
  return result;
}

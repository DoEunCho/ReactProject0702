# 프로젝트 제목 (예: NutriShot) 
> 프로젝트 업로드 데스트

## 1. 시연 영상 링크 📺
- [YouTube 또는 구글 드라이브 링크 삽입]

## 2. 기술 스택 (Tech Stack) 🛠
- **Frontend:** React, TypeScript, Styled-components
- **State Management:** Zustand
- **API:** Google Gemini API (식단 분석용)

## 3. 핵심 타입 설계 (TypeScript) 💎
이 프로젝트에서 데이터 안정성을 위해 설계한 핵심 인터페이스입니다.
```typescript
interface FoodInfo {
  name: string;
  calories: number;
  nutrients: {
    carbs: number;
    protein: number;
    fat: number;
  };
  isHealthy: boolean;
}
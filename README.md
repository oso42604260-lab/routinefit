# RoutineFit - 건강 루틴 관리 앱

AI 기반 건강 루틴 관리 애플리케이션입니다.

## 🚀 빠른 시작

### 필수 요구사항
- Node.js 22+
- pnpm 10+

### 설치 및 실행

1. **의존성 설치**
   ```bash
   pnpm install
   ```

2. **환경 변수 설정**
   ```bash
   cp .env.example .env.local
   ```
   `.env.local` 파일을 열고 실제 API 키를 입력합니다:
   ```env
   VITE_ROUTINEFIT_API_KEY=sk-ant-your-actual-key-here
   ```

3. **개발 서버 시작**
   ```bash
   pnpm dev
   ```
   브라우저에서 `http://localhost:3000` 접속

### 빌드

```bash
pnpm build
```

프로덕션 빌드는 `dist/` 디렉토리에 생성됩니다.

## 📋 환경 변수 설정

### 로컬 개발
- `.env.local` 파일에 환경 변수 설정
- 이 파일은 `.gitignore`에 포함되어 있어 GitHub에 올라가지 않음

### 배포 (GitHub Actions)
- GitHub 저장소의 **Settings** → **Secrets and variables** → **Actions**에서 시크릿 등록
- `VITE_ROUTINEFIT_API_KEY` 시크릿 추가

자세한 설정 방법은 [SETUP.md](./SETUP.md) 참고

## 🔒 보안

- API 키는 코드에 하드코딩되지 않음
- 환경 변수를 통해 안전하게 관리
- `.env.local` 파일은 Git에서 제외됨
- GitHub Secrets를 통해 배포 시 API 키 주입

## 📁 프로젝트 구조

```
routinefit/
├── client/                 # 프론트엔드
│   ├── public/            # 정적 파일
│   │   └── routinefit.html # 메인 애플리케이션
│   └── src/               # React 소스 코드
├── .github/workflows/     # GitHub Actions
├── .env.example           # 환경 변수 템플릿
├── SETUP.md              # 상세 설정 가이드
└── README.md             # 이 파일
```

## 🛠️ 개발

### 스크립트

- `pnpm dev` - 개발 서버 시작
- `pnpm build` - 프로덕션 빌드
- `pnpm preview` - 빌드 결과 미리보기
- `pnpm check` - TypeScript 타입 체크
- `pnpm format` - 코드 포맷팅

### 기술 스택

- **프론트엔드**: React 19 + TypeScript
- **빌드**: Vite
- **스타일**: Tailwind CSS 4
- **UI 컴포넌트**: shadcn/ui
- **라우팅**: Wouter

## 📝 라이선스

MIT

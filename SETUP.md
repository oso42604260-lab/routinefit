# RoutineFit 환경 설정 가이드

## 개요

RoutineFit은 API 키를 **환경 변수**로 안전하게 관리합니다. 코드에는 API 키가 노출되지 않으므로 GitHub에 안전하게 업로드할 수 있습니다.

## 로컬 개발 환경 설정

### 1단계: `.env.local` 파일 생성

프로젝트 루트 디렉토리에 `.env.local` 파일을 생성합니다:

```bash
cp .env.example .env.local
```

### 2단계: API 키 입력

`.env.local` 파일을 텍스트 에디터로 열고 실제 API 키를 입력합니다:

```env
VITE_ROUTINEFIT_API_KEY=sk-ant-your-actual-api-key-here
```

### 3단계: 개발 서버 시작

```bash
pnpm dev
```

## 배포 환경 설정 (GitHub Actions)

### GitHub Secrets 등록

1. GitHub 저장소의 **Settings** → **Secrets and variables** → **Actions** 이동
2. **New repository secret** 클릭
3. 다음 정보 입력:
   - **Name**: `VITE_ROUTINEFIT_API_KEY`
   - **Secret**: 실제 Anthropic API 키 (sk-ant-...)
4. **Add secret** 클릭

### GitHub Actions 워크플로우

배포 시 GitHub Actions가 자동으로:
1. GitHub Secrets에서 `VITE_ROUTINEFIT_API_KEY` 읽기
2. 빌드 시 환경 변수로 주입
3. 최종 배포 파일에 포함

## 보안 주의사항

⚠️ **절대 하지 말 것:**
- `.env.local` 파일을 GitHub에 커밋하지 마세요
- 코드에 API 키를 직접 입력하지 마세요
- 공개 채팅이나 이슈에 API 키를 붙여넣지 마세요

✅ **해야 할 것:**
- `.env.local`은 `.gitignore`에 이미 포함되어 있습니다
- 로컬 개발 시에만 `.env.local` 파일 사용
- 배포 시에는 GitHub Secrets 사용

## API 키 발급

Anthropic Claude API 키는 다음에서 발급받을 수 있습니다:
- https://console.anthropic.com/account/keys

## 문제 해결

### API 키가 로드되지 않음
- `.env.local` 파일이 프로젝트 루트에 있는지 확인
- 개발 서버를 재시작해보세요 (`pnpm dev`)
- 브라우저 콘솔에서 `window.ROUTINEFIT_API_KEY` 값 확인

### GitHub Actions 배포 실패
- GitHub Secrets에 `VITE_ROUTINEFIT_API_KEY`가 등록되어 있는지 확인
- 시크릿 값이 올바른 형식인지 확인 (sk-ant-로 시작)

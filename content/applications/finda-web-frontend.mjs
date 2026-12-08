export default {
  id: 'finda-web-frontend',
  company: '핀다',
  role: '웹프론트엔드 엔지니어',
  printResume: true,
  intro: 'React·TypeScript로 라이브 커머스 웹을 개발하고, 첫 화면이 뜨기까지의 시간을 모바일 환경에서 측정해 줄여 온 정호윤입니다. 기존 고객의 진입 경로를 유지하면서 Next.js 관리 화면을 개발한 경험을 바탕으로 핀다의 웹 서비스에서도 사용자가 기다리거나 막히는 구간을 찾아 개선하고 싶습니다.',
  cases: [
    {
      project: 'performance',
      label: '모바일 첫 화면과 번들 최적화',
      detail: '방송 정보와 포스터를 먼저 불러오고 방송 유형별로 플레이어 번들을 분리했습니다. Playwright 모바일 에뮬레이션 내부 측정에서 방송 유형별 개선율 평균 기준 FCP 34%, LCP 31%를 줄였습니다.',
    },
    {
      project: 'admin',
      label: '운영 중인 웹 제품의 Next.js 이전',
      detail: '기존 URL을 유지하는 단계적 이전에서 계정·상점·상품 화면을 맡았습니다. Vue 2와 Next.js가 함께 운영되는 동안 postMessage로 실시간 통계를 연결했습니다.',
    },
    {
      project: 'accessibility',
      label: '실기기와 E2E로 주요 탐색 흐름 검증',
      detail: '공통 포커스 훅과 키보드 탐색을 구현했습니다. VoiceOver·TalkBack 실기기 점검과 E2E 테스트로 클립 전환, 상품 정보 진입, 공유 결과 안내를 확인했습니다.',
    },
  ],
};

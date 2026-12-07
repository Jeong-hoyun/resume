import { performance } from '../projects.mjs';

export default {
  company: '케이제로',
  role: '프론트엔드 엔지니어',
  tokenEnv: 'APPLICATION_TOKEN_KZERO_FRONTEND',
  printResume: true,
  intro: '라이브·숏폼 서비스에서 첫 화면의 대기 시간을 줄이고, 사용자가 상품 탐색 중 막히는 지점을 개선해 온 정호윤입니다. 케이제로에서도 기획·디자인 단계부터 사용자가 어디서 기다리고 다음 행동을 놓치는지 함께 살피고, 실제 기기와 성능 측정으로 개선을 확인하고 싶습니다.',
  cases: [
    {
      project: 'performance',
      label: '첫 화면이 뜨기까지의 대기 시간 단축',
      detail: `방송 정보와 포스터를 먼저 불러오고, 예고 화면에서는 재생 코드를 내려받지 않도록 번들을 분리했습니다. Playwright 모바일 에뮬레이션 내부 측정에서 방송 유형별 개선율 평균 기준 FCP는 ${performance.improvements.fcp}%, LCP는 ${performance.improvements.lcp}% 줄었습니다.`,
    },
    {
      project: 'accessibility',
      label: '키보드와 실제 기기에서 상품 탐색 검증',
      detail: '숏폼에서 키보드로 클립을 넘기고, 상품 패널을 닫으면 열었던 버튼으로 포커스가 돌아오도록 구현했습니다. VoiceOver·TalkBack 실기기 테스트와 E2E 테스트로 주요 동작을 확인했습니다.',
    },
    {
      project: 'admin',
      label: '기존 고객의 진입 경로를 유지한 Next.js 이전',
      detail: '팀은 기존 URL을 유지하면서 Vue 2 관리 화면을 페이지별로 Next.js에 옮겼습니다. 저는 계정·상점·상품 화면을 개발하고, 두 앱 사이에 postMessage로 실시간 통계를 연결했습니다.',
    },
  ],
};

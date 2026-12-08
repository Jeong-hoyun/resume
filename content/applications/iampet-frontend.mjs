export default {
  id: 'iampet-frontend',
  company: '아이엠펫',
  role: 'Frontend Developer',
  printResume: true,
  intro: '라이브 커머스에서 React·TypeScript로 사용자가 상품을 탐색하는 화면을 만들고, 모바일에서 첫 화면이 뜨는 시간을 줄여 온 정호윤입니다. 아이엠펫에서는 회원·예약처럼 상태 전환이 많은 흐름에서 사용자가 진행 상태를 이해하고 다음 행동을 이어가도록 돕고 싶습니다.',
  cases: [
    {
      project: 'admin',
      label: '기존 고객의 진입 경로를 유지한 Next.js 이전',
      detail: '계정·상점·상품 관리 화면을 개발하고 Vue 2와 Next.js가 함께 운영되는 동안 postMessage로 실시간 통계를 연결했습니다.',
    },
    {
      project: 'performance',
      label: '측정으로 검증한 첫 화면 최적화',
      detail: '방송 정보와 포스터를 먼저 불러오고 방송 유형별로 재생 번들을 분리했습니다. Playwright 모바일 에뮬레이션 내부 측정에서 방송 유형별 개선율 평균 기준 FCP 34%, LCP 31%를 줄였습니다.',
    },
    {
      project: 'accessibility',
      label: '탐색 상태와 포커스 처리의 품질 검증',
      detail: '상품 패널을 닫으면 열었던 버튼으로 포커스가 돌아오게 만들었습니다. 클립 이동과 상품 패널 진입, 공유 결과 안내를 실기기와 E2E 테스트로 확인했습니다.',
    },
  ],
};

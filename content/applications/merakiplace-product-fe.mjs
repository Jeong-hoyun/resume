export default {
  id: 'merakiplace-product-fe',
  company: '메라키플레이스',
  role: 'Product Engineer(FE)',
  printResume: true,
  intro: 'React·TypeScript로 고객이 쓰는 웹 기능을 개발하고, 기존 고객의 이용 흐름을 유지하며 시스템을 개선해 온 정호윤입니다. Claude API를 도입할 때도 응답을 검증하고 팀이 결과를 확인할 수 있게 했습니다. 메라키플레이스에서도 실제 사용자 문제를 정의하고, 작게 배포한 뒤 측정해 개선하고 싶습니다.',
  cases: [
    {
      project: 'admin',
      label: '운영 중인 제품을 단계적으로 개선',
      detail: 'Vue 2와 Next.js가 함께 운영되는 동안 계정·상점·상품 화면을 개발했습니다. 기존 URL을 유지하고 postMessage로 실시간 통계를 연결했습니다.',
    },
    {
      project: 'ai-review',
      label: '동료가 확인할 수 있는 AI 기반 검토',
      detail: 'GitLab 변경 내역을 검토하는 Claude API 워크플로에서 응답을 JSON 스키마로 검증했습니다. 인라인 리뷰를 게시할 수 없는 경우 일반 코멘트로 결과가 전달되도록 했습니다.',
    },
    {
      project: 'performance',
      label: '측정으로 확인한 사용자의 대기 시간 감소',
      detail: '방송 정보와 포스터를 먼저 불러오고 플레이어 코드를 방송 유형별로 나눴습니다. Playwright 모바일 에뮬레이션 내부 측정에서 방송 유형별 개선율 평균 기준 FCP 34%, LCP 31%를 줄였습니다.',
    },
  ],
};

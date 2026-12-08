export default {
  company: '스쿼드엑스',
  role: 'AI 플랫폼 프론트엔드 개발자',
  tokenEnv: 'APPLICATION_TOKEN_SQUADX_FRONTEND',
  printResume: true,
  intro: 'React와 TypeScript로 라이브 커머스 웹 서비스를 개발하고, Next.js 관리자 화면과 실시간 통계 연동을 구현한 정호윤입니다. 개발팀의 반복 검토를 줄이기 위해 Claude API를 코드 리뷰 업무에 적용했습니다. 스쿼드엑스에서는 AI 요청의 진행 상태와 실패 원인을 화면에서 알 수 있고, 사용자가 결과를 확인한 뒤 다음 작업을 이어갈 수 있는 인터페이스를 만들고 싶습니다.',
  cases: [
    {
      project: 'admin',
      label: 'Next.js 관리자 화면과 실시간 통계 연동',
      detail: '기존 URL을 유지하며 Vue 2 관리 화면을 Next.js로 단계적으로 이전했습니다. 저는 계정·상점·상품 화면을 개발하고, 이전 기간에도 실시간 통계를 볼 수 있도록 두 앱을 postMessage로 연결했습니다.',
    },
    {
      project: 'ai-review',
      label: 'Claude API 응답 검증과 리뷰 업무 자동화',
      detail: 'GitLab 변경 내역을 Claude API로 검토하는 n8n 워크플로를 구성했습니다. 응답을 JSON 스키마로 검증한 뒤 GitLab에 게시했고, 변경 줄에 인라인 코멘트를 달 수 없을 때는 일반 코멘트로 결과를 전달했습니다.',
    },
    {
      project: 'sdk',
      label: 'TypeScript SDK의 비동기 상태 처리와 테스트',
      detail: '쇼핑몰별 구매·가입·상품 조회 이벤트를 공통 형식으로 수집했습니다. 스크립트 로드 전 호출과 인증 대기 이벤트를 각각 큐로 처리했고, Vitest를 GitLab CI에 연결해 단위 테스트가 통과한 변경만 배포하도록 했습니다.',
    },
  ],
};

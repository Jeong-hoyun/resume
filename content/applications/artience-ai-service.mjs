export default {
  id: 'artience-ai-service',
  company: '아티언스',
  role: '[AX팀] AI 서비스 개발자',
  printResume: true,
  intro: 'Claude API를 업무에 적용하고 검증 결과를 개발자가 쓰는 도구에서 확인할 수 있게 만든 정호윤입니다. 웹 화면과 조회 API를 개발한 경험을 바탕으로, 아티언스에서 반복 업무를 줄이고 결과를 담당자가 검토할 수 있는 도구를 만드는 데 기여하고 싶습니다.',
  cases: [
    {
      project: 'ai-review',
      label: 'Claude API를 활용한 코드 리뷰 자동화',
      detail: 'n8n에서 GitLab Webhook, 변경 내역 전처리, Claude API, GitLab 코멘트와 Slack 요약을 연결했습니다. 응답은 JSON 스키마로 검사했고 EC2·Docker에서 워크플로를 운영할 수 있게 구성했습니다.',
    },
    {
      project: 'dashboard',
      label: '운영자가 직접 조회하는 웹 도구 개발',
      detail: 'PHP·MySQL 조회 로직을 API로 분리하고 jQuery 차트와 비교 가능한 통계 테이블을 개발했습니다. 운영자가 지표를 직접 조회할 수 있게 했습니다.',
    },
    {
      project: 'sdk',
      label: '이벤트 연동과 자동 테스트',
      detail: '쇼핑몰별 구매·가입·상품 조회 이벤트를 공통 형식으로 변환하고 초기화 전 호출과 인증 대기 이벤트를 큐로 처리했습니다. Vitest를 배포 조건에 연결했습니다.',
    },
  ],
};

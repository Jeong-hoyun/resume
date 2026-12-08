export default {
  id: 'wooju-amf-product-engineer',
  company: '우주에이엠에프',
  role: 'Product Engineer',
  printResume: true,
  intro: '운영자가 데이터를 확인하는 웹 화면과 그 뒤의 조회 API를 만들고, 서비스마다 달랐던 가격 계산 기준을 정리해 온 정호윤입니다. 우주에이엠에프에서도 현장 사용자가 반복해서 확인하는 업무를 이해하고, 필요한 데이터가 화면에 정확히 나타나도록 개발하고 싶습니다.',
  cases: [
    {
      project: 'dashboard',
      label: '운영자가 쓰는 통계 UI와 API',
      detail: 'PHP·MySQL 조회를 API로 분리하고, 운영자가 비교할 수 있는 차트와 통계 테이블을 구현했습니다.',
    },
    {
      project: 'tax',
      label: '서비스별 업무 규칙과 데이터 정합성',
      detail: '사이트마다 달랐던 가격 계산 로직과 저장 기준을 정리했습니다. 전체 가격 데이터를 전환하면서 전후 값의 정합성을 확인했습니다.',
    },
    {
      project: 'ai-review',
      label: '반복 업무에 LLM을 적용한 개발 도구',
      detail: 'GitLab 변경 내역을 검토하는 Claude API 워크플로를 구축했습니다. 사내 가이드라인을 반영하고 응답을 검사한 뒤 리뷰 결과를 GitLab과 Slack에 전달했습니다.',
    },
  ],
};

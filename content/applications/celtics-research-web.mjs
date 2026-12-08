export default {
  id: 'celtics-research-web',
  company: '셀틱스테크놀로지',
  role: 'Full-Stack Software Developer',
  printResume: true,
  intro: '운영자가 지표를 확인하는 대시보드와 상품을 관리하는 업무용 웹을 개발한 정호윤입니다. 조회 API부터 관리자 화면까지 다뤄본 경험을 살려 연구 데이터와 재고 현황을 한눈에 파악할 수 있는 웹 화면을 만들고 싶습니다.',
  cases: [
    {
      project: 'dashboard',
      label: '조회 API와 비교 가능한 대시보드',
      detail: 'PHP·MySQL 조회 로직을 API로 분리하고 jQuery 차트와 통계 테이블을 구현했습니다. 운영자가 데이터를 정렬하고 지표를 비교할 수 있게 했습니다.',
    },
    {
      project: 'admin',
      label: 'React 기반 업무 화면 개발과 점진적 교체',
      detail: '계정·상점·상품 화면을 Next.js로 개발하고 기존 Vue 2 앱과 실시간 통계를 연결했습니다. 고객이 쓰던 진입 URL은 유지했습니다.',
    },
    {
      project: 'tax',
      label: '업무 데이터의 저장 기준 통일',
      detail: '사이트별 가격 계산과 MySQL 저장 기준을 정리하고 변환 전후 정합성을 확인했습니다. 서비스 운영을 이어가면서 데이터를 전환했습니다.',
    },
  ],
};

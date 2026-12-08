export default {
  id: 'kwe-wms-web',
  company: '케이더블유이코리아',
  role: 'WMS 웹 개발 경력사원',
  printResume: true,
  intro: '업무용 웹 화면을 운영하면서 기존 사용자가 쓰던 경로를 유지하는 개선을 해 온 정호윤입니다. 계정·상점·상품 관리 화면과 지표 조회 도구를 다룬 경험을 바탕으로, WMS 사용자가 필요한 정보를 빠르게 확인하고 기존 업무를 이어갈 수 있도록 돕고 싶습니다.',
  cases: [
    {
      project: 'admin',
      label: '운영 도중 관리자 웹을 단계적으로 이전',
      detail: 'Vue 2에서 Next.js로 옮기는 과정에서 계정·상점·상품 화면을 맡았습니다. 기존 URL을 유지하고 두 앱 사이의 실시간 통계를 postMessage로 연결했습니다.',
    },
    {
      project: 'tax',
      label: '기존 서비스의 가격 데이터 전환',
      detail: '사이트별 계산 로직과 MySQL 저장 기준을 정리한 뒤 전체 가격을 변환했습니다. 전후 정합성을 검증해 서비스를 중단하지 않고 전환했습니다.',
    },
    {
      project: 'sdk',
      label: '연동 코드의 단위 테스트와 배포 조건',
      detail: '쇼핑몰별 이벤트 처리와 공통 SDK를 분리하고, Vitest 테스트에 실패한 변경이 GitLab CI에서 배포되지 않도록 했습니다.',
    },
  ],
};

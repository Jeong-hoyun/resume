import { performance } from '../projects.mjs';

export default {
  company: '키다리스튜디오',
  team: 'Web개발팀',
  role: '프론트엔드',
  tokenEnv: 'APPLICATION_TOKEN_KIDARI_WEB',
  intro: 'React로 숏폼 플레이어를 개발하고 라이브 플레이어의 첫 화면을 개선해 온 프론트엔드 개발자 정호윤입니다. 콘텐츠를 고르는 순간부터 첫 컷이 뜨고 다음 화로 넘어가기까지, 독자의 읽기 흐름이 끊기지 않는 웹을 만들고 싶습니다.',
  cases: [
    {
      project: 'sauceclip',
      label: '신규 프로젝트 개발',
      detail: '초기 개발팀의 일원으로 React 숏폼 플레이어의 스와이프·드래그·더블 탭과 상품 패널, 공유, 이용 지표 수집을 구현했습니다. PC와 모바일에서 연속으로 콘텐츠를 탐색하는 흐름을 개발했고 이후 외부 매체 연동과 라이브러리 확장에 참여했습니다.',
    },
    {
      project: 'admin',
      label: '웹 서비스 운영과 유지보수',
      detail: '기존 Vue 어드민을 운영하면서 계정·상점·상품 화면을 React로 단계적으로 이관했습니다. 양쪽 코드에 운영 변경을 반영하고 Next.js 개발 구조와 컨벤션을 정비했습니다.',
    },
    {
      project: 'sdk',
      label: 'TypeScript 개발 · 테스트 및 CI/CD',
      detail: '쇼핑몰별 수집 로직을 공통 TypeScript SDK에서 분리했습니다. 스크립트 로딩 전 호출과 초기화 대기 이벤트를 별도 큐로 처리하고, Vitest 통과를 GitLab CI 배포 조건으로 설정했습니다. 운영 중에는 비회원 주문 누락과 경로별 추적 쿠키 중복을 수정했습니다.',
    },
    {
      project: 'ai-review',
      label: '코드 리뷰 자동화 · Docker 운영',
      detail: 'GitLab MR에서 변경 내용을 수집하고 사내 가이드라인을 적용한 검토 결과를 코멘트로 남기는 n8n 워크플로를 만들었습니다. EC2에 Docker로 구성해 반복적인 규약 검토를 자동화했습니다.',
    },
    {
      project: 'performance',
      label: '웹 성능 개선 · Playwright 측정',
      detail: `포스터를 선행 로드하고 방송 상태에 따라 번들을 분리했습니다. Playwright 모바일 에뮬레이션 내부 측정에서 방송 유형별 개선율 평균 기준 LCP가 ${performance.improvements.lcp}%, 초기 전송량이 ${performance.improvements.transfer}% 줄었습니다.`,
    },
  ],
};

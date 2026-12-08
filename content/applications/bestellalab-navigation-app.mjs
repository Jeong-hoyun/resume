export default {
  id: 'bestellalab-navigation-app',
  company: '베스텔라랩',
  role: 'App(React Native) 개발자',
  printResume: true,
  intro: 'React 웹 UI를 개발하고 iOS·Android 앱과 웹 플레이어 사이의 동작을 연결해 온 정호윤입니다. 베스텔라랩의 내비게이션 앱에서도 화면 전환이나 앱 복귀처럼 실제 기기에서 차이가 생기는 흐름의 품질을 개선하고 싶습니다.',
  cases: [
    {
      project: 'pip',
      label: 'iOS·Android 앱과 웹 UI 연동',
      detail: '플로팅 플레이어 UI를 개발하고 iOS·Android 브리지와 iframe의 postMessage 통신을 공통 인터페이스로 정리했습니다.',
    },
    {
      project: 'timeshift',
      label: '실제 iOS 기기에서 재생과 앱 복귀 검증',
      detail: '실시간 재생과 이전 구간 재생 상태를 분리하고 백그라운드 복귀 흐름을 구현했습니다. iOS 17.x에서 생긴 재생 위치 오차를 실제 기기로 디버깅했습니다.',
    },
    {
      project: 'accessibility',
      label: '모바일 실기기 및 자동화 테스트',
      detail: 'React 기반 숏폼의 공통 포커스 관리를 구현하고 VoiceOver·TalkBack으로 실제 동작을 확인했습니다. 주요 흐름을 E2E 테스트로 검증했습니다.',
    },
  ],
};

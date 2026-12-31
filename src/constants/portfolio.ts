import type { Certification, Education, Experience, Project, SkillCategory } from '@/types/portfolio'

export const PROFILE = {
  name: '이승진',
  nameEn: 'Seungjin Lee',
  role: 'Frontend Developer',
  email: 'dltmdwls154@gmail.com',
  github: 'https://github.com/seungjin-le',
  blog: 'https://seungjin-le.github.io/',
  phone: '010-5574-2436',
  location: '대한민국 인천 송도동',
  summary: 'React와 TypeScript를 중심으로 사용자 웹·운영 어드민, 하이브리드 WebView와 React Native·Expo 앱을 개발하는 프론트엔드 개발자입니다.',
  introduction: [
    '컴포넌트 재사용성과 유지보수성, 사용자 경험을 고려해 화면을 구현합니다. 최근 YEPPO의 폴더블 UI·GA4·회귀 테스트와 DAICE의 React Native·Expo 앱 개발에 참여했으며, 기획자·디자이너와 Figma, Slack으로 협업했습니다.',
    '한국외식산업협회 프로젝트에서는 협회·교육 사이트와 백오피스 프론트엔드 화면 대부분을 단독으로 설계·구현했습니다. 단일 저장소·다중 도메인 빌드 구조를 구성하고, Tailwind CSS와 Storybook으로 공통 컴포넌트와 UI 가이드를 정리했습니다.',
    'TanStack Query로 데이터를 캐싱하고 Lighthouse로 페이지 성능을 측정·개선했습니다. GitHub Actions를 활용해 빌드·테스트·배포를 자동화했습니다.',
    '고등학교 3학년 때부터 약 4년간 반도체 생산 라인을 운영·관리했습니다. 현장에서 생산관리 시스템 개발을 접한 뒤 JavaScript와 HTML/CSS를 배워 프론트엔드 개발자로 전향했으며, 테크랩스 입사 전 개발 업무는 AI 코딩 도구 없이 직접 작성했습니다.',
  ],
}

export const SKILLS: SkillCategory[] = [
  {
    category: '핵심 개발 기술',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Next.js', 'Vue.js', 'Nuxt.js'],
  },
  {
    category: '프로젝트 사용 기술',
    skills: [
      'Redux',
      'ESLint',
      'REST API',
      'Axios',
      'Jenkins',
      'TanStack Query',
      'Recoil',
      'Tailwind CSS',
      'styled-components',
      'SCSS',
      'Storybook',
      'GitHub Actions',
      'Flutter',
      'React Native',
      'Expo',
      'Vite',
      'WebView',
      'GA4',
      'Lighthouse',
      'flutter_secure_storage',
      'Chart.js',
      'React-Quill',
      'AWS S3',
      'Web3',
      'MetaMask',
      'Prettier',
      'Netlify',
      'react-bootstrap-table',
      'Zod',
      'Playwright',
    ],
  },
  {
    category: '협업 도구',
    skills: ['Git', 'Figma', 'Slack', 'Notion'],
  },
  {
    category: 'AI 개발 보조 도구',
    skills: ['Claude Code', 'Codex', '생성 코드 검토·수정·테스트'],
  },
]

export const EXPERIENCES: Experience[] = [
  {
    company: '테크랩스',
    role: 'Frontend Developer',
    period: '2026.04.14 — 2026.12.31',
    description: '콘텐츠플랫폼 개발팀 · TCL1급 · 정규직',
    achievements: [
      'YEPPO 웹 프론트엔드를 담당해 얼굴 분석·시뮬레이터·리포트·커뮤니티 화면 및 폴더블 UI를 개발·개선',
      '계정 찾기·약관 동의·피드 상세를 구현하고 사진 입력 UI와 로직 공통화, 운영 어드민·GA4 리포트 개발',
      '기능 단위 테스트와 Playwright E2E를 보강하고 리포트 API 지연·오류·네트워크 단절 시나리오 추가',
      'DAICE 웹·앱 개발에 참여해 React Native·Expo와 React·TypeScript 기반 화면, 소셜 로그인, API 연동 및 배포 흐름 개선',
    ],
    techStack: ['React', 'TypeScript', 'React Native', 'Expo', 'Vite', 'Zod', 'Playwright', '하이브리드 WebView', 'GitHub Actions'],
  },
  {
    company: '비유바움 주식회사',
    role: '프론트엔드 개발자',
    period: '2023.07.26 — 2026.01.31',
    description: '개발3팀 · 프로 · 정규직',
    achievements: [
      '소소상점 소상공인 통합 관리 앱의 WebView 개발 및 네이티브 연동',
      '한국외식산업협회 교육·협회 사이트와 백오피스 통합 플랫폼 개발',
      '자회사 바움 P&S 홍보 웹사이트 개발',
      '한국 정품 금거래소 사용자 웹사이트와 운영 백오피스 개발',
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Flutter', 'Tailwind CSS', 'TanStack Query', 'Recoil', 'Storybook', 'GitHub Actions'],
  },
  {
    company: 'OKPOS',
    role: '프리랜서 프론트엔드 개발자',
    period: '2022.10 — 2023.04',
    description: '고객과 대리점을 관리하는 파트너 센터 백오피스 전체 담당',
    achievements: [
      '페이지, 목록, 상세 모달을 템플릿화하고 REST API 요청 함수를 모듈화',
      '회원·대리점·발주·유지보수·교육 관리와 검색 기능 개발',
      'Chart.js로 탈퇴 사유를 집계하고 그래프로 시각화',
    ],
    techStack: ['React', 'REST API', 'Chart.js', 'React-Quill', 'AWS S3'],
  },
  {
    company: 'Pettick',
    role: '외주 React 개발자',
    period: '2022.05',
    description: 'SoftSquared 외주팀을 통해 상품·주문 관리 백오피스 개발에 참여',
    achievements: ['상품 상세·옵션 관리와 쿠폰 UI를 개선하고 제품 형태별 관리 페이지 추가', '주문 상태 관리, 배송 추적, 취소·교환·환불 처리 화면 및 API 연동 개선'],
    techStack: ['React', 'REST API', 'react-bootstrap-table'],
  },
]

export const PROJECTS: Project[] = [
  {
    title: 'DAICE AI 유형 랭킹·심리테스트 플랫폼',
    description: 'AI 기반 유형 랭킹·심리테스트를 생성·참여·공유하고 커뮤니티와 보상 기능을 제공하는 웹·앱 서비스.',
    period: '2026.12.02 — 2026.12.31',
    role: '웹·앱 프론트엔드 · 테크랩스',
    highlights: [
      'React Native·Expo 앱과 React·TypeScript·Vite 웹의 UI 개발 및 REST API 연동, 디자인·정책 정합성 개선',
      'Google·Kakao·Naver 소셜 로그인과 세션 처리, 피드·탐색·혜택 화면 개발',
      '폴더블 및 데스크톱 환경의 웹·앱 QA와 회귀 테스트 보강',
      'GitHub Actions 운영 웹 배포 및 Android AAB 배포 흐름 구성',
    ],
    techStack: ['React Native', 'Expo', 'React', 'TypeScript', 'Vite', 'REST API', 'GitHub Actions'],
    links: [{ label: '사용자 웹사이트', url: 'https://user.daice.app/' }],
  },
  {
    title: 'YEPPO AI 뷰티 서비스',
    description: '사진 기반 AI 얼굴 분석, 부위별 성형 시뮬레이션, 셀럽 스타일 믹스와 뷰티 정보를 제공하는 모바일 서비스.',
    period: '2026.04 — 2026.12',
    role: '앱·웹 프론트엔드 및 운영 어드민 · 테크랩스',
    highlights: [
      '얼굴 분석·시뮬레이터·리포트·커뮤니티 화면을 개발하고, 계정 찾기·약관 동의·피드 상세와 사진 입력 공통 컴포넌트 구현',
      '기능 단위 테스트와 Playwright E2E에 리포트 API 지연·오류·네트워크 단절 시나리오 추가',
      'Android·iOS 네이티브의 접힘 상태를 WebView에 전달하고, 갤럭시 폴드에서 홈·얼굴 분석·성형 리포트·셀럽 결과를 2단으로 구성. 목록 상태와 댓글 입력창 동작 개선',
      '앱 초기 인증 갱신에 재시도와 반복 요청 제한을 적용하고, Android·iOS WebView 프로세스 종료 후 화면 복구 흐름 개선',
      '알림 발송·앱 버전·약관·팝업 관리와 공통 폼·모달·테이블 개발. 운영 어드민에 GA4 리포트 5종을 구현해 기간·기기별 지표를 조회하도록 API 연동',
      '촬영 허용 기준을 유지하며 가이드 깜빡임을 줄이고, 웹·앱 GA4 이벤트 누락·중복을 보완해 화면 전환과 복구 회귀 테스트 추가',
    ],
    details: {
      title: 'development 브랜치 병합 내역 (앱 스토어 배포 여부와 구분)',
      highlights: [
        '서버 블록 계약 기반 공용 리포트 렌더러와 Zod 응답 정규화를 적용하고, 리포트 언어와 추천 솔루션 선택 상태를 최신 응답에 동기화',
        '부위별 결과와 전후 비교 레이아웃을 개선하고, 추천 문구를 개별 항목으로 나눠 Figma 기준으로 카드 간격과 구분선을 정리',
        '얼굴 편집 SDK 1.0.1 연동과 의존성 업데이트, 이미지 로드·렌더링·JPEG 내보내기를 확인하는 브라우저 자동화 테스트 추가',
        'V6 API 계약에 맞춰 SDK 순위에 따라 결과를 정렬하고 좌우 코드 보존, 백분율 변환, 대표 코드 포함 조건을 반영',
        '세션 단위 기기 ID 확정과 네이티브 ID 대기·웹 ID 대체 흐름을 구현하고, 추천 솔루션 클릭 이벤트의 중복 전송을 방지',
        '셀럽 모핑 재시도·요청 취소·텍스처 로딩 시간 제한을 구현하고, 이벤트 발생 시점의 화면 정보가 기록되도록 개선',
      ],
    },
    techStack: ['React', 'TypeScript', 'Zod', 'Playwright', '하이브리드 WebView'],
    links: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.techlabs.yeppo&pcampaignid=web_share' },
      { label: 'App Store', url: 'https://apps.apple.com/kr/app/id6740755566' },
    ],
  },
  {
    title: '소소상점 소상공인 통합 관리 앱',
    description: '직원 관리, 급여·세무, 출퇴근 관리 기능을 제공하는 소상공인용 하이브리드 앱.',
    period: '2025.11 — 2025.12',
    role: '프론트엔드 개발 · 비유바움 주식회사',
    highlights: [
      'Flutter와 React 기반 하이브리드 앱의 WebView 영역을 설계·개발하고, Message Event로 네이티브와 양방향 통신을 구현해 화면을 실시간으로 동기화',
      'TanStack Query와 Axios로 서버 상태를 관리하고, flutter_secure_storage로 인증 토큰을 보관해 로그인 상태를 유지하는 흐름 구현',
      '직원 관리·급여·세무·출퇴근 관리 UI와 로직을 구현하고 기존 업무를 앱에서 처리할 수 있도록 화면과 API 연동',
    ],
    techStack: ['Flutter', 'React', 'styled-components', 'TanStack Query', 'Axios', 'flutter_secure_storage', 'React Hook Form', 'Zod', 'GitHub Actions', 'Jenkins'],
    links: [{ label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.bubaum.sosomarket.app&pcampaignid=web_share' }],
  },
  {
    title: '한국외식산업협회 통합 플랫폼',
    description: '협회·교육 사이트와 운영 백오피스를 통합한 플랫폼.',
    period: '2025.10 — 2026.01',
    role: '프론트엔드 개발 · 비유바움 주식회사',
    highlights: [
      'Next.js, Tailwind CSS, TanStack Query 기반 구조를 설계하고 협회·교육 사이트와 백오피스 프론트엔드 화면 대부분을 단독으로 설계·구현',
      '협회·교육 사이트를 단일 저장소·다중 도메인 빌드 구조로 구성하고 공통 코드와 컴포넌트를 재사용해 중복 수정 범위를 줄임',
      'GitHub Actions 기반 CI/CD 파이프라인으로 빌드·테스트·배포를 자동화',
      'TanStack Query로 서버 데이터 캐싱을 적용해 중복 API 요청을 줄이고 Lighthouse로 페이지 성능을 측정해 로딩 흐름 개선',
      'Storybook에 공통 컴포넌트와 UI 가이드를 문서화하고 디자이너·기획자와 공유해 화면 개발에 활용',
      '주간 미팅에서 기획자와 요구사항 변경을 정리하고 릴리스 일정을 관리',
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'Zustand', 'Axios', 'Storybook', 'GitHub Actions', 'React Hook Form', 'Zod', 'Jenkins'],
    links: [
      { label: '교육 사이트', url: 'https://www.kfoodedu.or.kr/' },
      { label: '협회 사이트', url: 'https://www.kofsia.or.kr/' },
    ],
  },
  {
    title: '바움 P&S 자회사 웹사이트',
    description: '자회사 소개 및 서비스 홍보 웹사이트.',
    period: '2024.01 — 2024.02',
    role: '프론트엔드 개발 · 비유바움 주식회사',
    highlights: [
      'React와 Tailwind CSS 기반 프론트엔드 구조를 설계하고 화면 개발',
      'Axios로 REST API를 연동해 서비스·회사 정보를 조회하고 Recoil로 전역 상태 관리',
      'TanStack Query로 서버 상태 캐싱과 비동기 데이터 요청 로직을 표준화',
    ],
    techStack: ['React', 'Tailwind CSS', 'Axios', 'Recoil', 'TanStack Query'],
    links: [{ label: '웹사이트', url: 'https://baumpns.com' }],
  },
  {
    title: '한국 정품 금거래소 프론트·백오피스',
    description: '금·다이아몬드 상품 정보와 거래 데이터를 조회·관리하는 플랫폼.',
    period: '2023.10 — 2023.12',
    role: '프론트엔드 개발 · 비유바움 주식회사',
    highlights: [
      'React, styled-components, SCSS로 반응형 웹 UI를 구현하고 Axios로 상품·거래 조회 및 관리 REST API 연동',
      'Recoil 기반 전역 상태 관리 구조로 복잡한 상태 의존성을 정리',
      '상품 등록·주문·고객 관리 백오피스를 구현하고 기존 오프라인·수기 업무를 웹 화면에서 처리하는 흐름 개발',
      '영업·운영팀 피드백을 반영해 주요 업무 화면과 사용자 흐름 개선',
    ],
    techStack: ['React', 'styled-components', 'SCSS', 'Axios', 'Recoil'],
    links: [{ label: '사용자 웹사이트', url: 'http://goldkoreadia.co.kr/' }],
  },
  {
    title: '그라노',
    description: 'MetaMask 지갑을 연결하고 잔액을 확인할 수 있는 웹 프로젝트.',
    period: '2023.05',
    role: '프론트엔드 개발',
    highlights: [
      'Web3로 MetaMask 지갑을 연동하고 브라우저의 MetaMask 지원 여부 확인, 잔액 표시, 탭 이동 구현',
      '목록에 무한 스크롤을 적용하고 Redux와 TypeScript로 상태 관리 및 타입 안정성 개선',
      'ESLint와 Prettier로 코드 스타일을 관리하고 프로젝트 구조와 사용법을 README에 문서화한 뒤 Netlify로 배포',
    ],
    techStack: ['React', 'TypeScript', 'Redux', 'Web3', 'MetaMask', 'ESLint', 'Prettier', 'Netlify'],
  },
  {
    title: 'OKPOS 파트너 센터 백오피스',
    description: 'OKPOS 고객과 영업 대리점을 관리하는 파트너 센터 전체 개발.',
    period: '2022.10 — 2023.04',
    role: '프리랜서 프론트엔드 개발자 · OKPOS',
    highlights: [
      '페이지·목록·상세 모달을 템플릿으로 구성하고, props로 검색과 CRUD 사용 여부를 제어해 재사용성을 높임',
      'REST API 요청 함수를 모듈화하고, 회원·탈퇴 회원·대리점·자료실의 조건별 검색과 CRUD 구현',
      '탈퇴 사유를 Chart.js로 시각화하고, React-Quill 공지사항 편집기에 서식 설정과 AWS S3 이미지 업로드 연동',
      '대리점 사업자등록증 다운로드와 자료실 파일 업로드, 발주·배송 및 제품 유지보수 신청 관리 구현',
      '대리점 제품 교육 일정·신청 관리와 서류 업로드 기능 개발',
    ],
    techStack: ['React', 'REST API', 'React-Quill', 'Chart.js', 'AWS S3'],
  },
  {
    title: 'Pettick 백오피스',
    description: '상품, 쿠폰, 주문을 관리하는 백오피스의 기존 기능 개선 및 신규 페이지 개발.',
    period: '2022.05',
    role: 'React 개발 · SoftSquared 외주',
    highlights: [
      '상품 상세의 데이터 출력 로직을 개선하고, 고유 키로 옵션 선택과 CRUD 기능 구현',
      '쿠폰 페이지 UI를 개선하고, 제품 형태별 목록과 상세 모달을 추가해 생성·수정·삭제 기능 연동',
      'react-bootstrap-table을 활용해 주문 현황 UI를 개선하고, 운송장·택배사 수정과 배송 추적 API 연동',
      '결제 방식에 맞춰 취소·교환·환불 입력 UI와 처리 API 구현',
    ],
    techStack: ['React', 'REST API', 'react-bootstrap-table'],
  },
]

export const EDUCATION: Education[] = [
  { school: '라이징캠프 2기 웹과정', major: 'SoftSquared', period: '2021.02 — 2021.04', note: '수료' },
  { school: '웹 프론트엔드 개발자 완주반', major: '패스트캠퍼스', period: '2021.02 — 2021.04', note: '수료' },
  { school: '개발 전반 과정', major: 'SBS 컴퓨터 아카데미', period: '2019.07 — 2019.11', note: '수료' },
  { school: '대전공업고등학교', major: '전자기계 SMT 반도체과', period: '2012.02 — 2015.02', note: '졸업' },
]

export const CERTIFICATIONS: Certification[] = [
  { name: '전자기기기능사', issuer: '한국산업인력공단', date: '2014.05' },
  { name: 'SMT 기능사', issuer: '한국산업인력공단', date: '2014.08' },
]

export const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
] as const

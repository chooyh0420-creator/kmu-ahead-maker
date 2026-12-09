/* KMU AHEAD 2027 — Every Staff a Maker */
(function () {
'use strict';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const PLAN = {"def": {"A": {"name": "직원 AI 개발 규칙 정립", "purpose": ["AI 활용 가이드라인은 사용 원칙을 다루지만, 직원이 만든 도구를 남에게 제공할 때의 절차는 없음", "「AI 활용 가이드라인」(2026. 9.)의 후속 세부 지침으로 ‘제안 → 개발 → 검수 → 등록 → 인수인계’ 규칙과 정보 공개 수준별 개발 기준을 정함"], "effects": [["위험도에 맞는 속도", "개인정보가 없는 도구는 빠르게, 개인정보를 다루는 도구는 안전하게 개발"], ["지속 가능한 도구", "원본 보관·이관 규정으로 담당자나 플랫폼이 바뀌어도 다시 만들 수 있음"], ["공정한 성과 귀속", "지식재산 귀속과 제작자 기록 원칙으로 만든 직원의 기여를 인정"]], "kpis": [["세부 지침 제·개정(건)", [1, 1, 1, 1]], ["허용 AI 도구 목록 갱신(회)", [2, 2, 2, 2]]], "subs": [["A1", "위험도별 차등 절차", "정보 공개 수준별 기준(가이드라인 6단계), 간이·정식 검수 트랙"], ["A2", "허용 도구·계정 관리", "허용 AI 도구 목록, 학교 계정·비용 승인"], ["A3", "지식재산·지속성 규정", "귀속·보상 기준, 원본 보관·플랫폼 이관"]], "refs": [["Stanford", "위험이 큰 기능만 추가 승인 (해외 3)"], ["UC Berkeley", "데이터 등급별 허용 도구표 (해외 4)"], ["OpenAI", "제작 권한·공유 범위를 관리자가 통제 (해외 5)"]]}, "B": {"name": "직원 개발 도구 등록제", "purpose": ["직원이 만든 도구는 ‘개인 것’이라 만든 사람이 떠나면 멈춤", "검수를 거쳐 ‘학교 것’으로 등록하고 운영 책임자를 정하는 관문을 만듦"], "effects": [["멈추지 않는 도구", "운영 책임자·대체 담당자 2인 지정으로 담당자 변경에도 운영 유지"], ["찾을 수 있는 도구", "「학교 도구함」에서 다른 부서가 검색하고 가져다 씀"], ["안전한 도구", "현업·전산·개인정보 3자 검수로 학생 정보 보호"]], "kpis": [["등록 도구 수(누적, 건)", [5, 12, 20, 30]], ["인수인계 후 운영 유지율(%)", ["—", 80, 85, 90]]], "subs": [["B1", "3자 통합 검수", "현업·전산·개인정보 공동 검수, 전자결재 신청"], ["B2", "학교 도구함", "등록 도구 카드 공개, AI 플랫폼 부서 비서 등록"], ["B3", "운영·인수인계 관리", "책임자 2인·운영 문서, 연 1회 점검·폐기·이관"]], "refs": [["UC Berkeley", "부서 비서를 중앙 팀과 함께 검토·공개 (해외 4)"], ["행정안전부", "실험·검증 → 운영관리 → 정보화사업 전환 3단계 (국내 1(1))"], ["전북도", "연구회와 작업 기록으로 담당자 교체에도 유지 (국내 4)"]]}, "C": {"name": "AHEAD 메이커스", "purpose": ["개발 경험이 없는 직원도 자기 업무의 불편을 첫 도구로 만들 수 있도록 지원이 필요", "공모·교육·멘토·인증을 묶은 기수제 프로그램으로 직원 개발자를 체계적으로 육성"], "effects": [["현장 주도 혁신", "불편을 가장 잘 아는 일선 직원이 직접 해결"], ["도구가 남는 교육", "과정 수료가 곧 등록제 검수 신청으로 이어져 실제 도구가 남음"], ["변화에 적극적인 조직", "실패도 평가하는 투트랙 심사로 도전 부담을 낮춤"]], "kpis": [["메이커스 수료자(누적, 명)", [10, 30, 55, 80]], ["수료 과제의 등록제 통과율(%)", [30, 40, 50, 50]]], "subs": [["C1", "공모·기수제 운영", "과제 공모·과제 은행, 기수별 7주 과정"], ["C2", "교육·멘토·인증", "실습형 워크숍 「나도 개발자」, 새싹·실천·확산 3단계 인증"], ["C3", "성과 인정", "투트랙 성과공유회, 인센티브·지식재산 지원"]], "refs": [["ASU", "제안서 공모로 과제 선정 (해외 1)"], ["행정안전부", "AI 챔피언 3단계 인증 (국내 1(2))"], ["KICOX", "결과와 시도를 함께 보는 투트랙 심사 (국내 6)"]]}, "D": {"name": "확산과 성과관리", "purpose": ["도구가 만들어져도 알려지지 않으면 한 부서에 머묾", "도구와 경험이 부서 밖으로 퍼지는 장치와, 효과를 숫자로 보여 주는 측정 체계를 만듦"], "effects": [["한 사람의 시도가 모두의 도구로", "처별 전담자·이달의 도구·직원 AI 모임으로 다른 부서가 가져다 씀"], ["근거 있는 제도 유지", "도입 전후 처리 시간·문의 건수로 효과를 증명"], ["대학의 평판", "외부 대회 출품과 타 대학 공유로 대외 성과 창출"]], "kpis": [["타 부서 확산 건수(누적, 건)", [2, 6, 12, 20]], ["효과 측정 완료 도구 비율(%)", [50, 70, 80, 90]]], "subs": [["D1", "처별 전담자·커뮤니티", "AHEAD TEAM 처별 전담, 직원 AI 모임·이달의 도구"], ["D2", "성과 측정", "도구별 전후 비교, 성과 대시보드"], ["D3", "대외 확산", "외부 대회 출품, 우수사례집·타 대학 공유"]], "refs": [["성남·서울", "처리 시간·개발비로 효과 제시 (국내 3)"], ["서울 광진구", "검증된 도구를 전사 플랫폼에 연동·소스 공개 (국내 4)"], ["U-M", "부서 비서 툴킷·워크숍으로 확산 (해외 2)"]]}}, "rm": {"A": {"rows": [["A1 위험도별 차등 절차", "A1-1 정보 공개 수준별 기준", "가이드라인 6단계별 입력 가능 자료·사용 도구를 업무 사례별로 정리", ["수준별 기준·업무 사례 확정"], ["부서별 사례 보강"], ["AI 플랫폼 연계 기준 반영"], ["정기 개정"], "AI전략팀"], ["A1 위험도별 차등 절차", "A1-2 간이·정식 검수 트랙 설계", "개인정보 유무로 검수 깊이를 나눔", ["간이 1주 · 정식 3자 검수"], ["처리 기간 점검"], ["트랙별 통계 공개"], ["정착"], "AI전략팀"], ["A2 허용 도구· 계정 관리", "A2-1 허용 AI 도구 목록 공개", "도구별 허용 정보 공개 수준을 한 표로 공개", ["목록 게시"], ["반기별 갱신"], ["반기별 갱신"], ["반기별 갱신"], "전산개발팀"], ["A2 허용 도구· 계정 관리", "A2-2 학교 계정·비용 승인 절차", "업무 도구는 학교 계정으로, 유료 API는 예산·한도 승인", ["예산 코드·월 한도 승인"], ["부서 공용 계정 검토"], ["비용 현황 공개"], ["정착"], "총무팀"], ["A3 지식재산· 지속성 규정", "A3-1 지식재산 귀속·보상 기준", "직무상 도구는 학교(산학협력단) 귀속, 제작자 기록", ["귀속·기록 원칙"], ["직무발명 보상 연계"], ["운영"], ["운영"], "기획팀"], ["A3 지식재산· 지속성 규정", "A3-2 원본 보관·플랫폼 이관 규정", "소스·프롬프트를 학교 저장소에 보관, 플랫폼 변경 시 이관", ["보관 의무화"], ["이관 절차 마련"], ["이관 사례 점검"], ["정착"], "전산개발팀"]], "outputs": ["세부 지침·정보 공개 수준별 기준 확정, 허용 AI 도구 목록 공개", "검수 트랙별 처리 기간 점검, 직무발명 보상 연계", "AI 플랫폼 연계 기준 반영, 트랙별 통계 공개", "세부 지침 정기 개정 체계 정착"]}, "B": {"rows": [["B1 3자 통합 검수", "B1-1 3자 검수위원회 운영", "현업·전산·개인정보 담당이 함께 검토", ["위원 구성", "체크리스트 확정"], ["분기별 정기 검수"], ["검수 기간 단축"], ["정착"], "AI전략팀"], ["B1 3자 통합 검수", "B1-2 전자결재 기반 신청·검수", "등록 신청과 검수 결과를 전자결재로 처리", ["신청서 양식 도입"], ["전자결재 연계"], ["처리 현황 조회"], ["정착"], "총무팀"], ["B2 학교 도구함", "B2-1 「학교 도구함」 구축", "하는 일·제작자·정보 공개 수준·담당자를 담은 도구 카드", ["그룹웨어 게시판"], ["검색·분류"], ["이용 통계 표시"], ["정착"], "전산개발팀"], ["B2 학교 도구함", "B2-2 AI 플랫폼 부서 비서 등록", "부서 AI 비서를 대학 AI 플랫폼 안에 등록·공유", ["제작 안내서 배포"], ["부서 비서 시범"], ["여러 부서 도구 SSO(통합인증) 기준"], ["정착"], "AI전략팀"], ["B3 운영· 인수인계", "B3-1 책임자 2인·운영 문서", "운영 책임자·대체 담당자와 운영 문서 의무화", ["양식 마련"], ["인사 발령 시 점검"], ["운영"], ["운영"], "AI전략팀"], ["B3 운영· 인수인계", "B3-2 연 1회 점검·폐기·이관", "쓰이지 않는 도구는 폐기, 큰 도구는 전산 이관", ["장학 서비스 3종 첫 점검"], ["전 도구 정기 점검"], ["전산 이관 기준 적용"], ["정착"], "전산개발팀"]], "outputs": ["검수위원회·체크리스트 확정, 장학 서비스 3종 포함 5건 등록", "전자결재 연계, 도구함 검색·분류, 누적 12건", "이용 통계 공개, 전산 이관 기준 적용, 누적 20건", "누적 30건, 인수인계 후 운영 유지율 90%"]}, "C": {"rows": [["C1 공모· 기수제", "C1-1 과제 공모·과제 은행", "부서가 불편 과제를 올리고 메이커가 골라 해결", ["1기 공모", "과제 은행 개설"], ["익명 아이디어 접수"], ["연 2회 공모"], ["정착"], "기획팀"], ["C1 공모· 기수제", "C1-2 기수별 7주 과정", "과제 찾기 → 제작 → 검수 → 공유", ["시범 적용(팀원 1명)", "1기(10명 내외)"], ["2~3기 운영"], ["부서 추천 전형 추가"], ["상시 운영"], "기획팀"], ["C2 교육·멘토· 인증", "C2-1 실습형 워크숍 「나도 개발자」", "반복 업무 1가지로 시제품 제작 → 구성원 의견 반영, 교재: 장학 서비스 3종 제작 과정", ["워크숍 시범", "실습 자료 정리"], ["기수별 정례화"], ["온라인 과정화"], ["정착"], "총무팀"], ["C2 교육·멘토· 인증", "C2-2 메이커 3단계 인증", "새싹 → 실천 → 확산 메이커", ["인증 기준 마련"], ["첫 인증"], ["멘토 풀 구성"], ["정착"], "기획팀"], ["C3 성과 인정", "C3-1 성과공유회", "결과와 시도를 함께 평가(투트랙)", ["교내 AI 성과 공유회 연계"], ["메이커 부문 신설"], ["우수작 외부 출품"], ["정착"], "기획팀"], ["C3 성과 인정", "C3-2 인센티브·지식재산 지원", "참여 인센티브, 직무발명·저작권 등록 지원", ["인센티브 기준"], ["지식재산 등록 지원"], ["인사 평가 반영 검토"], ["정착"], "기획팀"]], "outputs": ["시범 적용(팀원 1명) → 메이커스 1기 수료, 워크숍·인증 기준 마련", "2~3기 운영, 첫 메이커 인증, 누적 30명", "연 2회 공모, 멘토 풀 구성, 누적 55명", "상시 운영 체계, 누적 80명"]}, "D": {"rows": [["D1 처별 전담자· 커뮤니티", "D1-1 처별 전담자(AHEAD TEAM)", "참가자 10명이 교내 10개 처를 1곳씩 맡아 과제 발굴·개발 지원·공유", ["시범 적용 후 운영안 확정"], ["10개 처 전담 운영"], ["처 공통 과제 협업"], ["전담자 인수인계·정착"], "AHEAD TEAM"], ["D1 처별 전담자· 커뮤니티", "D1-2 직원 AI 모임·이달의 도구", "부서 무관 모임, 수료자가 다음 기수 멘토, 등록 도구 월간 소개·시연", ["모임 구성", "이달의 도구 시작"], ["수료자 멘토 연결"], ["주제별 소모임"], ["정착"], "AI전략팀"], ["D2 성과 측정", "D2-1 도구별 효과 측정", "도입 전후 처리 시간·반복 문의 비교", ["측정 양식"], ["절감 비용 추산 추가"], ["연간 보고"], ["정착"], "기획팀"], ["D2 성과 측정", "D2-2 성과 대시보드", "등록 도구 수·이용 현황을 한 화면에", ["대시보드 개설"], ["대학 IR 연계 검토"], ["운영"], ["운영"], "AI전략팀"], ["D3 대외 확산", "D3-1 외부 대회 출품", "교내 우수작을 외부 AI 대회에 출품", ["참가 가능 대회 파악"], ["우수작 출품"], ["출품"], ["출품"], "기획팀"], ["D3 대외 확산", "D3-2 우수사례집·타 대학 공유", "도구·제작 과정·시연 영상 그룹웨어 게시, 업무 유형별 사례집, 공개 가능한 도구 공유", ["그룹웨어 게시(시연 영상)"], ["우수사례집(업무 유형별)"], ["지역 대학 세미나·도구 공개"], ["정착"], "기획팀"]], "outputs": ["처별 전담 운영안 확정, AI 모임·이달의 도구 시작, 측정 양식·대시보드", "10개 처 전담 운영, 업무 유형별 우수사례집, 확산 누적 6건", "효과 연간 보고, 공개 가능한 도구 공유, 확산 누적 12건", "확산 누적 20건, 효과 측정 완료 90%"]}}};
const COLORS = { A: 'var(--A)', B: 'var(--B)', C: 'var(--C)', D: 'var(--D)' };

/* ------------------------------------------------------------------ data */
const CASES = [
 { id:'asu', num:'CASE 01', name:'Arizona State University', type:'공모형', visit:false,
   media:{ yt:'ZL9C1B46nlY', title:'Arizona State University accelerates learning and research with ChatGPT Edu', ch:'OpenAI' },
   one:'교직원이 ‘AI로 무엇을 바꿀지’ 제안하면 대학이 골라 계정·플랫폼을 주고, 결과 보고를 받는 학기 단위 공모',
   stats:[['175+ → 105','1차 제안 → 선정 과제'],['400+','누적 제안 (2024. 7.)'],['2,500+','리터러시 과정 수강']],
   take:'도구를 모두에게 뿌리기보다 <b>쓸 계획이 있는 사람</b>에게 먼저 — 제안서가 곧 성과 관리의 출발점',
   apply:[['C','C1 메이커스 공모'],['D','D2 결과 보고 의무']],
   facts:[['사업명','AI Innovation Challenge (OpenAI 협력)'],['운영','중앙 IT 조직(Enterprise Technology)이 보안 환경을 맡고, 아이디어는 교수·직원이 주도'],['시작','2024. 2. 1. — 협력 발표 14일 만에 공모 시작, 이후 학기마다 반복(봄·여름·가을)'],['대상','교수·직원 → 2차(2024. 3.)부터 학생 연구자도 참여(지도교수 추천)'],['지원','ChatGPT 기업용 계정(이후 Edu) + 대학 AI 플랫폼(CreateAI) 이용권']],
   steps:[['제안서 제출','3대 우선 분야(교수·학습 / 공익 연구 / 일하는 방식) 중 하나를 골라 구체적 활용 계획 제출'],['심사·선정','연구·교육 혁신, 학생 성공, 업무 프로세스 개선 효과를 보고 학기마다 선정'],['계정·플랫폼 지급','선정 팀에 계정과 플랫폼 제공 — 1차 선정 팀은 6주 동안 과제 실행 (계정 800개 이상)'],['배우며 함께','리터러시 과정(2,500명+), 단과대학별 정기 모임(Coffee, Tea, and ChatGPT), Slack #ai 채널'],['결과 보고·공유','선정 팀은 활용 사례와 성과를 글로 제출 → 대학 뉴스·사례집으로 공개']],
   notes:['학기마다 반복되는 공모로 문턱을 낮추고 <b>결과 보고를 의무화</b>','공모 2주 만에 17개 단과대학 중 14곳에서 제안이 들어옴','예: 학술 글쓰기 도우미, 보건대학 환자 응대 연습 챗봇(Sam), 연구 참여자 모집 GPT'],
   applyFull:['<b>C1</b> 메이커스 공모: 제안서 1장(불편·사용자·데이터) → 기수별 선정','<b>D2</b> 수료 시 「사용 사례·효과」 1쪽 보고 의무화 → 성과공유회·도구함에 활용','선정 기준을 미리 공개해 제안서 수준을 높임'],
   src:'ASU Enterprise Technology(2024. 3.) · ASU News(2024. 8.) · OpenAI 고객 사례(ASU) · ai.asu.edu · ASU 학장 회의 발표자료(2024. 7.)' },
 { id:'umich', num:'CASE 02', name:'University of Michigan', type:'플랫폼형', visit:false,
   media:{ yt:'Sq1PnODBWek', title:'How to Use U-M Maizey', ch:'University of Michigan ITS' },
   one:'중앙 IT가 ‘코딩 없이 AI 비서를 만드는 플랫폼’을 깔아 주고, 각 부서가 자기 자료로 비서를 만들어 공유',
   stats:[['1.5만 명','하루 평균 이용자 (2024 초)'],['1,000+','교수가 만든 AI 튜터 이용 학생'],['3종','앱 유형 (대화·기존 대화·일괄)']],
   take:'부서마다 따로 계약하지 않고 <b>하나의 안전한 플랫폼</b> 위에서 각자 만들게 함',
   apply:[['B','B2-2 부서 비서 등록'],['C','C2-1 실습형 교육']],
   facts:[['플랫폼','U-M GPT(대화형, 무료) · <b>Maizey</b>(노코드 비서 제작) · GPT Toolkit(개발자용)'],['운영','정보기술서비스(ITS) — 약 12명 팀이 여름 동안 구축해 2023. 8. 21. 출시'],['대상','3개 캠퍼스와 의료원의 교수·직원·학생'],['보호','입력 자료는 AI 학습에 쓰지 않음, 중간 민감도 자료(학생 기록 등)까지 허용·의료정보 제외(2024 기준)'],['비용','Maizey는 부서가 부서 예산 코드로 부담하는 구조 — 현재 2027. 6. 30.까지 무료']],
   steps:[['프로젝트 만들기','비서를 담을 「프로젝트」에서 접근 권한·비용·관리자, 자료 갱신 주기(주·월) 설정'],['자료 연결','부서가 가진 문서·웹사이트 등 공유 자료를 연결하고 색인'],['앱 고르기','대화형 비서(구글 워크스페이스·Canvas·Slack·Zoom 연결) 또는 일괄 처리(PDF 묶음 → 표)'],['설정·게시','목적·이용 대상·지시문을 정해 게시, 앱마다 이용 그룹 지정 — 실행 전 사용자 승인'],['확산 지원','인문과학대(LSA) 「부서 AI 비서 툴킷」, 실습 워크숍 「Make a Maizey」']],
   notes:['권한·자료·비용을 개인이 아닌 <b>프로젝트 단위</b>로 관리','학생생활 챗봇이 1,500개 이상의 학생단체를 안내','예: 학사 상담 챗봇, 구매 제안서 도우미, 도서 추천, 과목별 AI 튜터'],
   applyFull:['<b>B2-2</b> 대학 AI 플랫폼 안에 「부서 비서」를 프로젝트 단위(권한·자료·책임자)로 등록','<b>C2-1</b> 「Make a Maizey」처럼 첫 비서를 직접 만들어 보는 실습형 교육','부서 비서 제작 안내서(툴킷) 배포'],
   src:'EDUCAUSE Review(2024. 2.) · U-M ITS 「Maizey In Depth」·「AI Services Pricing」·「FY2026 Emerging Technology」 · LSA Technology Services' },
 { id:'stanford', num:'CASE 03', name:'Stanford University', type:'승인형', visit:true,
   media:{ img:'assets/img/place_stanford.jpg', credit:'Frank Schulenburg · CC BY-SA 4.0' },
   one:'기본 AI 도구는 전 구성원에게 바로 열고, 외부 연결·자동화처럼 위험이 큰 기능과 개발용 API만 따로 승인',
   stats:[['3종','6. 30. 동시 도입 기업용 AI'],['2~5일','개발용 API 키 발급'],['2027. 8.','시범 종료·이용률 평가']],
   take:'전부 막거나 전부 허용하지 않고 <b>위험한 기능에만 관문</b>',
   apply:[['A','A1 간이·정식 트랙'],['A','A2-2 비용 승인']],
   facts:[['운영','대학 IT(UIT) AI 팀 — 「AI 서비스 매트릭스」(도구별 허용 데이터)와 승인 커넥터 목록 공개'],['도입','2026. 6. 30. ChatGPT Edu · Gemini Enterprise · Claude for Education 동시 도입'],['대상','교수·학생·박사후연구원·직원 전체'],['기간','2027. 8.까지 시범 운영 — 이용률을 평가해 계속 여부 결정'],['개발','AI Playground(여러 모델 체험, 2024 가을~) · AI API Gateway(직접 개발용 키)']],
   steps:[['바로 쓰기','신청서 + 학교 계정 로그인 + 책임 있는 사용 약관 동의 (Gemini는 첫 로그인 시 자동)'],['등급 확인','AI 서비스 매트릭스에서 도구별 허용 위험 등급(저·중·고위험, 의료정보) 확인'],['추가 승인','커넥터·플러그인·반복 업무 흐름은 학생 기록·재무·인사 정보 보호를 위해 추가 점검 후 승인'],['개발 키 신청','ServiceNow 신청 → 예산 코드(PTA) 책임자 승인 → 2~5일 내 발급'],['지원·공지','UIT AI 교육, #ai-playground Slack 채널, 월별 업데이트 안내']],
   notes:['개발 비용은 <b>부서 예산 코드</b>에 연결하고 키마다 예산 상한을 정해 통제','시범 기간을 정하고 <b>이용률로 계속 여부</b>를 판단'],
   applyFull:['<b>A1</b> 간이·정식 트랙: 기본 사용은 자유, 개인정보·외부 연결만 정식 검수','<b>A2-2</b> 유료 API는 예산 코드·월 한도 승인','현지 방문 때 추가 승인 기준과 기간, 만든 사람이 떠난 뒤 운영을 확인'],
   src:'Stanford UIT News(2026. 6. 24.) · UIT 「Developers Can Now Try Out the AI API Gateway」 · AI Services Matrix · UIT 월별 업데이트(2026. 10.~11.)' },
 { id:'berkeley', num:'CASE 04', name:'UC Berkeley', type:'등급형', visit:true,
   media:{ img:'assets/img/place_berkeley.jpg', credit:'Doug Letterman · CC BY 2.0' },
   one:'데이터를 P1~P4로 나눠 도구마다 허용 등급을 공개하고, 부서 AI 비서는 중앙 팀과 함께 만들어 공개',
   stats:[['4등급','데이터 보호 등급 P1~P4'],['P2 → P3','부서 비서 허용 등급 확대(계획)'],['$6,000','외부 공개 챗봇 연간 이용료']],
   take:'도구별 <b>최대 허용 등급을 한 표</b>로 공개해 직원이 스스로 판단',
   apply:[['A','A1 정보 공개 수준별 허용표'],['B','B1 3자 검수']],
   facts:[['데이터 등급','P1 공개 · P2 낮은 민감 · P3 중간 민감 · P4 높은 민감 — 허가 도구마다 「최대 허용 등급」 표시, 비허가 도구는 P1만'],['부서 비서','BearGPT 기업용 비서 — 부서·공식 업무용, 시범 운영 중'],['공용 도구','Campus AI Sandbox — 2025. 3. 20. 시범, 2025. 10. 2. P3 승인'],['거버넌스','Sandbox는 교무처장 AI 자문위원회(PAC-AI)가 후원하고 CIO가 총괄'],['기반','UC 샌디에이고 데이터센터 GPU에서 공개 모델(gpt-oss) 운영']],
   steps:[['등록 신청','부서(공식 업무 담당 교직원)가 등록 양식으로 부서 비서·공개 챗봇 신청'],['자료 함께 정리','BearGPT 팀이 자료 범위 설정·선별·정리를 함께 진행해 답변 정확성 확보'],['구성','주관 부서가 공식 자료를 관리, 웹 크롤러·커넥터로 연결, 규정에 맞는 보안 장치 설정'],['공개 범위 결정','내부용: 교직원 로그인(P2) / 외부용: 누리집 「Ask Bear GPT」 버튼(P1 공개 정보만)'],['운영·확대','시범 운영 중 기술 지원(전용 메일), P3 업무까지 확대 계획(2026)']],
   notes:['부서 비서는 혼자 만들지 않고 중앙 팀과 <b>자료 정리부터 함께</b>','교직원은 Sandbox에 바로 로그인 — 행정 업무용 공용 도구는 문턱 없이','외부 공개 챗봇은 연간 $6,000, 내부 비서는 시범 기간 무료'],
   applyFull:['<b>A1</b> 가이드라인 6단계 정보 공개 수준별 도구 허용표','<b>B1</b> 부서 비서는 AI전략팀과 자료를 함께 정리하는 3자 검수','현지 방문 때 부서 AI 비서 검토 항목, 데이터 등급별 사용 기준을 확인'],
   src:'UC Berkeley AI 누리집 — 「BearGPT Enterprise Assistants」 · 「Campus AI Sandbox」 · 「Licensed AI Tools」 (2025~2026)' },
 { id:'ai', num:'CASE 05', name:'OpenAI · Google', type:'관리형', visit:true,
   media:{ img:'assets/img/place_openai.jpg', credit:'Coolcaesar · CC BY 4.0' }, video:{ yt:'0cmkCCCqais', title:'Scale expertise by sharing custom Gemini Gems with your team', ch:'Google Workspace' },
   one:'AI 기업은 직원이 만든 비서를 ‘누가 만들고, 어디까지 공유하고, 무엇과 연결하는지’로 관리',
   stats:[['3가지','만들기 · 공유 · 연결을 관리자가 결정'],['2026. 10.','맞춤형 GPT 신규 제작 종료 → 플러그인 이관'],['2025. 9.','Gem 공유 기능 출시']],
   take:'공유는 쉽게, 범위는 관리자가 — <b>「만들기」와 「퍼뜨리기」를 따로 통제</b>',
   apply:[['B','B2 공유 범위 표시'],['A','A3 원본 보관']],
   facts:[['OpenAI 만들 권한','관리자가 역할별로 GPT 제작·수정 권한 부여'],['OpenAI 공유 범위','초대한 사람만 / 워크스페이스 안 / 더 넓게 중 허용 범위 결정'],['OpenAI 연결 통제','GPT 안의 앱 사용 켜기·끄기, 외부 호출은 허용한 도메인만'],['OpenAI 전환','맞춤형 GPT를 플러그인으로 이관 — 기업용 신규 제작 2026. 10. 26. 종료, 이관 뒤 원본은 읽기 전용'],['Google 공유 방식','구글 드라이브 파일처럼 공유 — 받은 사람은 권한에 따라 사용·편집·사본 만들기'],['Google 저장·관리','공유된 Gem은 드라이브에 저장되어 드라이브 공유 정책이 그대로 적용, 관리 콘솔에서 공유 켜기·끄기']],
   steps:[],
   notes:['플랫폼이 바뀌면 직원이 만든 비서도 옮겨야 함 → <b>지시문·자료 원본을 기관이 보관</b>해야 이어짐','새 규칙을 따로 만들지 않고 <b>기존 문서 공유 규칙</b>을 AI 비서에도 그대로 적용','활용 예: 팀장이 만든 「브랜드 말투」 Gem을 부서 전체에 공유해 일관성 유지'],
   applyFull:['<b>B2</b> 도구 카드에 공유 범위(부서/전체)와 연결 시스템 표시','<b>A3</b> 지시문·자료 원본을 학교 저장소에 보관 (GPT → 플러그인 전환 대비)','현지 방문 때 맞춤형 비서의 공유 범위·관리 방식을 확인'],
   src:'OpenAI Help Center 「Managing GPT access in Enterprise and Edu workspaces」·「Custom GPT retirement」(2026) · Google Workspace Updates 「Gems sharing」(2025. 9.) · Google Workspace 관리자 도움말' },
 { id:'compare', num:'CASE 06', name:'UC San Diego · Georgia State', type:'비교 사례', visit:false,
   media:{ yt:'pZfQ1LpVdsc', title:"Georgia State's chatbot helps students navigate enrollment hurdles", ch:'Atlanta News First' },
   one:'직원의 AI 아이디어는 짧은 상담으로 걸러 시범 과제로(UCSD), 학생에게는 먼저 안내하고 효과를 비교 측정(GSU)',
   stats:[['격주','AI 아이디어 상담 (UCSD)'],['+3.3%p','제때 등록 (GSU 무작위 비교)'],['30%+ ↓','여름 이탈 감소 (GSU)']],
   take:'아이디어는 <b>짧은 상담</b>으로 거르고, 효과는 <b>비교 집단</b>으로 측정',
   apply:[['C','C1-1 아이디어 상담'],['B','B3 연 1회 점검']],
   facts:[['UCSD 운영','대학 AI 프로그램 TritonAI — 자체 AI 플랫폼(TritonGPT) 운영, 대학 데이터에 쓸 도구 검토, 교육, 팀별 제작 지원'],['UCSD 상담','격주 금요일 「AI Use-Case Meeting」 — 교직원이 아이디어를 가져와 5~60분 발표, 「진행·변경·중단」 권고'],['UCSD 4단계','발견 → 시범(제한된 환경) → 입증(도달·효율·품질·신뢰) → 운영(운영 기록으로 개선·축소·폐기)'],['GSU 배경','합격생이 입학 전에 이탈하는 「여름 이탈(summer melt)」 대응 — 문자 챗봇 「Pounce」'],['GSU 먼저 안내','학교 기록상 미완료 과제가 있는 학생에게만 마감 전 문자, 끝내면 다음 과제까지 조용히'],['GSU 효과','합격생 절반에게만 안내한 무작위 비교 → 제때 등록 3.3%p↑, 표준 소통 방식이 된 뒤 여름 이탈 30% 이상 감소']],
   steps:[],
   notes:['제안에 담을 것: 쓸 사람 · 할 일 · 정답이 나오는 곳 · 성공을 재는 방법 (UCSD)','질문은 대부분 AI가 바로 답하고 일부만 상담 직원에게 연결 — 사람 지원을 대체하지 않고 보완 (GSU)','공통점: 시작은 작게, 판단은 사람이, 효과는 숫자로'],
   applyFull:['<b>C1-1</b> 격주 「AI 아이디어 상담」 — 제안서에 쓸 사람·할 일·정답 출처·성공 기준 4가지','<b>B3</b> 운영 기록으로 개선·축소·폐기 = 연 1회 점검','<b>D2</b> 효과는 가능한 한 비교 집단으로 측정'],
   src:'TritonAI 「AI Use-Case Meeting」·「Strategy」·「Get Involved」 · UC San Diego Today 「Say Hello to TritonGPT」 · Brookings(2018. 9. 11.) · Page & Gehlbach, AERA Open(2017) · GSU NISS(2022)' }
];

const LEVELS = [
 { ex:'공지된 장학 요강, 학사 일정, 시설 안내', tool:'허용 목록의 AI 도구', track:'간이 검수<br><span class="note">부서장·전산 · 1주</span>', scope:'전체 공개 가능', sample:['💬','장학 요강 안내 챗봇','공지된 장학 요강·일정을 넣어 학생 질문에 답해요 → 간이 검수'] },
 { ex:'부서 업무 자료, 통계, 내부 매뉴얼', tool:'학교 계약 AI 플랫폼만', track:'간이 검수<br><span class="note">부서장·전산 · 1주</span>', scope:'교직원 한정', sample:['🔎','부서 업무 매뉴얼 검색 비서','내부 매뉴얼·업무 통계를 찾아 줘요 → 간이 검수'] },
 { ex:'학번, 성적, 소득구간, 연락처', tool:'학교 계약 플랫폼 + 개인정보 담당 승인', track:'3자 정식 검수<br><span class="note">현업·전산·개인정보</span>', scope:'권한자 한정', sample:['🧾','장학생 명단·성적 대조 도구','학번·성적·소득구간을 대조해요 → 3자 정식 검수'] },
 { ex:'가이드라인 정의에 따름', tool:'입력하지 않음 (원칙)', track:'필요 시 별도 협의', scope:'—', sample:['⛔','원칙적으로 AI 도구에 넣지 않아요','꼭 필요하면 관련 부서와 별도로 협의해요'] }
];

const KPIS = [
 { k:'등록 도구 수', u:'건', d:'학교 도구함 등록 (누적)', v:[5,12,20,30] },
 { k:'메이커스 수료자', u:'명', d:'기수별 수료 인원 (누적)', v:[10,30,55,80] },
 { k:'타 부서 확산', u:'건', d:'만든 부서 밖에서 쓰는 도구 (누적)', v:[2,6,12,20] },
 { k:'인수인계 후 운영 유지율', u:'%', d:'담당자 변경 후 6개월 이상 운영 비율', v:[null,80,85,90] }
];

const GANTT = [
 ['A1','위험도별 차등 절차','A',0,2,'등급·트랙 확정 → 시행'],['A2','허용 도구·계정 관리','A',0,5,'목록 공개 · 반기별 갱신'],['A3','지식재산·지속성 규정','A',1,3,'귀속·보관·이관 규정'],
 ['B1','3자 통합 검수','B',0,5,'시범 검수 → 분기별 정기 검수'],['B2','학교 도구함','B',1,4,'게시판 → 검색·분류 → 플랫폼 연계'],['B3','운영·인수인계 관리','B',1,5,'책임자 2인 · 연 1회 점검'],
 ['C1','공모·기수제 운영','C',0,5,'시범 적용(1명) → 1기 → 연 2회 → 상시'],['C2','교육·멘토·인증','C',1,4,'워크숍 「나도 개발자」 → 첫 인증'],['C3','성과 인정','C',1,5,'성과공유회 · 인센티브 · 지식재산'],
 ['D1','처별 전담자·커뮤니티','D',1,5,'처별 전담자 · AI 모임 · 이달의 도구'],['D2','성과 측정','D',1,5,'측정 양식 → 대시보드 → 연간 보고'],['D3','대외 확산','D',2,5,'외부 대회 · 대학 간 공유']
];

/* ------------------------------------------------------------------ helpers */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));
function ytHTML(id, title, ch) {
  return `<div class="yt" data-yt="${id}" data-title="${esc(title)}" data-ch="${esc(ch)}"></div>`;
}
function initYT(root = document) {
  $$('.yt', root).forEach(el => {
    if (el.dataset.ready) return;
    el.dataset.ready = 1;
    const id = el.dataset.yt;
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-label', '영상 재생: ' + el.dataset.title);
    el.innerHTML = `<span class="yt-ch">▶ ${esc(el.dataset.ch)}</span><span class="play"></span><span class="cap">${esc(el.dataset.title)}<small>YouTube 영상 · 눌러서 재생</small></span>`;
    const go = e => {
      e.stopPropagation();
      if (el.querySelector('iframe')) return;
      el.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1" title="${esc(el.dataset.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
      if (!el.parentElement.querySelector('.ytlink')) {
        const a = document.createElement('a');
        a.className = 'ytlink'; a.href = 'https://www.youtube.com/watch?v=' + id; a.target = '_blank'; a.rel = 'noopener';
        a.textContent = '재생이 안 되면 YouTube에서 보기 ↗';
        el.closest('.media, .vid-card, .pv') ? el.closest('.media, .vid-card, .pv').insertAdjacentElement('afterend', a) : null;
      }
    };
    el.addEventListener('click', go);
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(e); } });
  });
}

/* ------------------------------------------------------------------ header, nav */
const header = $('#header'), progress = $('#progress'), toTop = $('#toTop');
const spyMap = [['why','why'],['needs','why'],['global','global'],['korea','korea'],['plan','plan'],['system','plan'],['rule','plan'],['gate','plan'],['makers','plan'],['spread','plan'],['roadmap','roadmap'],['org','roadmap'],['visit','visit'],['after','visit'],['effect','effect']];
function onScroll() {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  header.classList.toggle('scrolled', y > innerHeight * 0.75);
  progress.style.width = (h > 0 ? y / h * 100 : 0) + '%';
  toTop.classList.toggle('show', y > innerHeight * 1.5);
  let cur = '';
  for (const [id, nav] of spyMap) { const s = document.getElementById(id); if (s && s.getBoundingClientRect().top < 140) cur = nav; }
  $$('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();
toTop.addEventListener('click', () => scrollTo({ top: 0 }));
const burger = $('#burger'), drawer = $('#drawer');
burger.addEventListener('click', () => drawer.classList.toggle('open'));
$$('#drawer a').forEach(a => a.addEventListener('click', () => drawer.classList.remove('open')));

/* ------------------------------------------------------------------ cases */
function caseMedia(c) {
  if (c.media.yt) return ytHTML(c.media.yt, c.media.title, c.media.ch);
  return `<img src="${c.media.img}" alt="${esc(c.name)}" loading="lazy"><span class="credit">사진: ${esc(c.media.credit)}</span>`;
}
$('#caseGrid').innerHTML = CASES.map((c, i) => `
 <article class="card case rv d${i % 3}">
  <div class="media">${caseMedia(c)}<div class="badges">${c.visit ? '<span class="chip y">현지 방문</span>' : ''}</div></div>
  <div class="body">
   <span class="num">${c.num} · <span style="color:var(--muted)">${c.type}</span></span>
   <h3>${c.name}</h3>
   <p class="one">${c.one}</p>
   <div class="stats">${c.stats.map(s => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}</div>
   <p class="take">${c.take}</p>
   <div class="applyrow">우리 대학 적용 ${c.apply.map(a => `<span class="chip" style="background:#fff;border:1px solid var(--line)"><i class="code ${a[0]}" style="min-width:18px;height:18px;font-size:10px;padding:0 4px">${a[0]}</i>${a[1]}</span>`).join('')}</div>
   <button class="btn line sm more" data-case="${c.id}">운영 방식 자세히 보기 →</button>
  </div>
 </article>`).join('');

const modal = $('#modal'), panel = $('#panel');
function openCase(id) {
  const c = CASES.find(x => x.id === id);
  const v = c.video || (c.media.yt ? c.media : null);
  const media = v
    ? `<div class="pv" style="aspect-ratio:16/9;border-radius:16px;overflow:hidden;margin-bottom:6px">${ytHTML(v.yt, v.title, v.ch)}</div>`
    : `<div style="border-radius:16px;overflow:hidden;aspect-ratio:16/7;margin-bottom:6px"><img src="${c.media.img}" alt="" style="width:100%;height:100%;object-fit:cover"></div><p class="note" style="font-size:11.5px">사진: ${esc(c.media.credit)}</p>`;
  panel.innerHTML = `
   <button class="x" aria-label="닫기">×</button>
   <div class="ph"><span class="num" style="font-size:13px;font-weight:900;color:var(--indigo2)">${c.num}</span> <span class="chip">${c.type}</span> ${c.visit ? '<span class="chip y">현지 방문</span>' : ''}
    <h3>${c.name}</h3><p>${c.one}</p></div>
   <div class="pb">
    ${media}
    <h4>한눈에 보기</h4><dl class="facts">${c.facts.map(f => `<dt>${f[0]}</dt><dd>${f[1]}</dd>`).join('')}</dl>
    ${c.steps.length ? `<h4>이렇게 운영해요</h4><ol class="steps">${c.steps.map(s => `<li><div><b>${s[0]}</b><span>${s[1]}</span></div></li>`).join('')}</ol>` : ''}
    <h4>눈여겨볼 점</h4><ul class="bul">${c.notes.map(n => `<li>${n}</li>`).join('')}</ul>
    <div class="apply-box" style="margin-top:18px"><h5>→ 우리 대학 적용</h5><ul>${c.applyFull.map(a => `<li>✔ <span>${a}</span></li>`).join('')}</ul></div>
    <p class="src">출처: ${esc(c.src)}</p>
   </div>`;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  initYT(panel);
  $('.x', panel).focus();
}
function closeModal() { modal.classList.remove('open'); document.body.style.overflow = ''; panel.innerHTML = ''; }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-case]'); if (b) openCase(b.dataset.case);
  if (e.target === modal || e.target.closest('.x')) closeModal();
});
addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); lb.classList.remove('open'); } });

/* ------------------------------------------------------------------ korea lanes */
$$('.lane-flow button').forEach(b => b.addEventListener('click', () => {
  $$('.lane-flow button').forEach(x => x.classList.toggle('on', x === b));
  $$('[data-lane-panel]').forEach(p => p.classList.toggle('on', p.dataset.lanePanel === b.dataset.lane));
  const p = $(`[data-lane-panel="${b.dataset.lane}"]`);
  $$('.rv', p).forEach(x => x.classList.add('in'));
  runBars(p);
}));
function runBars(root) { $$('[data-bars] i', root).forEach(i => requestAnimationFrame(() => { i.style.width = i.dataset.w + '%'; })); }

/* ------------------------------------------------------------------ explorer */
const exTabs = $('#exTabs'), exPanel = $('#exPanel');
const SHORT = { A:'규칙 · 세부 지침', B:'관문 · 검수와 등록', C:'사람 · 공모와 교육', D:'확산 · 공유와 측정' };
exTabs.innerHTML = 'ABCD'.split('').map(k => `<button class="ex-tab${k === 'A' ? ' on' : ''}" data-ex="${k}"><i class="code ${k}">${k}</i><div><b>${PLAN.def[k].name}</b><span>${SHORT[k]}</span></div></button>`).join('');
function renderEx(k) {
  const d = PLAN.def[k], rm = PLAN.rm[k];
  const subs = d.subs.map(s => {
    const progs = rm.rows.filter(r => r[1].startsWith(s[0] + '-'));
    return `<div class="sub"><div class="sub-h"><i class="code ${k}">${s[0]}</i><div><b>${s[1]}</b><br><span>${s[2]}</span></div></div>
     <div class="scroll-x"><div style="min-width:720px"><div class="prog head"><div>프로그램</div><div>2027</div><div>2028</div><div>2029</div><div>2030</div><div>주관(안)</div></div>
     ${progs.map(r => `<div class="prog"><div>${r[1]}<small>${r[2]}</small></div>${[r[3], r[4], r[5], r[6]].map(y => `<div>${(Array.isArray(y) ? y : [y]).join('<br>')}</div>`).join('')}<div class="dept">${r[7]}</div></div>`).join('')}
     </div></div></div>`;
  }).join('');
  exPanel.innerHTML = `
   <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><i class="code ${k}" style="width:46px;height:46px;font-size:20px;border-radius:14px">${k}</i><div><span class="note" style="font-weight:800">발전과제 ${k}</span><h3 style="font-size:26px;color:var(--navy);letter-spacing:-.02em;line-height:1.3">${d.name}</h3></div>
    <a class="btn line sm" style="margin-left:auto" href="#${{ A:'rule', B:'gate', C:'makers', D:'spread' }[k]}">운영 모델 보기 ↓</a></div>
   <ul class="bul lead" style="margin-top:14px">${d.purpose.map(p => `<li>${p}</li>`).join('')}</ul>
   <div class="subs">${subs}</div>
   <div class="effects3">${d.effects.map(e => `<div><b>${e[0]}</b>${e[1]}</div>`).join('')}</div>
   <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;align-items:center"><span class="note" style="font-weight:800">참고 사례</span>${d.refs.map(r => `<span class="chip k">${r[0]} · ${r[1]}</span>`).join('')}</div>
   <div style="margin-top:14px;display:grid;grid-template-columns:repeat(4,1fr);gap:8px" class="ex-out">${rm.outputs.map((o, i) => `<div style="background:${['#a9b4ff','#7c72ff','var(--indigo2)','var(--navy)'][i]};color:${i ? '#fff' : '#1b1d55'};border-radius:12px;padding:10px 12px;font-size:12.5px;line-height:1.5"><b style="color:inherit;display:block">${2027 + i}년 핵심 산출물</b>${o}</div>`).join('')}</div>`;
}
renderEx('A');
exTabs.addEventListener('click', e => {
  const b = e.target.closest('[data-ex]'); if (!b) return;
  $$('.ex-tab').forEach(x => x.classList.toggle('on', x === b));
  renderEx(b.dataset.ex);
});

/* ------------------------------------------------------------------ A levels */
function renderLevel(i) {
  const L = LEVELS[i];
  $('#lvOut').innerHTML = `<div><small>예시 자료</small><b>${L.ex}</b></div><div><small>쓸 수 있는 도구</small><b>${L.tool}</b></div><div><small>검수 트랙</small><b>${L.track}</b></div><div><small>공개 범위</small><b>${L.scope}</b></div>`;
  $('#lvEx').innerHTML = `<span class="ic">${L.sample[0]}</span><div><span class="note" style="color:#aeb2e8;font-weight:800">업무 사례 예시</span><br><b>${L.sample[1]}</b><br><span>${L.sample[2]}</span></div>`;
}
renderLevel(0);
$('#levels').addEventListener('click', e => {
  const b = e.target.closest('[data-lv]'); if (!b) return;
  $$('.level').forEach(x => x.classList.toggle('on', x === b));
  renderLevel(+b.dataset.lv);
});

/* ------------------------------------------------------------------ B flow + checklist */
$('#privSeg').addEventListener('click', e => {
  const b = e.target.closest('[data-p]'); if (!b) return;
  $$('#privSeg button').forEach(x => x.classList.toggle('on', x === b));
  const p = b.dataset.p;
  $$('#gflow .gstep').forEach(s => {
    const k = s.dataset.k;
    if (k === 'all') return;
    s.classList.toggle('on', k === p);
    s.classList.toggle('off', k !== p);
  });
});
const checks = $$('#checks .ck');
checks.forEach(c => c.addEventListener('click', () => {
  c.classList.toggle('on');
  const n = checks.filter(x => x.classList.contains('on')).length;
  const d = $('#ckDone');
  d.textContent = n === checks.length ? '✓ 6개 모두 확인 — 등록을 신청할 수 있어요' : `6개 중 ${n}개 확인`;
  d.classList.toggle('ok', n === checks.length);
}));

/* ------------------------------------------------------------------ D cycle */
const CYC = [['만든다','메이커스'],['검수·등록','등록제'],['소개한다','이달의 도구'],['가져다 쓴다','타 부서'],['측정한다','전후 비교'],['개선한다','다음 기수']];
const cyc = $('#cycle');
CYC.forEach((c, i) => {
  const a = (i / CYC.length) * Math.PI * 2 - Math.PI / 2;
  const n = document.createElement('div');
  n.className = 'cnode';
  n.style.left = (50 + Math.cos(a) * 37.5) + '%';
  n.style.top = (50 + Math.sin(a) * 37.5) + '%';
  n.innerHTML = `<b>${c[0]}</b><span>${c[1]}</span>`;
  cyc.appendChild(n);
});
let ci = 0;
const nodes = $$('.cnode', cyc), arc = $('#cycArc');
function stepCycle() {
  nodes.forEach((n, i) => n.classList.toggle('on', i === ci));
  arc.setAttribute('transform', `rotate(${-90 + ci * 60 - 30} 200 200)`);
  ci = (ci + 1) % nodes.length;
}
arc.style.transition = 'transform .8s';
stepCycle();
setInterval(stepCycle, 1600);

/* ------------------------------------------------------------------ gantt */
const COLS = ['2027 상반기','2027 하반기','2028','2029','2030'];
const g = $('#gantt');
g.innerHTML = `<div class="g-head"><div>세부과제</div>${COLS.map(c => `<div>${c}</div>`).join('')}</div>` +
  GANTT.map((r, i) => `<div class="g-row"><div class="lab"><i class="code ${r[2]}">${r[0]}</i>${r[1]}</div>${COLS.map((c, j) => `<div class="cell${j < 2 ? ' first2' : ''}"></div>`).join('')}
   <div class="g-bar" title="${esc(r[5])}" style="left:calc(210px + (100% - 210px) * ${r[3] / 5} + 6px);width:calc((100% - 210px) * ${(r[4] - r[3]) / 5} - 12px);background:${COLORS[r[2]]};transition-delay:${i * 0.05}s">${r[5]}</div></div>`).join('') +
  [1, 2, 3].map(k => `<div class="g-gate" style="left:calc(210px + (100% - 210px) * ${k / 5})"><i></i></div>`).join('');

/* ------------------------------------------------------------------ KPI chart */
const kb = $('#kpiBtns');
kb.innerHTML = KPIS.map((k, i) => `<button class="kpi-btn${i ? '' : ' on'}" data-kpi="${i}"><div><b>${k.k}</b><span>${k.d}</span></div><em>${k.v[3]}${k.u}</em></button>`).join('');
function renderChart(i) {
  const k = KPIS[i], max = Math.max(...k.v.filter(v => v != null));
  $('#chartCols').innerHTML = k.v.map(v => `<div class="col"><b>${v == null ? '—' : v + k.u}</b><i data-h="${v == null ? 0 : (v / max * 88)}"></i></div>`).join('');
  $('#chartCap').textContent = `${k.k} · ${k.d}` + (k.v[0] == null ? ' — 2027년은 기준 마련' : '');
  requestAnimationFrame(() => requestAnimationFrame(() => $$('#chartCols i').forEach(b => b.style.height = b.dataset.h + '%')));
}
kb.addEventListener('click', e => {
  const b = e.target.closest('[data-kpi]'); if (!b) return;
  $$('.kpi-btn').forEach(x => x.classList.toggle('on', x === b));
  renderChart(+b.dataset.kpi);
});

/* ------------------------------------------------------------------ hub */
const hub = $('#hub'), hubSvg = $('#hubSvg');
let lines = '';
for (let i = 0; i < 10; i++) {
  const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
  const x = 50 + Math.cos(a) * 40, y = 50 + Math.sin(a) * 40;
  lines += `<line x1="200" y1="200" x2="${x * 4}" y2="${y * 4}" stroke="#d6daf3" stroke-width="2" stroke-dasharray="4 5"/>`;
  const n = document.createElement('div');
  n.className = 'hnode'; n.style.left = x + '%'; n.style.top = y + '%';
  n.innerHTML = `<b>처 ${i + 1}</b>전담 1명`;
  hub.appendChild(n);
}
hubSvg.innerHTML = lines;
let hi = 0; const hnodes = $$('.hnode', hub);
setInterval(() => { hnodes.forEach((n, i) => n.classList.toggle('on', i === hi)); hi = (hi + 1) % 10; }, 900);

/* ------------------------------------------------------------------ flips */
$$('.flip').forEach(f => {
  f.addEventListener('click', () => f.classList.toggle('on'));
  f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.classList.toggle('on'); } });
});
let flipped = false;
$('#flipAll').addEventListener('click', () => { flipped = !flipped; $$('.flip').forEach((f, i) => setTimeout(() => f.classList.toggle('on', flipped), i * 120)); });

/* ------------------------------------------------------------------ lightbox */
const lb = $('#lb');
document.addEventListener('click', e => {
  const t = e.target.closest('[data-lb]');
  if (t) { $('img', lb).src = t.dataset.lb; lb.classList.add('open'); }
});
lb.addEventListener('click', () => lb.classList.remove('open'));

/* ------------------------------------------------------------------ observers */
function countUp(el) {
  const to = +el.dataset.count, suf = el.dataset.suffix || '', dur = 1400, t0 = performance.now();
  const f = t => {
    const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(to * e).toLocaleString('ko-KR') + suf;
    if (p < 1) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}
const io = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target;
  el.classList.add('in');
  $$('[data-count]', el).forEach(c => { if (!c.dataset.done) { c.dataset.done = 1; countUp(c); } });
  if (el.matches('[data-count]') && !el.dataset.done) { el.dataset.done = 1; countUp(el); }
  io.unobserve(el);
}), { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
$$('.rv').forEach(el => io.observe(el));
$$('[data-count]').forEach(el => { if (!el.closest('.rv')) io.observe(el); });

const io2 = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target;
  if (el.id === 'gantt') el.classList.add('in');
  if (el.id === 'chart') renderChart(+($('.kpi-btn.on') || { dataset: { kpi: 0 } }).dataset.kpi);
  if (el.matches('[data-ring]')) $('.rg', el).style.strokeDashoffset = 314 * (1 - el.dataset.ring / 100);
  if (el.matches('[data-bars]')) runBars(el.parentElement);
  io2.unobserve(el);
}), { threshold: 0.3 });
[$('#gantt'), $('#chart'), ...$$('[data-ring]'), ...$$('[data-bars]')].forEach(el => el && io2.observe(el));

/* autoplay videos only while visible */
const vio = new IntersectionObserver(es => es.forEach(en => {
  const v = en.target;
  if (en.isIntersecting) { if (v.preload === 'none') v.preload = 'auto'; const p = v.play(); if (p) p.catch(() => {}); }
  else v.pause();
}), { threshold: 0.25 });
$$('video[data-auto]').forEach(v => vio.observe(v));

initYT();
})();

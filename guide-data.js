      function esc(s) {
        return String(s)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#39;");
      }
      var INTRO_Q1 = [
        {
          id: "curriculum_pii",
          icon: "assets/icon_judge.png",
          btn: "정규 수업에서 학생 이름 · 학반 · 계정 등을 다뤄요",
          sub: "로그인, 출석·과제 제출, 성명·이메일 등 개인정보가 들어가는 경우"
        },
        {
          id: "curriculum_record",
          icon: "assets/icon_doc_flow.png",
          btn: "닉네임 · 번호로 쓰지만 학생 활동 기록이 저장돼요",
          sub: "실명 대신 별명·번호를 쓰되 학습 결과나 기록을 DB·시트에 남기는 경우"
        },
        {
          id: "curriculum_no_pii",
          icon: "assets/icon_webapp.png",
          btn: "정규 수업용이지만 학생 정보를 전혀 저장하지 않아요",
          sub: "교과 성취기준 학습 콘텐츠 여부로 심의 대상이 갈리는 경우"
        },
        {
          id: "teacher_only",
          icon: "assets/icon_principle.png",
          btn: "교사 혼자 업무용으로 쓰거나 동아리·참고용이에요",
          sub: "정규 교육과정 학생 사용 없이 교사 기기 안에서만 활용하는 경우"
        }
      ];

      var INTRO_Q2 = [
        {
          id: "external",
          icon: "assets/icon_cloud_out.png",
          btn: "외부 서버 · 클라우드 DB · 구글 시트 · AI API로 나가요",
          sub: "무료 호스팅(Vercel·Supabase)이나 ChatGPT·Gemini API 연동 포함"
        },
        {
          id: "local",
          icon: "assets/icon_doc_flow.png",
          btn: "학생 브라우저 · 교사 기기 안에서만 처리돼요",
          sub: "외부 서버·DB 전송 없이 기기 내(localStorage 등)에만 잠시 머무는 경우"
        },
        {
          id: "unknown",
          icon: "assets/icon_edzip.png",
          btn: "외부에 올리긴 했는데 DB · AI 연결 여부는 잘 몰라요",
          sub: "GitHub Pages·Vercel 등에 올렸으나 외부 호출 구조를 다시 봐야 하는 경우"
        }
      ];

      var INTRO_Q3 = [
        { id: "school", btn: "우리 반 · 우리 학교 안에서만 써요", sub: "학교 내부 도입·수업 활용 중심" },
        { id: "other_schools", btn: "다른 학교 선생님에게도 공유 · 배포할 계획이에요", sub: "에듀집 등록 여부 및 타교 학생 정보 수집 주체 확인 필요" }
      ];

      var INTRO_FOLLOWUPS = {
        discrepancy: {
          q: "교육부 기준과 우리 교육청 안내가 다르면 어떻게 해요?",
          a: "교육부 기준은 개인정보와 교과 성취기준 콘텐츠가 모두 없는 단순 도구만 제외하고, 서울시교육청은 로그인이나 활동 기록 저장(닉네임·번호 포함)이 있으면 심의 필수로 안내합니다. 기준이 엇갈리는 경계 앱은 심의 대상으로 보고 체크리스트(서식 2)와 처리방침을 갖춰 진행하세요."
        },
        free_saas: {
          q: "무료로 쓰는 DB · AI · 호스팅도 위탁인가요?",
          a: "위탁 여부는 맡긴 업무에 따라 달라집니다. 비용을 내지 않더라도 학생 정보나 수업 데이터를 외부 서비스(Supabase, Firebase, Vercel, 구글 시트, 외부 AI API 등)에 저장·처리하면 개인정보 처리 위탁(법 제26조) 및 국외 이전(제28조의8) 검토 대상이 됩니다. 무료 앱이라도 처리방침에 빠짐없이 적어야 합니다."
        },
        edzip_need: {
          q: "에듀집에 꼭 등록해야 학운위 심의를 받을 수 있나요?",
          a: "아닙니다. 에듀집 등록은 법적 의무가 아니라 선택 사항입니다. 미등록 상태여도 ‘학교용 체크리스트(서식 2)’와 서술답변·처리방침을 갖춰 학교운영위원회 심의를 진행할 수 있습니다. 다만 다른 학교와 나누거나 검증 부담을 덜려면 교사 개인 제출 경로로 등록해 두는 편이 좋습니다."
        }
      };

      var INTRO_GUIDE_SECTIONS = [
        {
          id: "ig_judge",
          icon: "assets/icon_judge.png",
          nav: "내 앱이 심의 대상인지 가르기",
          navSub: "두 가지 질문 · 확인 수준 4단계",
          kicker: "도입 1단계 · 사전 판단",
          title: "두 질문으로 학운위 심의와 검토 범위를 먼저 가릅니다",
          lead: "무료로 직접 만든 앱도 정규 수업에서 학생 개인정보를 처리하거나 교과 성취기준에 맞춘 학습 콘텐츠를 제공한다면 학교운영위원회 심의 대상인지 확인하세요.",
          render: function () {
            return [
              '<div class="guide-block"><h2>먼저 던질 두 가지 질문</h2><div class="role-2col">',
              '<div class="role-card"><h3>질문 1 · 정규 수업 · 학생 정보 여부</h3><p>정규 교육과정에서 학생 개인정보(실명·학반·계정·기록)를 처리하거나 교과 성취기준 학습 콘텐츠를 활용하면 <strong>학운위 심의 확인</strong>으로 들어갑니다.</p></div>',
              '<div class="role-card"><h3>질문 2 · 학교 밖 전송 여부</h3><p>데이터가 외부 서버·DB·AI API로 나가면 <strong>위탁(제26조) · 국외이전(제28조의8) · 보안성 검토</strong> 대상인지 함께 봅니다.</p></div>',
              '</div></div>',
              '<div class="guide-block"><h2>가이드북 3부 ‘확인 수준’ 4단계</h2>',
              '<table class="clean-table"><thead><tr><th>확인 수준</th><th>해당하는 앱 모습</th><th>지금 준비할 일</th></tr></thead><tbody>',
              '<tr><td><strong>기본 점검</strong></td><td>교사 기기·학생 브라우저 안에서만 작동, 개인정보 저장 없음</td><td>입력·저장 없음 확인, 교과 콘텐츠면 학운위 여부만 학교 확인</td></tr>',
              '<tr><td><strong>추가 확인</strong></td><td>닉네임·번호로 쓰나 학습 기록 저장, 단순 결과물 도구</td><td>서울 등은 기록 저장도 심의 필수로 안내 → <strong>‘심의 대상일 수 있다 [확인 필요]’</strong></td></tr>',
              '<tr><td><strong>학교 절차 확인</strong></td><td>정규 수업 + 학생 개인정보 처리, 학교 내부용(에듀집 등록 가능)</td><td>처리방침 공개 · 체크리스트 9항목 · 만 14세 미만 동의 · 학운위 심의</td></tr>',
              '<tr><td><strong>별도 승인</strong></td><td>외부 AI·클라우드 DB·국외 서버로 학생 정보 전송 또는 타교 공유</td><td>위탁 공개·국외 이전 근거 확인 + 보안성 검토(교육청별 특례 여부 확인 필요)</td></tr>',
              '</tbody></table></div>',
              '<div class="guide-block"><h2>함께 챙길 원칙</h2><ul class="check-list-plain">' +
                '<li>개발 교사 본인은 학운위 위원이더라도 자기 앱 심의·의결에서 제척됩니다.</li>' +
                '<li>학급 단위 교사 개발 앱은 공공기관 대규모 파일 기준(5만 명 등)인 개인정보 영향평가 대상에는 통상 해당하지 않습니다.</li>' +
              '</ul></div>'
            ].join("");
          }
        },
        {
          id: "ig_cloud",
          icon: "assets/icon_cloud_out.png",
          nav: "학교 밖(DB·AI·호스팅)으로 나갈 때",
          navSub: "위탁 · 국외이전 · 보안성 검토",
          kicker: "도입 2단계 · 데이터 흐름",
          title: "무료 호스팅 · DB · AI API도 외부로 나가면 확인 대상입니다",
          lead: "결제 없이 무료 요금제로 연결한 외부 서비스라도 학생 데이터가 학교 밖 서버를 거치면 처리 위탁·국외 이전·보안성 검토를 점검해야 합니다.",
          subtabs: [
            { id: "c_db", label: "무료 호스팅 · DB", tip: "Supabase, Firebase, Google Sheets, Vercel 등은 무료라도 어떤 정보를 맡기는지 확인하고, 위탁에 해당하면 처리방침에 수탁자와 업무 내용을 공개하세요." },
            { id: "c_ai", label: "생성형 AI API", tip: "OpenAI·Anthropic·Google 등 해외 AI 서버로 개인정보가 전송되면 국외 이전 근거와 고지 요건을 확인하세요(제28조의8). 학생 실명은 보내지 말고 학습 비식별 설정과 API 키 서버 보관을 확인하세요." },
            { id: "c_auth", label: "로그인 · 14세 미만", tip: "만 14세 미만의 개인정보를 동의에 근거해 처리한다면 체크리스트 4-1(만 14세 미만 법정대리인 동의)을 실제로 구현해야 합니다." },
            { id: "c_sec", label: "보안인증 · 보안성 검토", tip: "공공·학교에서 외부 민간 클라우드를 도입할 때는 보안인증(CSAP, 클라우드컴퓨팅법 제23조의2)과 교육청 정보보안 기본지침에 따른 보안성 검토 절차를 확인합니다." }
          ],
          steps: [
            "앱에서 실제로 밖으로 나가는 값(입력값, 로그인 정보, AI 프롬프트, 저장소)을 한 줄 표로 적습니다.",
            "사용하는 호스팅·DB·AI 서비스가 국내인지 국외인지 확인해 위탁·국외이전 항목을 채웁니다.",
            "비밀 API 키가 브라우저 코드에 노출되지 않았는지, 타인 데이터 조회 차단(RLS 등)이 걸렸는지 점검합니다."
          ],
          bans: [
            "무료 서비스니까 위탁·국외이전에 적지 않아도 된다고 생각하기",
            "프롬프트에 학생 실명·학반을 그대로 넣어 해외 AI API로 보내기",
            "보안성 검토 생략 가능 여부를 학교·교육청 확인 없이 스스로 단정하기"
          ],
          record: "외부 전송 데이터 항목, 이용 서비스명(DB·AI·호스팅), 서버 위치(국내/국외), API 키 분리 여부",
          report: "학교 정보보안담당관 · 개인정보 보호 담당자에게 데이터 흐름 요약표 전달"
        },
        {
          id: "ig_doc",
          icon: "assets/icon_doc_flow.png",
          nav: "처리방침 쓰고 체크리스트 채우기",
          navSub: "고정 주소 공개 · 9항목 증빙 연결",
          kicker: "도입 3단계 · 서류 작성 순서",
          title: "개인정보 처리방침을 먼저 쓰면 체크리스트가 한 번에 풀립니다",
          lead: "앱에서 실제로 수집하는 항목과 저장 기간부터 적으세요. 가이드북의 처리방침 예시 11개 조항을 참고해 공개한 뒤, 체크리스트에 해당 조 번호를 적으면 됩니다.",
          subtabs: [
            { id: "d_order", label: "작성 순서", tip: "① 데이터 흐름 정리 → ② 처리방침 작성 및 고정 URL(/privacy) 공개 → ③ 필수기준 체크리스트(5영역 9항목) 증빙란에 ‘개인정보 처리방침 제○조’ 기입 순서가 가장 빠릅니다." },
            { id: "d_blank", label: "없는 항목 작성법", tip: "제3자 제공이나 위탁이 없더라도 칸을 비워 두지 말고 처리방침 본문에 ‘제3자에게 제공하지 않습니다’처럼 사실 그대로 명시해야 합니다." },
            { id: "d_9items", label: "필수 9항목 연결", tip: "최소처리(1-1~1-3), 안전조치(2-1), 열람·삭제 권리(3-1), 만 14세 미만(4-1), 보호책임자·제3자·위탁(5-1~5-3)이 처리방침 각 조와 1:1로 맞물립니다." }
          ],
          steps: [
            "앱 하단이나 메뉴 어디서든 열 수 있는 고정 주소(예: /privacy)에 개인정보 처리방침을 상시 공개합니다.",
            "제3자 제공·위탁·14세 미만 중 해당 없는 항목도 ‘해당 없음(제공하지 않음)’과 사유를 조항에 적습니다.",
            "학교 제출용 체크리스트의 증빙 자료 칸마다 ‘개인정보 처리방침 제○조’와 화면 URL을 연결합니다."
          ],
          bans: [
            "처리방침 링크 없이 가정통신문 한 장으로 심의 올리기",
            "제3자 제공이 없다고 아예 조항 자체를 빼거나 빈칸으로 두기",
            "체크리스트와 실제 앱 화면·처리방침 내용이 서로 다르게 적기"
          ],
          record: "처리방침 고정 URL, 최종 시행일, 필수기준 5영역 9항목별 조항 매칭표",
          report: "아래 ‘필수기준 9항목과 처리방침’ 표에서 항목별 증빙 확인"
        },
        {
          id: "ig_council",
          icon: "assets/icon_webapp.png",
          nav: "학부모 동의서와 학운위 심의 4단계",
          navSub: "서식 1·2·3·4·6 · 7일 전 공고 · 별도 동의",
          kicker: "도입 4단계 · 동의 · 학교 심의",
          title: "제출한 뒤 학교 안에서는 이 4단계로 심의하고 동의받습니다",
          lead: "에듀집 미등록 앱도 학교용 체크리스트(서식 2)와 처리방침으로 심의할 수 있습니다. 학운위 심의를 마쳤더라도 개인정보 사전 동의는 별도로 확인합니다.",
          render: function () {
            return [
              '<div class="guide-block"><h2>학교 안에서 진행되는 학운위 심의 4단계</h2>',
              '<table class="clean-table"><thead><tr><th>단계 (서식)</th><th>교육부 심의 가이드(안)</th><th>서울시교육청 심의 간소화 절차</th></tr></thead><tbody>',
              '<tr><td><strong>1. 의견 수렴</strong><br/>(서식 1)</td><td>학습지원 SW 활용 수요 파악 및 심의 대상 확인</td><td>교육청이 재구성한 학교용 체크리스트 양식을 공유해 수요 파악</td></tr>',
              '<tr><td><strong>2. 기준 확인 · 내부 결재</strong><br/>(서식 2 · 3)</td><td>필수기준 5영역 9항목 미충족 여부 확인 (실제 기능 없어 ‘해당 없음’ 표시는 충족 인정)</td><td>학교용 체크리스트를 바탕으로 심의(안)을 작성하고 대상 목록을 본문에 직접 적어 내부 결재 붙임 제출</td></tr>',
              '<tr><td><strong>3. 안건 상정 · 심의</strong><br/>(서식 4)</td><td><strong>회의 개최 7일 전</strong>까지 위원에게 안건 자료 송부 + 학교 홈페이지 등으로 회의 개최·안건 공고 후 심의</td><td>교육부 가이드(안)과 동일 (<strong>개발 교사 본인은 심의·의결 제척</strong>)</td></tr>',
              '<tr><td><strong>4. 확정</strong><br/>(서식 6)</td><td>심의 결과를 학교장에게 공식 문서로 이송하고 교육 자료 선정을 확정</td><td>교육부 가이드(안)과 동일 (선정 확정 후 수업 투입)</td></tr>',
              '</tbody></table></div>',
              '<div class="guide-block"><h2>심의와 별개로 챙길 동의서 · 제척 원칙</h2><ol class="num-list">',
              '<li><span class="num-dot">1</span><span><strong>학운위 심의와 개인정보 동의는 별도입니다:</strong> 심의를 마쳤더라도 학생 개인정보(수집·이용, 제3자 제공, 국외 이전)의 처리 근거를 확인하고 동의가 필요한 항목은 구분해 동의를 받습니다.</span></li>',
              '<li><span class="num-dot">2</span><span><strong>만 14세 미만 법정대리인 동의:</strong> 개인정보 처리에 동의가 필요하면 가정통신문 등으로 법정대리인 동의를 실제로 구현·보관합니다.</span></li>',
              '<li><span class="num-dot">3</span><span><strong>개발 교사 제척:</strong> 교사 본인이 만든 앱을 학운위에 올릴 때, 개발 교사가 학운위 위원이더라도 해당 안건 심의·의결에는 참여할 수 없습니다.</span></li>',
              '</ol></div>',
              '<div class="guide-block"><h2>놓치기 쉬운 실수</h2><ul class="ban-list">',
              '<li>수집·이용, 제3자 제공, 국외 이전을 한 문장에 섞어 포괄 동의받기</li>',
              '<li>회의 개최 7일 전 안건 송부·공고 없이 급히 학운위에 올리기</li>',
              '<li>개발 교사가 학운위 회의에서 자기 앱 찬반 표결에 참여하기</li>',
              '</ul></div>'
            ].join("");
          }
        },
        {
          id: "ig_edzip",
          icon: "assets/icon_edzip.png",
          nav: "에듀집 등록과 타교 공유하기",
          navSub: "선택 등록 · 교사 개인 제출 경로",
          kicker: "도입 5단계 · 등록 · 확산",
          title: "에듀집 등록은 선택이지만, 타교와 나눌 때는 큰 힘이 됩니다",
          lead: "사업자가 없는 개인 교사도 에듀집 안내 자료의 교사 개인 제출 경로를 통해 등록할 수 있습니다.",
          steps: [
            "우리 학교 심의가 목적이면 에듀집 미등록 상태에서도 체크리스트(서식 2)로 진행할 수 있음을 먼저 이해합니다.",
            "타교 공유·확산을 원하면 기업 회원가입이 아니라 교사 개인 제출 양식(구글폼: https://forms.gle/aCa4mjvgtmovEf1eA)으로 체크리스트(권장 파일명: 체크리스트(제품명_만든이)_작성일자.pdf)와 처리방침을 제출합니다.",
            "등록 화면에는 ‘기타(교사 등 개인)’으로 표시되며, 타교 학생 정보를 직접 모으면 교사 본인이 개인정보처리자 책임을 질 수 있음을 살핍니다."
          ],
          bans: [
            "에듀집 등록이 안 됐다고 무조건 학교 도입 자체가 불가능하다고 포기하기",
            "사업자 등록이 없는데 기업 회원가입 화면에서 막혀 중단하기",
            "타교 학생 계정을 교사 개인 DB에 모으면서 학교 보호범위 안이라고 여기기"
          ],
          record: "에듀집 등록 신청 여부, 문의처(KERIS 교수학습지원부 · 운영센터 · 교육청)",
          report: "등록 절차 문의: KERIS 교수학습지원부(053-714-0357, 053-714-0308) · 교사 개인 제출 구글폼: https://forms.gle/aCa4mjvgtmovEf1eA"
        },
        {
          id: "ig_close",
          icon: "assets/icon_principle.png",
          nav: "수업이 끝난 뒤 닫고 지우기",
          navSub: "인계 · 파기 · 서버 종료 확인",
          kicker: "도입 6단계 · 운영 종료",
          title: "학기 · 학년도가 끝나면 앱과 데이터 종료 절차까지 챙깁니다",
          lead: "수업이 끝나도 테스트 페이지와 DB는 계속 열려 있을 수 있어요. 배포 주소와 저장소를 각각 확인하세요.",
          steps: [
            "생기부·평가 근거 등 법령상 보존 기록만 학교 기록으로 분리하고, 나머지 학생 데이터는 파기 대상으로 정리합니다.",
            "보유 기간이 끝난 학생 기록·첨부 파일·백업을 DB와 스토리지에서 완전히 파기합니다.",
            "웹앱 배포와 AI API 키·DB 접속 권한을 닫거나 비활성화해 방치 URL을 남기지 않습니다."
          ],
          bans: [
            "방학·새 학기 이후 옛 수업 웹앱 주소와 시트를 그대로 열어 두기",
            "유출 사고가 의심될 때 접속 기록·공개 설정 증적을 확보하지 않고 서버·DB부터 급히 삭제하기 (사고 대응 모드 참고)"
          ],
          record: "종료 일자, 학교 인계 항목 또는 파기 확인 내역, 배포·API 키 비활성화 확인",
          report: "사고가 아닌 정상 종료일 때만 파기하며, 이상 징후가 보이면 즉시 ‘사고 대응’ 모드로 전환"
        }
      ];

      var introState = {
        step: 1,         // 1: q1, 2: q2, 3: q3, 4: result
        q1: null,
        q2: null,
        q3: null,
        followupShown: [],
        guideId: "ig_judge",
        guideSub: {}
      };

      function q1Label() {
        var f = INTRO_Q1.find(function (x) { return x.id === introState.q1; });
        return f ? f.btn : "";
      }
      function q2Label() {
        var f = INTRO_Q2.find(function (x) { return x.id === introState.q2; });
        return f ? f.btn : "";
      }
      function q3Label() {
        var f = INTRO_Q3.find(function (x) { return x.id === introState.q3; });
        return f ? f.btn : "";
      }

      function computeIntroDiagnosis() {
        var q1 = introState.q1;
        var q2 = introState.q2;
        var q3 = introState.q3;

        var level = "기본 점검";
        var pillClass = "green";
        var councilMsg = "정규 교육과정에서 학생 개인정보를 다루지 않고 교사 전용으로 쓰면 학운위 심의 대상이 아닐 가능성이 높습니다.";
        var flowMsg = "학생·교사 기기 안에서만 처리되면 위탁·국외이전 부담이 적습니다.";
        var steps = [];

        if (q1 === "teacher_only" && q2 !== "local") {
          level = "업무 자료의 외부 전송 확인";
          councilMsg = "교사 업무용으로 쓴다면 학생의 정규 수업용으로도 쓰는지부터 구분하세요.";
          flowMsg = "교사 업무자료가 외부 서버·AI로 나간다면 비공개 공문·학생 명단이 포함되지 않도록 분리하고, 학교 정보시스템 연동 시 정보보안 기본지침에 따른 보안성 검토를 거칩니다.";
          steps = ["서버 위치(국내/국외)와 외부 API 연결을 확인합니다.", "학생·교직원 개인정보가 포함되면 처리 위탁(제26조)과 국외 이전 별도 동의(제28조의8)를 적용합니다."];
        } else if (q1 === "teacher_only" && q2 === "local") {
          level = "기본 점검 (교사 기기 내 활용)";
          pillClass = "green";
          councilMsg = "교사 혼자 업무·참고용으로 쓰고 학생 정보를 수집하지 않으면 학운위 심의 및 처리방침 부담이 크지 않습니다(수업 연계 시에만 재확인).";
          flowMsg = "외부 서버·DB 전송이 없으므로 교사 기기 잠금과 파일 보관만 챙기면 됩니다.";
          steps = [
            "학생 실명·학번·작품 등 개인정보가 실제로 저장되지 않는지 입력 화면을 한 번 더 확인합니다.",
            "향후 학생이 직접 접속하게 바꾸면 즉시 ‘정규 수업 · 개인정보’ 기준으로 다시 진단하세요.",
            "사용을 마친 뒤에는 테스트 파일이나 임시 데이터를 기기에서 정리합니다."
          ];
        } else if (q1 === "curriculum_no_pii" && q2 === "local") {
          level = "추가 확인 (교과 성취기준 콘텐츠 여부에 따라 갈림)";
          pillClass = "amber";
          councilMsg = "개인정보가 전혀 없어도 교과 성취기준 학습 콘텐츠면 학운위 심의 대상이고, 타이머·판서·뽑기 같은 단순 도구면 심의 제외입니다.";
          flowMsg = "외부 서버·AI 연동이 없으면 위탁·국외이전·보안성 검토 부담은 낮습니다.";
          steps = [
            "브라우저 밖으로 나가는 API·저장소가 전혀 없는지 확인하고 ‘데이터 흐름 1줄 요약’을 적습니다.",
            "교과 성취기준 학습 콘텐츠에 해당하면 서식 2(체크리스트)·이용약관을 준비해 학운위 심의를 진행하고, 단순 도구면 바로 수업에 활용합니다.",
            "학기 종료 후 방치된 배포 링크가 남지 않게 관리합니다."
          ];
        } else if (q1 === "curriculum_record" || (q1 === "curriculum_no_pii" && q2 !== "local")) {
          level = "학운위 심의 대상 (서울 기준: 기록 저장·로그인 필수)";
          pillClass = "amber";
          councilMsg = "서울시교육청 기준상 닉네임·번호라도 학생 로그인이나 활동 기록이 저장되면 학운위 심의 필수이며, 사용 전 개인정보 동의(만 14세 미만은 법정대리인)를 함께 받습니다.";
          flowMsg = q2 === "external"
            ? "외부 DB·호스팅·AI API를 쓰면 무료 서비스라도 위탁(제26조)·국외이전(제28조의8)을 적용합니다."
            : (q2 === "unknown" ? "외부 호스팅 코드에 DB·AI 호출이 숨어 있는지 먼저 점검하세요." : "외부 전송은 없으나 브라우저·기기 저장 범위를 정리해 두세요.");
          steps = [
            "데이터 흐름(수집 항목, 닉네임·번호 여부, 저장 위치, 외부 서비스)을 1줄로 정리합니다.",
            "개인정보 처리방침을 작성해 고정 주소(/privacy)에 공개합니다(없는 항목도 ‘제공하지 않음’ 명시).",
            "필수기준 5영역 9항목 체크리스트(서식 2) 증빙란에 ‘개인정보 처리방침 제○조’를 적습니다.",
            "서식 1·2·3 내부 결재 후 회의 7일 전까지 안건 공고·송부해 학운위 심의를 진행합니다."
          ];
        } else {
          level = q2 === "external" ? "학교 절차 확인 · 별도 승인(외부 전송)" : "학교 절차 확인 (학운위 · 처리방침 · 동의)";
          pillClass = "blue";
          councilMsg = "정규 수업에서 학생 개인정보나 계정을 다루므로 학운위 심의, 개인정보 처리방침 공개, 동의가 필요한 경우 만 14세 미만 법정대리인 동의 절차를 확인하세요.";
          flowMsg = q2 === "external"
            ? "외부 서버·클라우드 DB·AI API 연동이 있으므로 무료라도 위탁 공개·국외 이전 근거 확인와 보안성 검토(교육청 특례 여부 포함)를 챙기세요."
            : (q2 === "unknown" ? "외부 호출 여부를 개발자 도구 네트워크 탭이나 코드에서 먼저 확인해 위탁 대상을 확정하세요." : "외부 서버로 나가지 않는다면 처리방침과 학교 내부 심의·동의 절차를 중심으로 갖춥니다.");
          steps = [
            "데이터 흐름 정리: 입력 항목, 저장 위치, 외부 서버·AI·로그인 서비스명을 한 표로 정리합니다.",
            "개인정보 처리방침 작성 및 고정 URL(/privacy) 상시 공개(제3자 제공 없어도 ‘제공하지 않음’ 명시).",
            "체크리스트(5영역 9항목) 증빙란을 ‘개인정보 처리방침 제○조’로 채웁니다.",
            "수집·위탁·국외 이전 요건을 구분하고, 동의가 필요한 만 14세 미만 학생은 법정대리인 동의를 준비합니다.",
            "학교 학운위·정보 담당자에게 전달합니다(개발 교사는 학운위 심의 참여 제외)."
          ];
        }

        if (q3 === "other_schools") {
          steps.push("다른 학교와 공유하려면 에듀집 교사 개인 제출 양식(https://forms.gle/aCa4mjvgtmovEf1eA) 등록을 검토하고, 타교 학생 정보를 직접 모으지 않게 설계하세요.");
        }

        return {
          level: level,
          pillClass: pillClass,
          councilMsg: councilMsg,
          flowMsg: flowMsg,
          steps: steps
        };
      }

      function renderIntroChat() {
        var html = [];

        // Q1
        html.push(botMsg(
          '<div class="bubble-bot"><span class="lead">앱에서 학생 정보나 학습 기록을 어떻게 다루나요?</span>' +
          '</div>'
        ));

        if (introState.step === 1) {
          var b1 = INTRO_Q1.map(function (o) {
            return '<button type="button" class="quick-btn" data-iq1="' + o.id + '">' +
              '<span class="quick-left">' +
              '<img class="spot-icon" src="' + o.icon + '" alt="" aria-hidden="true" />' +
              '<span>' + esc(o.btn) + '<span class="quick-sub">' + esc(o.sub) + "</span></span>" +
              '</span><span class="quick-arrow">→</span></button>';
          }).join("");
          html.push('<div class="reply-zone"><div class="quick-list">' + b1 + "</div></div>");
        } else {
          html.push(userMsg(q1Label(), 1, "data-iedit"));
        }

        // Q2
        if (introState.step >= 2) {
          html.push(botMsg(
            '<div class="bubble-bot"><span class="lead">입력한 정보는 어디로 저장되거나 전송되나요?</span>' +
            '무료 호스팅·DB·AI API 연동도 학교 밖 전송에 포함됩니다.</div>'
          ));
          if (introState.step === 2) {
            var b2 = INTRO_Q2.map(function (o) {
              return '<button type="button" class="quick-btn" data-iq2="' + o.id + '">' +
                '<span class="quick-left">' +
                '<img class="spot-icon" src="' + o.icon + '" alt="" aria-hidden="true" />' +
                '<span>' + esc(o.btn) + '<span class="quick-sub">' + esc(o.sub) + "</span></span>" +
                '</span><span class="quick-arrow">→</span></button>';
            }).join("");
            html.push('<div class="reply-zone"><div class="quick-list">' + b2 + "</div></div>");
          } else {
            html.push(userMsg(q2Label(), 2, "data-iedit"));
          }
        }

        // Q3
        if (introState.step >= 3) {
          html.push(botMsg(
            '<div class="bubble-bot"><span class="lead">우리 학교 밖 다른 선생님과도 공유할 계획인가요?</span>' +
            '에듀집 등록과 타교 배포 시 주의사항을 함께 챙겨 드립니다.</div>'
          ));
          if (introState.step === 3) {
            var b3 = INTRO_Q3.map(function (o) {
              return '<button type="button" class="quick-btn" data-iq3="' + o.id + '">' +
                '<span>' + esc(o.btn) + '<span class="quick-sub">' + esc(o.sub) + "</span></span>" +
                '<span class="quick-arrow">→</span></button>';
            }).join("");
            html.push('<div class="reply-zone"><div class="quick-list">' + b3 + "</div></div>");
          } else {
            html.push(userMsg(q3Label(), 3, "data-iedit"));
          }
        }

        // Result
        if (introState.step === 4) {
          html.push('<div class="bot-answer">' + introAnswer(introState.q1, introState.q2, introState.q3) + followBlock(INTRO_FOLLOW_KEYS, introState.followupShown, "data-iask") + "</div>");
        }

        document.getElementById("intro-chat-log").innerHTML = html.join("");
        tidyChat();
      }

      (document.getElementById("intro-chat-log") || document.createElement("div")).addEventListener("click", function (e) {
        var t = e.target;

        var q1Btn = t.closest("[data-iq1]");
        if (q1Btn) {
          introState.q1 = q1Btn.getAttribute("data-iq1");
          introState.step = 2;
          renderIntroChat();
          return;
        }

        var q2Btn = t.closest("[data-iq2]");
        if (q2Btn) {
          introState.q2 = q2Btn.getAttribute("data-iq2");
          introState.step = 3;
          renderIntroChat();
          return;
        }

        var q3Btn = t.closest("[data-iq3]");
        if (q3Btn) {
          introState.q3 = q3Btn.getAttribute("data-iq3");
          introState.step = 4;
          renderIntroChat();
          return;
        }

        var editBtn = t.closest("[data-iedit]");
        if (editBtn) {
          var to = Number(editBtn.getAttribute("data-iedit"));
          introState.step = to;
          introState.followupShown = [];
          if (to === 1) { introState.q2 = null; introState.q3 = null; }
          if (to === 2) { introState.q3 = null; }
          renderIntroChat();
          return;
        }

        var askBtn = t.closest("[data-iask]");
        if (askBtn) {
          var fk = askBtn.getAttribute("data-iask");
          if (introState.followupShown.indexOf(fk) === -1) introState.followupShown.push(fk);
          renderIntroChat();
          return;
        }

        if (t.closest("#btn-open-intro-evidence")) {
          openDrawer("intro");
        }
      });

      function resetIntro() {
        introState.step = 1;
        introState.q1 = null;
        introState.q2 = null;
        introState.q3 = null;
        introState.followupShown = [];
        renderIntroChat();
      }
      var TYPES = [
        { id: "github", icon: "assets/icon_github.png", short: "GitHub 공개 저장소", btn: "GitHub 공개 저장소에 올렸어요", sub: "학생 자료나 비밀 파일이 공개 저장소·커밋에 남은 경우" },
        { id: "ai", icon: "assets/icon_ai.png", short: "생성형 AI 입력", btn: "생성형 AI에 자료를 넣었어요", sub: "ChatGPT·Claude·Gemini 또는 웹앱 AI API에 입력한 경우" },
        { id: "webapp", icon: "assets/icon_webapp.png", short: "개인정보 포함 웹앱 배포", btn: "개인정보가 든 웹앱을 배포했어요", sub: "Pages·Vercel·Apps Script 등에 자료가 포함된 채 열린 경우" },
        { id: "db", icon: "assets/icon_db.png", short: "DB · 구글 시트 권한 열림", btn: "DB나 구글 시트 권한이 열렸어요", sub: "Supabase·Firebase·구글 시트 등이 전체 공개된 경우" },
        { id: "key", icon: "assets/icon_key.png", short: "API 키 · DB 암호 노출", btn: "API 키 · DB 암호가 노출됐어요", sub: "AI 호출 키, 관리자 DB 키, 서비스 계정 키가 드러난 경우" }
      ];

      var INFOS = [
        { id: "pii", label: "학생·교직원 개인정보가 있거나 잘 모름" },
        { id: "work", label: "공개 전 학교 업무자료만 있음" },
        { id: "secret", label: "비밀 API 키 · DB 암호 포함" },
        { id: "both", label: "개인정보와 비밀 키가 함께 있음" }
      ];

      var SERVICES = {
        ai: [
          { id: "chatgpt", label: "ChatGPT" },
          { id: "claude", label: "Claude" },
          { id: "gemini", label: "Gemini" },
          { id: "ai_api", label: "자체 웹앱 AI API" }
        ],
        webapp: [
          { id: "pages", label: "GitHub Pages" },
          { id: "vercel", label: "Vercel" },
          { id: "gas", label: "Google Apps Script" },
          { id: "host_etc", label: "기타 호스팅" }
        ],
        db: [
          { id: "supabase", label: "Supabase" },
          { id: "firebase", label: "Firebase" },
          { id: "sheet", label: "구글 시트" },
          { id: "db_etc", label: "기타 DB" }
        ],
        key: [
          { id: "key_ai", label: "AI API 키" },
          { id: "key_db", label: "Supabase · DB 접속정보" },
          { id: "key_gcp", label: "Firebase · Google Cloud 키" },
          { id: "key_etc", label: "기타 비밀 키" }
        ]
      };

      var TYPE_ACTIONS = {
        github: {
          steps: [
            "추가 푸시와 자동배포(Actions 등)를 멈추고 저장소 주소·커밋 ID·시각을 적습니다.",
            "원본 저장소를 즉시 비공개(Private)로 바꾸고 포크·PR 목록을 확인합니다.",
            "학교와 보존 범위를 정한 뒤 과거 커밋 이력과 포크 사본을 정리합니다."
          ],
          bans: [
            "최신 커밋에서만 파일 지우기 / 뒤늦게 .gitignore 추가하기",
            "원본을 비공개로 바꾸면 공개 포크도 닫혔다고 착각하기",
            "증적(접속·포크 기록) 확보 전에 이력을 덮어쓰거나 저장소 삭제하기"
          ],
          links: [
            { label: "GitHub 비공개 전환", url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility" },
            { label: "민감 이력 제거", url: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository" }
          ]
        },
        ai: {
          steps: [
            "대화·파일 전송과 웹앱의 예약 AI 호출을 중단하고 서비스명·계정·대화 ID를 적습니다.",
            "공유 링크를 먼저 해제하고, 학교와 보존 범위를 정한 뒤 대화·첨부를 삭제합니다.",
            "자체 웹앱이면 앱 서버 로그와 공급사 요청 로그(요청 ID)를 따로 확인합니다."
          ],
          bans: [
            "학습 옵션 끄기·보관(Archive)으로 기존 입력이 지워졌다고 여기기",
            "화면 대화만 지우고 공유 사본·첨부·앱 로그 놓치기",
            "노출 여부를 물으려고 다른 AI에 원문·화면 캡처 다시 넣기"
          ],
          links: [
            { label: "ChatGPT 공유 링크", url: "https://help.openai.com/en/articles/7925741-chatgpt-shared-links-faq" },
            { label: "Claude 대화 삭제", url: "https://support.claude.com/en/articles/8230524-delete-or-rename-a-conversation" },
            { label: "Gemini 개인정보 안내", url: "https://support.google.com/gemini/answer/13594961" }
          ]
        },
        webapp: {
          steps: [
            "새 입력과 자동배포를 멈추고 운영·미리보기·이전 배포 URL과 배포 ID를 적습니다.",
            "호스팅 콘솔에서 실제 배포를 내리고(Pages·Vercel·Apps Script) 검색 결과 노출 시 검색엔진 삭제를 요청합니다.",
            "코드·서버 설정 오류를 고친 뒤 비로그인 상태로 옛 URL까지 닫혔는지 확인하고 가상 자료로 시험합니다."
          ],
          bans: [
            "화면에서만 가리고 API 응답이나 정적 JSON 파일 남기기",
            "새 버전만 올리고 이전 고유 배포 URL 열어 두기",
            "사용자 도메인만 끊고 기본 플랫폼 주소(*.vercel.app 등) 방치하기"
          ],
          links: [
            { label: "Pages 게시 중지", url: "https://docs.github.com/en/pages/getting-started-with-github-pages/unpublishing-a-github-pages-site" },
            { label: "Vercel 배포 보호", url: "https://vercel.com/docs/deployment-protection" },
            { label: "Apps Script 배포 관리", url: "https://developers.google.com/apps-script/concepts/deployments" }
          ]
        },
        db: {
          steps: [
            "새 입력·자동 저장을 멈추고 변경 전 설정과 공개 기간, 로그 위치를 적습니다.",
            "DB 보안 규칙(RLS·Firebase 규칙)과 구글 시트 일반 액세스·웹 게시를 즉시 제한합니다.",
            "가상 학생 계정 2개와 교사 계정으로 서로의 데이터 차단을 확인한 뒤 재개합니다."
          ],
          bans: [
            "웹앱 주소만 내리고 DB·구글 시트 직접 접근 경로 열어 두기",
            "상위 폴더 상속 권한이나 별도 '웹에 게시' 링크 놓치기",
            "조회 로그가 없다고 외부 접근이 없었다고 단정하기"
          ],
          links: [
            { label: "Supabase RLS", url: "https://supabase.com/docs/guides/database/postgres/row-level-security" },
            { label: "Firebase 규칙", url: "https://firebase.google.com/docs/rules" },
            { label: "구글 시트 접근·웹 게시", url: "https://support.google.com/drive/answer/7166529" }
          ]
        },
        key: {
          steps: [
            "키가 연결된 기능을 멈추고 키 식별자(원문 제외)·권한·노출 시각을 적습니다.",
            "발급 서비스 콘솔에서 노출 키를 즉시 폐기하고 서버 전용 비밀 저장소로 교체합니다.",
            "사용량·청구 내역을 확인해 이상 사용이 있으면 공급사와 학교에 알립니다."
          ],
          bans: [
            "코드·커밋에서만 지우고 발급처 콘솔의 키 살려 두기",
            "새 키를 브라우저 번들에 들어가는 환경변수에 넣기",
            "이전 배포·배치 작업이 구 키를 계속 쓰는지 놓치기"
          ],
          links: [
            { label: "OpenAI 키 안전", url: "https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety" },
            { label: "Supabase 키 교체", url: "https://supabase.com/docs/guides/getting-started/api-keys" },
            { label: "GCP 자격증명 대응", url: "https://docs.cloud.google.com/docs/security/compromised-credentials" }
          ]
        }
      };

      var SERVICE_TIP = {
        chatgpt: "ChatGPT: 공유 링크 해제 후 프로젝트·업로드 파일 사본까지 확인하세요.",
        claude: "Claude: 공유된 프로젝트·아티팩트 접근을 먼저 막고 대화를 정리하세요.",
        gemini: "Gemini: 공유 링크와 Gemini 활동 보관 여부를 확인하세요.",
        ai_api: "자체 AI API: 앱 로그와 공급사 요청 ID를 확인하세요(요금제별 보관 정책 확인 필요).",
        pages: "GitHub Pages: Settings → Pages 게시 중지와 저장소 비공개 전환을 함께 하세요.",
        vercel: "Vercel: Deployment Protection 적용 또는 식별자 보존 후 배포를 중지하세요.",
        gas: "Apps Script: 활성 배포 버전을 모두 보관 처리하고 트리거·시트 공유를 멈추세요.",
        host_etc: "기타 호스팅: 미리보기 주소, 정적 파일, 자동 재배포 웹훅을 모두 끄세요.",
        supabase: "Supabase: Data API 제한과 RLS, Storage 권한을 점검하고 service_role 키를 교체하세요.",
        firebase: "Firebase: Firestore·RTDB·Storage 보안 규칙을 최소 권한으로 재배포하세요.",
        sheet: "구글 시트: 일반 액세스, 상위 폴더 상속, 웹에 게시, 연결된 스크립트를 함께 닫으세요.",
        db_etc: "기타 DB: 공개 포트·익명 접근·백업 파일 접근 권한을 제한하세요.",
        key_ai: "AI API 키: 발급처에서 즉시 폐기하고 이상 요금을 확인하세요(서비스별 메뉴 확인 필요).",
        key_db: "DB 접속정보: service_role 키와 DB 사용자 암호를 교체하고 기존 세션 종료를 확인하세요.",
        key_gcp: "Firebase·GCP 키: IAM에서 서비스 계정 키를 비활성화·삭제하고 단기 토큰도 확인하세요.",
        key_etc: "기타 비밀 키: 발급처에서 폐기·재발급하고 연결된 웹훅·저장소를 점검하세요."
      };

      var FOLLOWUPS = {
        colleague: {
          q: "교내 교직원에게만 잘못 보냈다면요?",
          a: "발송 취소가 가능하면 취소하고, 수신자에게 메일과 첨부파일 삭제를 요청해 회신 기록을 남기세요. 대용량 첨부가 별도 서버에 남아 있으면 서버 운영자에게도 파일 삭제를 요청해야 합니다. 학교가 삭제를 지시하고 이행을 확인할 수 있는 경우는 학교 관리·통제 범위 안으로 볼 수 있으나, 삭제를 거부하거나 다시 전달했으면 학교가 열람·전달 여부와 유출 절차를 판단합니다."
        },
        encrypted: {
          q: "암호화했거나 조회 로그가 없다면요?",
          a: "암호화 여부, 키 보관 상태, 접근 로그 유무는 학교가 위험도를 판단할 때 쓰는 근거입니다. 학생 이름·점수 등이 담긴 파일·저장장치 분실도 유출로 다루므로 암호화나 로그 부재를 이유로 보고를 생략하지 말고, 분실 시각·장소·마지막 확인 시각·항목·수색 경위까지 적어 즉시 보고하세요."
        },
        recovered: {
          q: "바로 회수·삭제했는데도 통지나 신고를 해야 하나요?",
          a: "유출 경로가 확인됐고 회수·삭제 등으로 권익 침해 가능성이 현저히 낮아졌다면 학교가 기관 신고 예외를 검토할 수 있습니다. 다만 유출 사실을 확인한 정보주체(학생·보호자)에 대한 통지 의무는 별도로 적용되므로, 회수·삭제 결과까지 적어 학교 담당자와 함께 판단하세요."
        }
      };

      var GUIDE_SECTIONS = [
        {
          id: "g_common",
          icon: "assets/icon_principle.png",
          nav: "먼저 알아둘 3원칙",
          navSub: "차단 · 기록 · 학교 우선 보고",
          kicker: "모든 사고의 출발점",
          title: "먼저 막고, 남기고, 학교에 알립니다",
          lead: "공개 링크를 막고 학교 개인정보 보호 담당자에게 즉시 보고하세요. 피해 범위가 확인될 때까지 기다릴 필요가 없습니다. 학생·보호자 개별 통지는 개인정보처리자인 학교 명의로 72시간 내 6대 항목을 담아 진행합니다.",
          render: function () {
            return [
              '<div class="guide-block"><h2>대응 3단계</h2><div class="flow-3col">',
              '<div class="flow-step"><p class="flow-step-num">01</p><h3>추가 노출 멈추기</h3><p>비공개 전환, 배포 중지, 시트 제한, 키 폐기부터 실행합니다. 저장소·DB 삭제는 금지합니다.</p></div>',
              '<div class="flow-step"><p class="flow-step-num">02</p><h3>시각과 설정 남기기</h3><p>발견 시각, 주소·커밋, 차단 시각만 적습니다. 키 원문·학생 원본은 옮기지 않습니다.</p></div>',
              '<div class="flow-step"><p class="flow-step-num">03</p><h3>학교 담당자 보고</h3><p>의심 단계부터 바로 알립니다. 유출 판단, 72시간 통지·신고는 학교가 진행합니다.</p></div>',
              "</div></div>",
              '<div class="guide-block"><h2>교사와 학교의 역할 구분</h2><div class="role-2col">',
              '<div class="role-card"><h3>교사 (개인정보취급자)</h3><p>추가 노출 차단 → 발견 시각·경로·당시 설정 기록 → 학교 담당자에게 즉시 보고 (타교 학생을 독립 모은 경우 처리자 여부 확인)</p></div>',
              '<div class="role-card"><h3>학교 (개인정보처리자)</h3><p>사실 조사 및 유출 판단 → 정보주체 지체 없는 통지(원칙 72시간) → 교육청·교육부(1명 이상)·보호위/KISA 신고</p></div>',
              "</div></div>",
              '<div class="guide-block"><h2>사고 성격에 따른 보고선</h2>',
              '<table class="clean-table"><thead><tr><th>분류</th><th>바로 볼 기준</th><th>1차 보고 대상</th></tr></thead><tbody>',
              "<tr><td><strong>개인정보 유출</strong></td><td>실명·학반·번호·작품·로그 등(불분명 포함)</td><td>개인정보 보호 담당자</td></tr>",
              "<tr><td><strong>비공개 업무자료</strong></td><td>공개 전 문서·회의록(개인정보 없을 때)</td><td>학교 관리자 · 소관 부서</td></tr>",
              "<tr><td><strong>인증정보 노출</strong></td><td>비밀 API 키·DB 암호·서비스 계정 키</td><td>정보보안담당관 · 시스템 관리자</td></tr>",
              "</tbody></table></div>"
            ].join("");
          }
        },
        {
          id: "g_school_flow",
          icon: "assets/icon_judge.png",
          nav: "보고 그다음: 학교 통지 · 공문 · 조치확인서",
          navSub: "72시간 통지 · EPKI · 1주일 · 침해사고",
          kicker: "보고 이후 학교 전체 절차",
          title: "담당자가 보고받은 뒤 학교가 밟는 전체 절차",
          lead: "학교는 통지와 신고를 동시에 준비합니다. 서울 학교는 보고·신고 후 각각 1주일 이내에 조치확인서도 제출합니다.",
          render: function () {
            return [
              '<div class="guide-block"><h2>0~72시간 · 학교가 동시에 챙기는 3갈래 절차</h2>',
              '<table class="clean-table"><thead><tr><th>절차</th><th>대상과 기한</th><th>핵심 내용 · 제출 방법</th></tr></thead><tbody>',
              '<tr><td><strong>① 정보주체 통지</strong><br/>(법 제34조 · 시행령 제39조~39조의3)</td><td>1명 이상 유출 또는 법령이 정한 유출 가능성 인지 후 원칙 <strong>72시간 이내</strong></td><td>서면·이메일·전화·문자 개별 통지(불가 시 홈페이지 30일 이상 게시). <strong>6대 항목:</strong> 항목, 시점·경위, 피해 예방, 학교 대응·구제, 문의처, 손해배상·분쟁조정 권리(기존 5개 항목 서식 시 6번째 추가 기재). 가능성 통지 후 유출 확인 시 72시간 내 사실 통지, 미유출 시 즉시 안내.</td></tr>',
              '<tr><td><strong>② 교육청 공문 + 교육부 포털 신고</strong><br/>(지침 제13조)</td><td>1명이라도 유출 인지 후 <strong>72시간 이내</strong></td><td>서울 기준 관할 교육지원청 <strong>행정지원과</strong>에 신고(보고)서 공문 제출(발생 시각·인지 시각 구분) → 본청 창의미래교육과 보고. 별도로 포털(<code>privacy.moe.go.kr</code>) <strong>EPKI 로그인 → 유출신고 → 개인정보 유출 등 신고</strong> 입력·첨부.</td></tr>',
              '<tr><td><strong>③ 보호위 · KISA 별도 신고</strong><br/>(시행령 제40조)</td><td>해당 요건 충족 시 인지 후 <strong>72시간 이내</strong></td><td>① 1천 명 이상 ② 법정 민감·고유식별정보 ③ 처리시스템·기기 외부 불법 접근 중 하나에 해당하면 <code>brss.pipc.go.kr</code>에 별도 신고(조사 중이면 확인된 내용부터 선신고).</td></tr>',
              '</tbody></table></div>',
              '<div class="guide-block"><h2>보고 · 신고 후 1주일 이내 · 조치확인서 제출</h2><ol class="num-list">',
              '<li><span class="num-dot">1</span><span><strong>제출 경로 (공문 + 교육부):</strong> 관할 교육지원청에 ‘개인정보 유출등 신고(보고) 조치확인서’를 공문으로 보내고, 처음 신고한 EPKI 계정으로 교육부 포털 내역을 수정해 첨부합니다(<code>moeprivacy@keris.or.kr</code> 메일 제출 안내 병행).</span></li>',
              '<li><span class="num-dot">2</span><span><strong>필수 기재 · 증빙:</strong> 통지 시각·방법, 보고·신고 시각, 확인된 정보 항목, <strong>중복을 뺀 대상 인원</strong>, 후속 조치·계획을 적고 메일 회수 기록·통지 내역 등 확인 자료를 남깁니다.</span></li>',
              '</ol></div>',
              '<div class="guide-block"><h2>사이버침해사고 별도 신고 · 공식 문의처 (서울 기준)</h2>',
              '<table class="clean-table"><thead><tr><th>상황</th><th>연락 · 신고처</th><th>비고</th></tr></thead><tbody>',
              '<tr><td><strong>개인정보 유출 대응 지원</strong></td><td>서울시교육청 창의미래교육과 정보보호팀 <code>02-6033-5733~4</code></td><td>타 시도 학교는 소속 교육청 경로 확인</td></tr>',
              '<tr><td><strong>사이버침해사고 (유·초·중)</strong></td><td>관할 교육지원청 행정지원과 정보팀</td><td>정보보안담당관이 즉시 전화·사고신고서 제출</td></tr>',
              '<tr><td><strong>사이버침해사고 (고·특수·각종)</strong></td><td>서울교육연구정보원 사이버보안관제팀 <code>02-6973-9973</code></td><td>PC 포맷·기록 삭제 전 안내 확인</td></tr>',
              '<tr><td><strong>개인 계정 해킹 의심 상담</strong></td><td>한국인터넷진흥원 보호나라 · 국번 없이 <code>118</code></td><td>학교 자료 관련 시 학교 담당자 병행 보고</td></tr>',
              '</tbody></table></div>',
              '<div class="guide-block"><h2>회수 · 삭제 뒤에도 확인할 일</h2><ul class="check-list-plain">',
              '<li><strong>신고 예외 vs 통지 의무:</strong> 유출 경로 확인 후 회수·삭제로 권익 침해 가능성이 현저히 낮아졌다면 기관 신고 예외를 검토할 수 있으나, <strong>유출 사실을 확인한 정보주체 통지 의무는 별도로 적용</strong>됩니다.</li>',
              '<li><strong>사후 구제 · 재발 방지 (지침 제14조):</strong> 피해 문의 응대와 손해배상·분쟁조정 안내, 원인 조사 및 권한·설정 재점검, 전 직원 사고 교육까지 마무리합니다.</li>',
              '</ul></div>',
              '<div class="guide-foot"><span></span><button type="button" class="btn-evidence" data-open-drawer="1">공식 포털 · 법령 상세 보기 →</button></div>'
            ].join("");
          }
        },
        {
          id: "g_github",
          icon: "assets/icon_github.png",
          nav: "GitHub에 비공개 자료를 올렸을 때",
          navSub: "공개 저장소 · 과거 커밋 · 포크",
          kicker: "유형 1",
          title: "GitHub 공개 저장소에 비공개 자료를 올렸을 때",
          lead: "원본을 비공개로 돌렸더라도 과거 커밋 이력과 이미 만들어진 포크(Fork)는 따로 정리해야 합니다.",
          steps: TYPE_ACTIONS.github.steps,
          bans: TYPE_ACTIONS.github.bans,
          record: "저장소 URL, 브랜치, 커밋 ID, 파일 경로, 공개 확인 시각, 포크·PR 목록",
          report: "개인정보 포함 또는 불분명 시 개인정보 보호 담당자(비밀 키 포함 시 정보보안담당관 병행)",
          links: TYPE_ACTIONS.github.links
        },
        {
          id: "g_ai",
          icon: "assets/icon_ai.png",
          nav: "생성형 AI에 자료를 넣었을 때",
          navSub: "ChatGPT · Claude · Gemini 입력",
          kicker: "유형 2",
          title: "생성형 AI에 개인정보·업무자료를 넣었을 때",
          lead: "화면 대화만 지워서는 공유 링크나 프로젝트 사본이 남을 수 있습니다. 다른 AI에 원문을 넣어 확인하지 마세요.",
          subtabs: [
            { id: "chatgpt", label: "ChatGPT", tip: "공유 링크를 먼저 해제하고, 학교와 보존 범위를 정한 뒤 대화·프로젝트·업로드 파일을 정리하세요." },
            { id: "claude", label: "Claude", tip: "공유된 프로젝트·아티팩트의 접근을 막고, 보존 확인 뒤 대화를 삭제하세요." },
            { id: "gemini", label: "Gemini", tip: "공유 링크와 Gemini 활동 보관 여부를 확인하고, 다른 Google 서비스 전달본도 살피세요." },
            { id: "ai_api", label: "자체 웹앱 AI API", tip: "앱 서버의 전송 로그와 공급사 요청 ID를 확인하고, 계약·요금제별 보관 정책은 확인 필요합니다." }
          ],
          steps: TYPE_ACTIONS.ai.steps,
          bans: TYPE_ACTIONS.ai.bans,
          record: "서비스명, 개인·학교 계정 구분, 전송 시각, 대화·요청 ID, 공유 링크 여부",
          report: "학교 개인정보 보호 담당자 (업무자료만 있으면 소관 부서, 학생 직접 입력도 보고)",
          links: TYPE_ACTIONS.ai.links
        },
        {
          id: "g_webapp",
          icon: "assets/icon_webapp.png",
          nav: "개인정보 든 웹앱을 배포했을 때",
          navSub: "Pages · Vercel · Apps Script",
          kicker: "유형 3",
          title: "개인정보가 들어 있는 웹앱을 배포했을 때",
          lead: "화면 UI에서만 가려도 정적 JSON 파일이나 이전 배포 고유 URL이 그대로 열려 있을 수 있습니다.",
          subtabs: [
            { id: "pages", label: "GitHub Pages", tip: "Settings → Pages에서 게시를 중지하고, 연결된 GitHub Actions와 저장소 소스(유형 1)도 비공개로 닫으세요." },
            { id: "vercel", label: "Vercel", tip: "운영·미리보기·이전 배포 URL을 각각 확인하세요. 보호 설정을 걸거나 식별자 기록 후 배포를 중지·제거하세요." },
            { id: "gas", label: "Apps Script", tip: "배포 관리에서 활성 배포를 모두 찾아 보관/제한하고, 실행 권한과 외부 전송 트리거·연결 시트 공유를 멈추세요." }
          ],
          steps: TYPE_ACTIONS.webapp.steps,
          bans: TYPE_ACTIONS.webapp.bans,
          record: "운영·미리보기·이전 배포 URL, 배포 ID, 정적/다운로드 파일, 공개 시각",
          report: "학교 개인정보 보호 담당자 (노출된 URL·응답 범위 함께 전달)",
          links: TYPE_ACTIONS.webapp.links
        },
        {
          id: "g_db",
          icon: "assets/icon_db.png",
          nav: "DB · 구글 시트 권한이 열렸을 때",
          navSub: "Supabase · Firebase · 시트 공유",
          kicker: "유형 4",
          title: "DB나 구글 시트 접근 권한을 잘못 열었을 때",
          lead: "웹앱을 내려도 DB나 구글 시트 자체의 접근 권한이 열려 있으면 직접 조회·수정이 가능합니다.",
          subtabs: [
            { id: "supabase", label: "Supabase", tip: "Data API 노출 테이블 접근을 제한하고 RLS·뷰·Storage 권한을 점검하세요. service_role 키가 샜으면 교체하세요." },
            { id: "firebase", label: "Firebase", tip: "Firestore·Realtime Database·Storage 보안 규칙을 최소 권한으로 고쳐 실제 프로젝트에 배포하고 IAM을 확인하세요." },
            { id: "sheet", label: "구글 시트", tip: "일반 액세스 제한, 개인·그룹 권한 회수, 상위 폴더·공유 드라이브 상속, 별도 '웹에 게시', 연결 스크립트를 모두 닫으세요." }
          ],
          steps: TYPE_ACTIONS.db.steps,
          bans: TYPE_ACTIONS.db.bans,
          record: "프로젝트·테이블·시트 경로, 변경 전 설정, 공개 기간, 조회·수정 로그 위치",
          report: "학교 개인정보 보호 담당자 + 정보보안담당관 (위조·변조 가능성 포함)",
          links: TYPE_ACTIONS.db.links
        },
        {
          id: "g_key",
          icon: "assets/icon_key.png",
          nav: "API 키 · DB 암호가 노출됐을 때",
          navSub: "발급처 키 폐기 · 교체 · 요금",
          kicker: "유형 5",
          title: "API 키나 DB 접속정보가 노출됐을 때",
          lead: "코드에서 문자열을 지우는 것은 해결이 아닙니다. 발급 서비스 콘솔에서 먼저 폐기해야 합니다.",
          subtabs: [
            { id: "key_ai", label: "AI API 키", tip: "발급처에서 즉시 폐기 후 새 키를 서버 비밀 저장소로 옮기고, 승인되지 않은 요금·호출량을 확인하세요." },
            { id: "key_db", label: "Supabase · DB", tip: "service_role 키 비활성화와 DB 사용자 암호 교체를 진행하고, 기존 연결 풀·배치가 구 키를 쓰는지 확인하세요." },
            { id: "key_gcp", label: "Firebase · GCP", tip: "IAM에서 노출된 서비스 계정 키를 비활성화·삭제하고, 해당 키로 발급된 단기 토큰이 의심되면 추가 차단하세요." }
          ],
          steps: TYPE_ACTIONS.key.steps,
          bans: TYPE_ACTIONS.key.bans,
          record: "발급처·프로젝트, 키 식별자(원문 제외), 권한 범위, 노출 시각, 이상 요금 여부",
          report: "정보보안담당관 · 시스템 관리자 (학생 DB 접근 가능 시 개인정보 보호 담당자 병행)",
          links: TYPE_ACTIONS.key.links
        }
      ];

      var state = {
        step: 1,
        multiMode: false,
        types: [],
        info: null,
        services: [],
        followupShown: [],
        guideId: "g_common",
        guideSub: {}
      };

      function needsServiceQuestion() {
        return state.types.some(function (t) { return !!SERVICES[t]; });
      }

      function typeLabelList() {
        return state.types.map(function (id) {
          var f = TYPES.find(function (t) { return t.id === id; });
          return f ? f.short : id;
        });
      }

      function infoLabel() {
        var f = INFOS.find(function (i) { return i.id === state.info; });
        return f ? f.label : "";
      }

      function serviceLabels() {
        var list = [];
        Object.keys(SERVICES).forEach(function (k) {
          SERVICES[k].forEach(function (opt) {
            if (state.services.indexOf(opt.id) !== -1) list.push(opt.label);
          });
        });
        return list;
      }

      function getRecipientText() {
        var pii = state.info === "pii" || state.info === "both" || state.types.indexOf("webapp") !== -1;
        var sec = state.info === "secret" || state.info === "both" || state.types.indexOf("key") !== -1 || state.types.indexOf("db") !== -1;
        var work = state.info === "work";

        var out = [];
        if (pii) out.push("학교 개인정보 보호 담당자");
        if (sec) out.push("정보보안담당관 · 시스템 관리자");
        if (work || out.length === 0) out.push("학교 관리자 · 소관 부서");
        return out.join(", ");
      }

      function botMsg(innerHtml) {
        return '<div class="msg-bot"><span class="bot-mark" aria-hidden="true">안내</span><div class="bot-col">' + innerHtml + "</div></div>";
      }

      function userMsg(text, editStep, attrName) {
        var attr = attrName || "data-edit";
        return '<div class="msg-user">' +
          '<button type="button" class="btn-rechoose" ' + attr + '="' + editStep + '">바꾸기</button>' +
          '<div class="bubble-user">' + esc(text) + "</div></div>";
      }

      function renderChat() {
        var html = [];

        html.push(botMsg(
          '<div class="bubble-bot"><span class="lead">어디에서 자료나 키가 노출되었나요?</span>' +
          (state.multiMode ? "해당하는 상황을 모두 고른 뒤 확인을 눌러 주세요." : "") +
          "</div>"
        ));

        if (state.step === 1) {
          var btns1 = TYPES.map(function (t) {
            var picked = state.types.indexOf(t.id) !== -1 ? " picked" : "";
            return '<button type="button" class="quick-btn' + picked + '" data-pick-type="' + t.id + '">' +
              '<span class="quick-left">' +
              '<img class="spot-icon" src="' + t.icon + '" alt="" aria-hidden="true" />' +
              "<span>" + esc(t.btn) + '<span class="quick-sub">' + esc(t.sub) + "</span></span>" +
              "</span>" +
              '<span class="quick-arrow">' + (state.multiMode ? (picked ? "✓" : "") : "→") + "</span></button>";
          }).join("");

          var extra1 = state.multiMode
            ? '<button type="button" class="btn-confirm-multi" id="btn-multi-next"' + (state.types.length ? "" : " disabled") + ">선택 완료 (" + state.types.length + "개)</button>" +
              '<button type="button" class="multi-toggle" id="btn-toggle-multi">하나만 고르기로 돌아가기</button>'
            : '<button type="button" class="multi-toggle" id="btn-toggle-multi">+ 두 가지 이상 겹쳤어요</button>';

          html.push('<div class="reply-zone"><div class="quick-list">' + btns1 + extra1 + "</div></div>");
        } else {
          html.push(userMsg(typeLabelList().join(" · "), 1));
        }

        if (state.step >= 2) {
          html.push(botMsg('<div class="bubble-bot"><span class="lead">그 안에 어떤 정보가 들어 있나요?</span>잘 모르겠으면 첫 번째를 고르세요.</div>'));
          if (state.step === 2) {
            var btns2 = INFOS.map(function (i) {
              return '<button type="button" class="quick-btn" data-pick-info="' + i.id + '"><span>' + esc(i.label) + '</span><span class="quick-arrow">→</span></button>';
            }).join("");
            html.push('<div class="reply-zone"><div class="quick-list">' + btns2 + "</div></div>");
          } else {
            html.push(userMsg(infoLabel(), 2));
          }
        }

        if (state.step >= 3 && needsServiceQuestion()) {
          var firstTypeWithSvc = state.types.find(function (t) { return !!SERVICES[t]; });
          var multiSvc = state.types.filter(function (t) { return !!SERVICES[t]; });
          html.push(botMsg('<div class="bubble-bot"><span class="lead">사용 중인 서비스를 골라 주세요.</span>목록에 없거나 모르면 건너뛰셔도 됩니다.</div>'));
          if (state.step === 3) {
            if (multiSvc.length === 1) {
              var opts = SERVICES[firstTypeWithSvc].map(function (o) {
                return '<button type="button" class="quick-btn" data-pick-svc-once="' + o.id + '"><span>' + esc(o.label) + '</span><span class="quick-arrow">→</span></button>';
              }).join("");
              html.push('<div class="reply-zone"><div class="quick-list">' + opts +
                '<button type="button" class="multi-toggle" id="btn-skip-svc">건너뛰고 바로 보기 →</button></div></div>');
            } else {
              var grp = multiSvc.map(function (tId) {
                var title = TYPES.find(function (x) { return x.id === tId; }).short;
                var chips = SERVICES[tId].map(function (o) {
                  var picked = state.services.indexOf(o.id) !== -1 ? " picked" : "";
                  return '<button type="button" class="quick-btn' + picked + '" style="max-width:none;width:auto;padding:9px 14px;" data-pick-svc-multi="' + o.id + '">' + esc(o.label) + "</button>";
                }).join("");
                return '<div style="margin-bottom:6px;"><div style="font-size:12.5px;font-weight:700;color:var(--ink-2);margin-bottom:6px;">' + esc(title) + '</div><div style="display:flex;flex-wrap:wrap;gap:6px;">' + chips + "</div></div>";
              }).join("");
              html.push('<div class="reply-zone">' + grp + '<button type="button" class="btn-confirm-multi" id="btn-svc-done">대응 순서 보기</button></div>');
            }
          } else {
            html.push(userMsg(serviceLabels().length ? serviceLabels().join(" · ") : "공통 절차로 보기", 3));
          }
        }

        if (state.step === 4) {
          html.push('<div class="bot-answer">' + incidentAnswer(state.types, state.info, state.services) + followBlock(INCIDENT_FOLLOW_KEYS, state.followupShown, "data-ask-fq") + "</div>");
        }

        document.getElementById("chat-log").innerHTML = html.join("");
        tidyChat();
      }

      (document.getElementById("chat-log") || document.createElement("div")).addEventListener("click", function (e) {
        var t = e.target;

        var pickType = t.closest("[data-pick-type]");
        if (pickType) {
          var id = pickType.getAttribute("data-pick-type");
          if (state.multiMode) {
            var i = state.types.indexOf(id);
            if (i === -1) state.types.push(id);
            else state.types.splice(i, 1);
          } else {
            state.types = [id];
            state.step = 2;
          }
          renderChat();
          return;
        }

        if (t.closest("#btn-toggle-multi")) {
          state.multiMode = !state.multiMode;
          if (!state.multiMode) state.types = [];
          renderChat();
          return;
        }

        if (t.closest("#btn-multi-next") && state.types.length > 0) {
          state.step = 2;
          renderChat();
          return;
        }

        var pickInfo = t.closest("[data-pick-info]");
        if (pickInfo) {
          state.info = pickInfo.getAttribute("data-pick-info");
          state.services = [];
          state.step = needsServiceQuestion() ? 3 : 4;
          renderChat();
          return;
        }

        var pickSvcOnce = t.closest("[data-pick-svc-once]");
        if (pickSvcOnce) {
          state.services = [pickSvcOnce.getAttribute("data-pick-svc-once")];
          state.step = 4;
          renderChat();
          return;
        }

        var pickSvcMulti = t.closest("[data-pick-svc-multi]");
        if (pickSvcMulti) {
          var sid = pickSvcMulti.getAttribute("data-pick-svc-multi");
          var si = state.services.indexOf(sid);
          if (si === -1) state.services.push(sid);
          else state.services.splice(si, 1);
          renderChat();
          return;
        }

        if (t.closest("#btn-skip-svc") || t.closest("#btn-svc-done")) {
          state.step = 4;
          renderChat();
          return;
        }

        var editBtn = t.closest("[data-edit]");
        if (editBtn) {
          var to = Number(editBtn.getAttribute("data-edit"));
          state.step = to;
          state.followupShown = [];
          if (to === 1) { state.info = null; state.services = []; }
          if (to === 2) { state.services = []; }
          renderChat();
          return;
        }

        var askFq = t.closest("[data-ask-fq]");
        if (askFq) {
          var fk = askFq.getAttribute("data-ask-fq");
          if (state.followupShown.indexOf(fk) === -1) state.followupShown.push(fk);
          renderChat();
          return;
        }

        if (t.closest("#btn-open-evidence-chat")) {
          openDrawer("incident");
        }
      });

      function resetIncident() {
        state.step = 1;
        state.multiMode = false;
        state.types = [];
        state.info = null;
        state.services = [];
        state.followupShown = [];
        renderChat();
      }

// 챗봇 답변: 내용을 주제별 말풍선으로 나눠 대화 안에서 바로 보여 준다.
// 토글이나 페이지 이동 없이 핵심만, 근거는 말풍선 아래 작은 링크로 단다.
// **굵게** 표시한 말은 색으로 강조된다.

function em(text) {
  return esc(text).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
}
function src(list) {
  var items = list.filter(Boolean).map(function (l) {
    return '<a target="_blank" rel="noopener" href="' + esc(l[1]) + '">' + esc(l[0]) + " ↗</a>";
  });
  return items.length
    ? '<details class="src-fold"><summary>근거 · 법령 (' + items.length + ')</summary><div class="src-list">' + items.join("") + "</div></details>"
    : "";
}
function say(opt) {
  return '<section class="say' + (opt.tone ? " say-" + opt.tone : "") + '">' +
    (opt.tag ? '<p class="say-tag">' + (opt.num ? "<i>" + opt.num + "</i>" : "") + esc(opt.tag) + "</p>" : "") +
    (opt.title ? "<h3>" + em(opt.title) + "</h3>" : "") +
    (opt.body || "") + (opt.src ? src(opt.src) : "") + "</section>";
}
function acts(lines) {
  return '<ul class="acts">' + lines.map(function (l) { return "<li>" + em(l) + "</li>"; }).join("") + "</ul>";
}
function donts(lines) {
  return '<ul class="donts">' + lines.map(function (l) { return "<li>" + em(l) + "</li>"; }).join("") + "</ul>";
}
function note(text) {
  return '<p class="say-note">' + em(text) + "</p>";
}
function band(cols) {
  return '<div class="band band-' + cols.length + '">' + cols.map(function (c) {
    return '<div class="band-col ' + (c.tone || "") + '"><p class="band-when">' + esc(c.when) + "</p>" +
      c.lines.map(function (l) { return "<p>" + em(l) + "</p>"; }).join("") + "</div>";
  }).join("") + "</div>";
}
function cards(items) {
  return '<div class="cards">' + items.map(function (c) {
    return '<div class="card"><strong>' + em(c.t) + "</strong><span>" + em(c.d) + "</span></div>";
  }).join("") + "</div>";
}

/* ---------- 사고 대응 ---------- */

var CHAT_STOP = {
  common: {
    lines: ["**공개 링크**를 막거나 공유 권한을 거둬요", "**도구 사용과 외부 전송**을 멈춰요", "접속 기록·당시 설정 증적을 확보하기 전에는 저장소·DB를 **바로 지우지 않아요**"],
    donts: ["확인이 다 끝날 때까지 기다렸다가 알리기", "접속 기록·공개 설정 증적을 확보하지 않고 저장소부터 삭제하기"],
    record: "도구·파일 이름 · 노출 주소 · 공개 확인 시각"
  },
  github: {
    lines: ["저장소를 **비공개(Private)**로 바꿔요", "추가 푸시와 **자동배포(Actions)**를 멈춰요", "**포크·PR 목록**을 확인해요. 원본을 닫아도 포크는 따로 남아요"],
    donts: ["최신 커밋에서만 파일 지우기, 뒤늦게 .gitignore 추가하기", "접속·포크 기록 증적을 남기기 전에 이력 덮어쓰기·저장소 삭제"],
    record: "저장소 주소 · 커밋 ID · 파일 경로 · 공개 확인 시각"
  },
  ai: {
    lines: ["대화·파일 전송과 **앱의 AI 호출**을 멈춰요", "**공유 링크**부터 해제해요", "대화·첨부 삭제는 **학교와 남길 범위를 정한 뒤**에 해요"],
    donts: ["학습 끄기·보관(Archive)으로 지워졌다고 여기기", "노출됐는지 물어보려고 다른 AI에 원문 넣기"],
    record: "서비스 이름 · 개인/학교 계정 · 전송 시각 · 대화 ID"
  },
  webapp: {
    lines: ["**새 입력과 자동배포**를 멈춰요", "호스팅 콘솔에서 **배포를 내려요** (Pages · Vercel · Apps Script)", "**이전 배포·미리보기 주소**까지 닫혔는지 로그아웃 상태로 열어 봐요", "검색 결과에도 떴다면 **검색엔진에 삭제**를 요청해요"],
    donts: ["화면에서만 가리고 JSON 파일·API 응답 남기기", "내 도메인만 끊고 *.vercel.app 같은 기본 주소 두기"],
    record: "운영·미리보기·이전 배포 주소 · 배포 ID · 공개 시각"
  },
  db: {
    lines: ["**새 입력과 자동 저장**을 멈춰요", "**DB 보안 규칙**(RLS · Firebase 규칙)과 **시트 공유**를 닫아요", "상위 폴더 권한과 **‘웹에 게시’** 링크도 따로 닫아요"],
    donts: ["웹앱만 내리고 DB·시트 직접 주소 열어 두기", "조회 기록이 없다고 아무도 안 봤다고 단정하기"],
    record: "프로젝트·시트 경로 · 바꾸기 전 설정 · 공개 기간"
  },
  student_ai: {
    lines: ["학생에게 **입력을 멈추게** 하고 무엇을 적었는지 확인해요", "앱 로그·대화 기록·제출물에 **식별정보가 남았는지** 살펴요", "외부 AI 서비스의 **학습 데이터 활용 거부** 설정을 확인해요", "학생과 **입력하면 안 되는 정보**를 다시 짚어요"],
    donts: ["기록을 어떻게 남길지 정하기 전에 대화 기록부터 지우기"],
    record: "앱 이름 · 입력 시각 · 입력된 정보 항목 · 대화 기록 위치"
  },
  key: {
    lines: ["발급한 서비스 콘솔에서 **키를 바로 폐기**해요", "새 키는 **서버 비밀 저장소**에만 넣어요", "**사용량과 요금**을 확인해요"],
    donts: ["코드에서만 지우고 발급처의 키는 살려 두기", "새 키를 브라우저 코드에 들어가는 환경변수에 넣기"],
    record: "발급처 · 키 이름(키 원문은 적지 않기) · 노출 시각"
  }
};

var CHAT_WHO = {
  pii: { role: "개인정보 보호 담당자", why: "학생·교직원 정보가 있거나 잘 모를 때" },
  sec: { role: "정보보안담당관 · 시스템 관리자", why: "비밀 키·DB 암호, 해킹이 의심될 때" },
  work: { role: "학교 관리자 · 소관 부서", why: "개인정보 없이 공개 전 업무자료만 있을 때" }
};

function incidentWho(types, info) {
  var pii = info === "pii" || info === "both" || types.indexOf("webapp") !== -1;
  var sec = info === "secret" || info === "both" || types.indexOf("key") !== -1 || types.indexOf("db") !== -1;
  var list = [];
  if (pii) list.push("pii");
  if (sec) list.push("sec");
  if (info === "work" || !list.length) list.push("work");
  return list;
}

function incidentStop(types, services) {
  var keys = types.length ? types : ["common"];
  var lines = [], dontList = [], links = [], seen = {};
  keys.forEach(function (k) {
    var d = CHAT_STOP[k];
    lines = lines.concat(d.lines);
    d.donts.forEach(function (x) { if (dontList.indexOf(x) === -1) dontList.push(x); });
    (TYPE_ACTIONS[k] ? TYPE_ACTIONS[k].links : []).forEach(function (l) {
      if (!seen[l.url]) { seen[l.url] = 1; links.push([l.label, l.url]); }
    });
  });
  var tips = (services || []).map(function (id) { return SERVICE_TIP[id]; }).filter(Boolean);
  var tipHtml = tips.map(function (t) {
    var i = t.indexOf(":");
    return '<p class="svc"><span>' + esc(t.slice(0, i)) + "</span>" + esc(t.slice(i + 1).trim()) + "</p>";
  }).join("");
  return say({
    num: 1, tag: "지금 막기", tone: "stop",
    title: types.length > 1 ? "겹친 상황마다 **노출부터** 막아요" : "**더 퍼지지 않게** 먼저 막아요",
    body: acts(lines) + tipHtml + donts(dontList),
    src: links.slice(0, 4)
  });
}

function incidentTell(types, info, conditional) {
  var who = incidentWho(types, info);
  var records = (types.length ? types : ["common"]).map(function (k) { return CHAT_STOP[k].record; });
  var whoHtml = '<div class="who">' + who.map(function (k) {
    return '<div><strong>' + esc(CHAT_WHO[k].role) + "</strong><span>" + esc(CHAT_WHO[k].why) + "</span></div>";
  }).join("") + "</div>";
  var extra = who.indexOf("sec") !== -1 && who.indexOf("pii") === -1
    ? note("학생 DB에 접근할 수 있는 키였거나 잘 모르면 **개인정보 보호 담당자**에게도 알려요.") : "";
  var tell = ["발견 시각", "도구·파일 이름", "노출 경로", "정보 항목", "확인된 범위", "이미 한 조치"];
  return say({
    num: 2, tag: "바로 알리기", tone: "tell",
    title: "**누구에게** 알리나요?",
    body: whoHtml + extra +
      note("담당자가 누군지 모르면 **학교장**께 바로 보고해요. 해킹·비인가 접근이 의심되면 **정보보안담당관**에게도 알려요.") +
      (conditional && who.indexOf("pii") !== -1 ? '<p class="say-muted">학생·교직원 정보가 전혀 없고 업무자료만 있다면 → 학교 관리자 · 소관 부서</p>' : "") +
      '<p class="say-sub">이렇게 전하면 돼요</p><div class="chips">' + tell.map(function (t, i) { return "<span><i>" + (i + 1) + "</i>" + esc(t) + "</span>"; }).join("") + "</div>" +
      '<p class="say-muted">아직 모르는 건 ‘확인 중’이라고 전해요 · 같이 전할 것: ' + esc(records.join(" / ")) + "</p>" +
      donts(["어디까지 나갔는지 다 확인할 때까지 기다렸다가 알리기"]),
    src: [["서울 매뉴얼 3쪽 · 즉시 보고", seoul + "#page=5"], ["보호위 안내서 26쪽 · 기록 보존", national + "#page=27"]]
  });
}

function incidentWhoShort(types, info) {
  var who = incidentWho(types, info);
  return say({ tone: "reply",
    title: who.map(function (k) { return "**" + CHAT_WHO[k].role + "**"; }).join(", ") + "에게 알려요",
    body: acts(who.map(function (k) { return CHAT_WHO[k].role + " · " + CHAT_WHO[k].why; }).concat(["담당자가 누군지 모르면 **학교장**께 바로 보고해요"])) });
}

function incidentAfter() {
  return say({
    num: 3, tag: "알린 뒤 선생님이 할 일", tone: "after",
    title: "보고하고 끝이 아니에요",
    body: acts([
      "담당자와 함께 **당시 공개 설정 · 접속 기록 · 차단·회수 결과**를 남겨요",
      "**발견 · 보고 · 차단 시각**을 적어 두고, 덜 확인된 건 ‘확인 중’으로 둬요",
      "학교가 적을 **정보 항목과 중복을 뺀 대상 인원**을 함께 확인해요",
      "**메일 회수 기록** 같은 확인 자료를 지우지 말고 모아 둬요",
      "학생·보호자에게는 **먼저 연락하지 않아요**. 통지는 학교가 정한 방법으로 해요"
    ]),
    src: [["서울 매뉴얼 8쪽", seoul + "#page=10"], ["보호위 안내서 56쪽 · 피해 구제", national + "#page=57"]]
  });
}

function incidentSchool(types, info) {
  var who = incidentWho(types, info);
  if (who.indexOf("pii") === -1 && who.indexOf("sec") === -1) {
    return say({
      tag: "학교가 진행하는 일", tone: "school",
      title: "개인정보가 없으면 **소관 부서**가 판단해요",
      body: acts(["업무자료만 있으면 개인정보 통지·신고 대상이 아닐 수 있어요", "소관 부서가 **회수와 보안 보고** 필요 여부를 정해요", "학생 이름 등이 조금이라도 섞였다면 **개인정보 보호 담당자**에게도 알려요"])
    });
  }
  if (who.indexOf("pii") === -1) {
    return say({
      tag: "학교가 진행하는 일", tone: "school",
      title: "**정보보안담당관**이 침해사고 신고를 판단해요",
      body: band([
        { when: "유·초·중", lines: ["관할 교육지원청 **행정지원과 정보팀**에 즉시 전화하고 사고신고서 제출"] },
        { when: "고·특수·각종학교", lines: ["서울교육연구정보원 사이버보안관제팀 **02-6973-9973**"] }
      ]) + note("학생 DB를 볼 수 있던 키라면 아래 개인정보 절차도 함께 진행해요. 서울 기준이에요."),
      src: [["서울 매뉴얼 · 유관기관 연락처 32쪽", seoul + "#page=34"]]
    });
  }
  return say({
    tag: "학교가 진행하는 일", tone: "school",
    title: "학교는 **72시간 안에** 통지와 신고를 함께 진행해요",
    body: band([
      { when: "지금", tone: "now", lines: ["**유출 범위** 확인", "통지·신고 요건 판단"] },
      { when: "72시간 안", tone: "soon", lines: ["학생·보호자 **개별 통지**", "교육청 **공문** · 교육부 **신고**", "요건이 되면 **보호위·KISA 신고**"] },
      { when: "1주일 안", tone: "later", lines: ["**조치확인서** 제출", "교육지원청 · 교육부"] },
      { when: "그 뒤", tone: "after", lines: ["**피해 구제** 안내", "**원인 조사** · 설정 재점검", "**재발 방지** 교육"] }
    ]) + '<p class="say-muted">보호위·KISA 신고 요건: 1천 명 이상 · 민감정보·고유식별정보 · 외부 불법 접근 중 하나</p>' +
      note("서울 기준이에요. 대응 지원: 서울시교육청 정보보호팀 **02-6033-5733~4** · 다른 시도는 소속 교육청 경로를 확인해요."),
    src: [["개인정보 보호법 제34조", "https://www.law.go.kr/법령/개인정보보호법/제34조"], ["시행령 제40조", "https://www.law.go.kr/법령/개인정보보호법시행령/제40조"], ["서울 매뉴얼 10쪽 · 공문", seoul + "#page=12"], ["20쪽 · 조치확인서", seoul + "#page=22"]]
  });
}

function incidentAnswer(types, info, services) {
  return incidentStop(types, services) + incidentTell(types, info) + incidentAfter() + incidentSchool(types, info);
}

/* ---------- 학교 도입 ---------- */

var PREP = {
  flow: { t: "데이터 흐름 한 줄 요약", d: "입력 항목 · 저장 위치 · 외부 서비스" },
  privacy: { t: "개인정보 처리방침", d: "고정 주소(/privacy)에 공개, 없는 항목도 ‘제공하지 않음’" },
  checklist: { t: "학교용 체크리스트 (서식 2)", d: "필수기준 9항목, 증빙란에 근거 조항·화면과 확인한 날" },
  consent: { t: "보호자 동의", d: "동의가 필요하면 만 14세 미만은 법정대리인 동의" },
  external: { t: "위탁·국외 이전 표시", d: "무료 DB·AI·호스팅도 처리방침에 맡긴 곳 적기" },
  security: { t: "보안·키 분리 점검", d: "API 키 서버 분리, DB 권한 차단, 학교 시스템 연동 시 보안성 검토" },
  network: { t: "외부 호출 확인", d: "개발자 도구 네트워크 탭에서 DB·AI 호출 찾기" },
  council: { t: "교과 성취기준 여부 가르기", d: "성취기준 학습콘텐츠면 심의 대상, 타이머·판서 등 단순 도구는 제외" },
  checkonly: { t: "저장되는지 확인", d: "입력 화면에서 학생 정보가 남지 않는지" },
  edzip: { t: "에듀집 등록 (선택)", d: "교사 개인 제출 경로, 타교 학생 정보는 직접 모으지 않기" }
};

// 학운위 심의와 따로 보는 개인정보 보호 (3부 1장 2절, 부록 C 예시 양식 5)
var PII_LINE = {
  curriculum_pii: "심의와 **따로**, 쓰기 전에 **수집·이용 동의**를 받고 처리방침을 공개해요. 만 14세 미만은 **법정 대리인** 동의",
  curriculum_record: "닉네임·번호라도 다른 정보와 합쳐 알아볼 수 있으면 개인정보예요. 심의와 **따로 동의**를 받아요",
  curriculum_no_pii: "학생을 알아볼 정보를 저장하지 않으면 동의 부담은 낮아요. 다만 학생 글을 **외부 AI로 보내면** 개인정보를 처리하는 도구로 봐요",
  teacher_only: "학생 정보를 다루지 않으면 동의 부담은 낮아요. 학생 정보를 다루면 **심의 대상이 아니어도 동의**를 받아요"
};
function introVerdict(q1, q2) {
  var ext = q2 === "external", unk = q2 === "unknown";
  var flowLine = ext ? "무료라도 학교 밖으로 나가면 **위탁·국외 이전·보안성 검토**를 확인해요"
    : unk ? "외부로 나가는지부터 **네트워크 탭**에서 확인해요"
    : "외부로 나가지 않으면 **위탁·보안성 검토 부담은 낮아요**";
  var extPrep = ext ? ["external", "security"] : unk ? ["network"] : [];
  if (q1 === "teacher_only" && q2 === "local") {
    return { tone: "green", pill: "기본 점검", title: "**기본 점검**이면 충분해요",
      council: "학생 정보 없이 교사 혼자 쓰면 **심의·처리방침 부담이 크지 않아요**",
      flow: "외부 전송이 없으니 **기기 잠금과 파일 보관**만 챙겨요 (단, **NEIS·K-에듀파인·업무포털 자동화·매크로·크롤링은 금지**)",
      prep: ["checkonly"], school: false, after: "학생이 직접 쓰게 바꾸면 **처음부터 다시** 진단해요." };
  }
  if (q1 === "teacher_only") {
    return { tone: "amber", pill: "외부 전송 확인", title: "심의보다 **외부 전송 차단·분리**가 먼저예요",
      council: "학생이 정규 수업에서 쓰지 않으므로 **학운위 심의 대상은 아니에요**",
      flow: "비공개 공문·학생 명단이 외부 서버·AI로 나가지 않도록 분리하고, **NEIS·K-에듀파인·업무포털 비인가 자동화·크롤링은 금지**돼요",
      prep: ["flow"].concat(unk ? ["network", "security"] : ["external", "security"]), school: false,
      after: "학생이 직접 쓰게 바꾸면 **처음부터 다시** 진단해요." };
  }
  if (q1 === "curriculum_no_pii" && q2 === "local") {
    return { tone: "amber", pill: "콘텐츠 여부로 결정", title: "교과 성취기준 콘텐츠면 **심의 대상**, 단순 도구는 **제외**예요",
      council: "학생 정보가 없어도 **교과 성취기준 학습 콘텐츠**면 심의 대상이고, 타이머·판서·뽑기 같은 단순 도구는 제외돼요",
      flow: flowLine, prep: ["flow", "council"], school: "심의 대상이면" };
  }
  if (q1 === "curriculum_record" || q1 === "curriculum_no_pii") {
    return { tone: "amber", pill: "서울 기준 심의 필수", title: "**학운위 심의 대상**이에요 (서울 기준)",
      council: "서울시교육청은 닉네임·번호라도 **로그인·활동 기록이 저장되면 심의 필수**로 안내해요",
      flow: flowLine, prep: ["flow", "privacy", "checklist"].concat(extPrep), school: "학교에서는" };
  }
  return { tone: "blue", pill: ext ? "학교 절차 + 외부 전송 승인" : "학교 절차 확인", title: "**학운위 심의**를 받아야 해요",
    council: "정규 수업에서 학생 정보를 다뤄요. 사용 전에 **학운위 심의**를 받아요. 체크리스트와 증빙은 개발한 교사가 써요",
    flow: flowLine, prep: ["flow", "privacy", "checklist", "consent"].concat(extPrep), school: "학교에서는" };
}

function councilBand() {
  return band([
    { when: "1 의견 수렴", lines: ["서식 1", "수요와 심의 대상 확인"] },
    { when: "2 기준 확인·결재", lines: ["서식 2·3", "9항목 확인, 심의(안) 결재"] },
    { when: "3 공고·심의", lines: ["서식 4", "**회의 7일 전** 자료 송부·공고"] },
    { when: "4 확정", lines: ["서식 6", "학교장 확정 후 수업에 사용"] }
  ]);
}

function introAnswer(q1, q2, q3) {
  var v = introVerdict(q1, q2);
  var prep = v.prep.slice();
  if (q3 === "other_schools") prep.push("edzip");
  var html = say({
    tag: "진단 결과", tone: "verdict-" + v.tone,
    title: v.title,
    body: '<span class="pill ' + v.tone + '">' + esc(v.pill) + "</span>" +
      '<dl class="facts"><dt>학운위 심의</dt><dd>' + em(v.council) + "</dd><dt>개인정보</dt><dd>" + em(PII_LINE[q1] || PII_LINE.curriculum_pii) + "</dd><dt>외부 전송</dt><dd>" + em(v.flow) + "</dd></dl>" +
      (v.after ? note(v.after) : ""),
    src: [["초·중등교육법 제29조의2", "https://www.law.go.kr/법령/초중등교육법/제29조의2"]]
  });
  html += say({
    num: 1, tag: "선생님이 준비할 것", tone: "after",
    title: prep.length > 2 ? "이 **" + prep.length + "가지**를 준비해요" : "이것만 **확인**해요",
    body: cards(prep.map(function (k) { return PREP[k]; })) +
      (v.school ? note("준비되면 **학교 학운위 담당자**에게 내요. 개인정보·외부 전송은 **개인정보 보호 담당자·정보보안담당관**과 함께 확인해요.") : ""),
    src: v.school ? [["처리방침 · 제30조", "https://www.law.go.kr/법령/개인정보보호법/제30조"], ["아동 동의 · 제22조의2", "https://www.law.go.kr/법령/개인정보보호법/제22조의2"], ext(q2)] : []
  });
  if (v.school) {
    html += say({
      num: 2, tag: v.school === "학교에서는" ? "학교가 진행하는 심의" : "심의 대상이면 학교는", tone: "school",
      title: "학교 안에서는 **4단계**로 심의해요",
      body: councilBand() + donts(["개발 교사가 자기 앱 심의·의결에 참여하기", "심의를 마쳤다고 개인정보 동의를 건너뛰기", "무료·자체 제작이라 면제라고 여기기"]),
      src: [["심의 사항 · 제32조", "https://www.law.go.kr/법령/초중등교육법/제32조"], ["위원 제척 · 시행령 제59조의5", "https://www.law.go.kr/법령/초중등교육법시행령/제59조의5"]]
    });
  }
  return html;
}
function ext(q2) {
  return q2 === "external" ? ["위탁 · 제26조", "https://www.law.go.kr/법령/개인정보보호법/제26조"] : null;
}

/* ---------- 이어서 묻기 ---------- */

var CHAT_FOLLOW = {
  recovered: { title: "**기관 신고**는 예외가 될 수 있어도 **학생·보호자 통지**는 따로예요",
    lines: ["경로를 확인했고 회수로 피해 가능성이 아주 낮아졌다면 학교가 **신고 예외**를 검토해요", "유출을 확인한 학생·보호자에게 **알릴 의무는 그대로**예요", "회수·삭제 결과를 적어 **담당자와 함께** 판단해요"],
    src: [["개인정보위 유출 대응 안내서", "NATIONAL#page=47"], ["시행령 제40조", "https://www.law.go.kr/법령/개인정보보호법시행령/제40조"]] },
  fork: { q: "비공개로 바꿨는데 포크가 있으면요?",
    title: "포크는 **따로 남아요**. 소유자와 회수해야 해요",
    lines: ["원본을 비공개로 바꿔도 이미 만들어진 **공개 포크는 닫히지 않아요**", "포크 목록을 확인해 **담당자에게 함께** 알려요", "이미 퍼진 포크·클론은 **각 소유자와 회수**하고, GitHub에 남은 PR 참조·캐시는 지원 요청이 되는지 확인해요"],
    src: [["GitHub 민감 자료 제거", "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository"]] },
  history: { q: "파일을 지웠는데 이전 커밋에 남아 있으면요?",
    title: "최신 커밋에서 지워도 **이전 커밋에서는 보여요**",
    lines: ["파일을 지우고 다시 올려도 **커밋 기록**에는 남아요", "발견 시각·포크·접속 기록 증적을 확보한 뒤 Git 이력 재작성(BFG/filter-repo)과 원격 강제 반영으로 정리해요", "릴리스 첨부·자동화 로그·배포본에도 남았는지 봐요"],
    donts: ["뒤늦게 .gitignore만 추가하고 끝내기"],
    src: [["GitHub 민감 자료 제거", "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository"]] },
  oldurl: { q: "새 버전을 올렸는데 예전 주소는요?",
    title: "**이전 배포 주소**는 따로 닫아야 해요",
    lines: ["배포마다 **고유 주소**가 남을 수 있어요", "내 도메인을 끊어도 **기본 주소(*.vercel.app 등)**는 열려 있을 수 있어요", "**로그아웃 상태**로 옛 주소를 열어 닫혔는지 확인해요"],
    src: [["Vercel 배포 보호", "https://vercel.com/docs/deployment-protection"], ["Pages 게시 중지", "https://docs.github.com/en/pages/getting-started-with-github-pages/unpublishing-a-github-pages-site"]] },
  search: { q: "검색 결과에 떴으면요?",
    title: "**검색엔진에 삭제**를 요청해요",
    lines: ["먼저 원래 주소의 **접근을 막아요**", "검색 결과에 개인정보가 보이면 **검색엔진에 삭제**를 요청해요", "코드·설정 오류를 고친 뒤 **공개 상태를 다시** 확인해요"],
    src: [["서울시교육청 사고 대응 매뉴얼", "SEOUL#page=10"]] },
  inherit: { q: "시트를 ‘제한됨’으로 바꿨는데 또 볼 게 있나요?",
    title: "**세 곳**을 더 확인해요",
    lines: ["상위 폴더·공유 드라이브에서 **물려받은 권한**", "따로 켠 **‘웹에 게시’** 링크", "연결된 **Apps Script·내보내기** 경로"],
    src: [["Drive 접근 관리", "https://support.google.com/drive/answer/7166529"], ["웹 게시 중지", "https://support.google.com/docs/answer/183965"]] },
  nolog: { q: "조회 기록이 없으면 괜찮은 건가요?",
    title: "**아니요.** 기록이 없다고 아무도 안 봤다고 단정하지 않아요",
    lines: ["**공개 기간과 열려 있던 범위**를 그대로 담당자에게 전해요", "조회뿐 아니라 **수정·삭제 흔적**도 확인해요", "유출인지는 **학교가** 판단해요"] },
  trainoff: { q: "학습 끄기만 하면 되나요?",
    title: "아니요. 학습을 꺼도 **이미 넣은 내용은 남아요**",
    lines: ["학습 끄기·보관(Archive)으로 **기존 입력이 지워지지 않아요**", "**공유 링크 · 첨부 · 프로젝트 사본**을 따로 확인해요", "발견 시각·입력 항목·대화 ID 증적을 캡처해 남긴 뒤 원문 대화를 삭제해요"],
    src: [["ChatGPT 공유 링크", "https://help.openai.com/en/articles/7925741-chatgpt-shared-links-faq"], ["Claude 대화 삭제", "https://support.claude.com/en/articles/8230524-delete-or-rename-a-conversation"]] },
  keyonly: { q: "학생 정보 없이 키만 드러났으면 누구에게 알려요?",
    title: "**정보보안담당관 · 시스템 관리자**에게 알려요",
    lines: ["학생 정보가 없어도 키는 **폐기하고 새로 발급**해요", "학생 DB에 접근할 수 있던 키거나 잘 모르면 **개인정보 보호 담당자**에게도 알려요", "**폐기 시각 · 교체한 곳 · 공급사 문의 번호**를 남겨요"] },
  bill: { q: "요금이 이미 나갔으면요?",
    title: "**사용량·청구 내역**을 남기고 공급사와 학교에 알려요",
    lines: ["키를 폐기한 뒤 **사용량과 요금**을 확인해요", "승인하지 않은 사용·요금은 **공급사에 알려요**", "예상하지 못한 요금이 있으면 **학교 담당자**에게도 알려요"],
    src: [["OpenAI 키 안전", "https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety"]] },
  selfinput: { q: "학생이 직접 입력한 것도 알려야 하나요?",
    title: "네. 경위는 달라도 **무엇이 어디로 갔는지** 알려요",
    lines: ["학생이 직접 입력한 경우와 학교 정보가 새어 나간 경우는 **경위가 달라요**", "두 경우 모두 **어떤 정보가 어디로 전송됐는지** 담당자에게 알려요", "통지·신고가 필요한지는 **학교가** 판단해요"] },
  notice: { q: "학교가 보내는 통지문에는 뭐가 들어가요?",
    title: "통지문에는 **여섯 가지**를 넣어요",
    lines: ["서면·이메일·전화·문자로 **한 명씩** 알려요", "연락처를 모르면 홈페이지에 **30일 이상** 게시해요", "조사 중이면 **확인된 내용부터** 먼저 알려요"],
    chips: ["유출된 항목", "시점과 경위", "피해를 줄이는 방법", "학교 조치·구제 절차", "담당 부서 연락처", "손해배상·분쟁조정 권리"],
    chipTitle: "통지문 여섯 가지",
    src: [["개인정보위 통지문 작성 안내", "NATIONAL#page=36"], ["개인정보 보호법 제34조", "https://www.law.go.kr/법령/개인정보보호법/제34조"]] },
  discrepancy: { title: "서울 기준은 **로그인·기록 저장이 있으면 심의 필수**예요",
    lines: ["교육부 가이드: 개인정보가 전혀 없고 교과 성취기준 학습콘텐츠도 아닌 **단순 도구**만 예외예요", "서울시교육청: 닉네임·번호라도 **로그인이나 활동 기록 저장이 있으면 심의 필수**로 봐요", "기준이 엇갈리는 경계 앱은 **심의 대상**으로 보고 서식 2(체크리스트)·처리방침을 갖춰 진행해요"] },
  free_saas: { title: "무료여도 학생 정보를 맡기면 **위탁·국외 이전 검토 대상**이에요",
    lines: ["Supabase · Firebase · Vercel · 구글 시트 · AI API 모두 해당돼요", "처리방침에 **맡긴 곳과 맡긴 일**을 적어요", "해외 서버면 **국외 이전 근거**를 확인해요"],
    src: [["위탁 · 제26조", "https://www.law.go.kr/법령/개인정보보호법/제26조"], ["국외 이전 · 제28조의8", "https://www.law.go.kr/법령/개인정보보호법/제28조의8"]] },
  edzip_need: { title: "아니요. 에듀집 등록은 **선택**이에요",
    lines: ["등록하지 않아도 **체크리스트(서식 2)와 처리방침**으로 심의할 수 있어요", "다른 학교와 나누려면 기업 가입 대신 **교사 개인 제출 구글폼**으로 체크리스트(PDF)·처리방침을 제출해요", "등록되면 **‘기타(교사 등 개인)’**으로 표시되고, KERIS 교수학습지원부(053-714-0357)로 문의할 수 있어요"],
    src: [["교사 개인 에듀집 제출 양식 (구글폼)", "https://forms.gle/aCa4mjvgtmovEf1eA"], ["에듀집", "https://edzip.kr/"]] },
  consent: { q: "학운위 심의를 받으면 동의는 안 받아도 되나요?",
    title: "아니요. **심의와 개인정보 동의는 별개**예요",
    lines: ["수집·이용, 제3자 제공, 국외 이전의 **근거를 따로** 확인해요", "동의가 필요하면 **항목을 나눠** 받아요", "만 14세 미만은 **법정대리인 동의**를 받아요"],
    src: [["동의 방법 · 제22조", "https://www.law.go.kr/법령/개인정보보호법/제22조"], ["아동 동의 · 제22조의2", "https://www.law.go.kr/법령/개인정보보호법/제22조의2"]] }
};
var INCIDENT_FOLLOW_KEYS = ["recovered", "notice"];
var TYPE_FOLLOW_KEYS = {
  github: ["history", "fork"], webapp: ["oldurl", "search"], db: ["inherit", "nolog"],
  ai: ["trainoff"], key: ["keyonly", "bill"], student_ai: ["selfinput", "trainoff"]
};
var INTRO_FOLLOW_KEYS = ["consent", "discrepancy", "free_saas", "edzip_need"];

function followQuestion(key) {
  var f = CHAT_FOLLOW[key];
  return f.q || (FOLLOWUPS[key] || INTRO_FOLLOWUPS[key]).q;
}
function followAnswer(key, head) {
  var f = CHAT_FOLLOW[key];
  head = head || {};
  var links = (f.src || []).map(function (l) {
    return [l[0], l[1].replace("SEOUL", seoul).replace("NATIONAL", national)];
  });
  return say({
    tone: head.tone || "reply", num: head.num, tag: head.tag, title: head.title || f.title,
    body: acts(f.lines) +
      (f.chips ? '<p class="say-sub">' + (f.chipTitle || "이렇게 보고해요") + '</p><div class="chips">' + f.chips.map(function (c, i) { return "<span><i>" + (i + 1) + "</i>" + esc(c) + "</span>"; }).join("") + "</div>" : "") +
      (f.donts ? donts(f.donts) : ""),
    src: links
  });
}
function followBlock(keys, shown, attr) {
  var html = shown.map(function (k) {
    return '<div class="msg-user"><div class="bubble-user">' + esc(followQuestion(k)) + "</div></div>" + followAnswer(k);
  }).join("");
  var rest = keys.filter(function (k) { return shown.indexOf(k) === -1; });
  if (rest.length) {
    html += '<div class="next-q"><p>이어서 물어보기</p>' + rest.map(function (k) {
      return '<button type="button" class="next-chip" ' + attr + '="' + k + '">' + esc(followQuestion(k)) + "</button>";
    }).join("") + "</div>";
  }
  return html;
}

/* ---------- 직접 입력한 질문 ---------- */

var TOPIC_ANSWER = {
  ig_judge: function () {
    return say({ tag: "심의 대상인지 가르기", title: "**두 가지**만 보면 돼요",
      body: cards([
        { t: "① 정규 수업 · 학생 정보", d: "학생 정보를 다루거나 교과 성취기준 콘텐츠면 **학운위 심의** 확인" },
        { t: "② 학교 밖 전송", d: "외부 서버·DB·AI로 나가면 **위탁·국외 이전·보안성 검토** 확인" }
      ]) + '<button type="button" class="next-chip strong" data-mode="intro">내 앱으로 바로 진단하기</button>',
      src: [["초·중등교육법 제29조의2", "https://www.law.go.kr/법령/초중등교육법/제29조의2"]] });
  },
  ig_cloud: function () { return followAnswer("free_saas"); },
  ig_doc: function () {
    return say({ tag: "처리방침과 체크리스트", title: "**처리방침**을 먼저 쓰면 체크리스트가 한 번에 풀려요",
      body: band([
        { when: "1 흐름 정리", lines: ["입력 항목 · 저장 위치 · 외부 서비스"] },
        { when: "2 처리방침 공개", lines: ["**/privacy** 같은 고정 주소", "없는 항목도 ‘제공하지 않음’"] },
        { when: "3 체크리스트", lines: ["9항목 증빙란에 **‘처리방침 제○조’**"] }
      ]) + donts(["처리방침 링크 없이 가정통신문만으로 심의 올리기", "체크리스트와 실제 앱 화면을 다르게 적기"]),
      src: [["처리방침 · 제30조", "https://www.law.go.kr/법령/개인정보보호법/제30조"]] });
  },
  ig_council: function () {
    return say({ tag: "학운위 심의와 동의", title: "학교 안에서는 **4단계**로 심의해요",
      body: councilBand() + note("심의를 마쳐도 **개인정보 동의는 따로** 받아요. 개발 교사는 자기 앱 **심의·의결에서 빠져요**."),
      src: [["초·중등교육법 제29조의2", "https://www.law.go.kr/법령/초중등교육법/제29조의2"], ["아동 동의 · 제22조의2", "https://www.law.go.kr/법령/개인정보보호법/제22조의2"]] });
  },
  ig_edzip: function () { return followAnswer("edzip_need"); },
  ig_close: function () {
    return say({ tag: "수업이 끝난 뒤", title: "앱을 닫을 때 **세 곳**을 확인해요",
      body: acts(["생기부·평가 근거 등 **법령상 보존 기록**만 학교 기록으로 분리해요", "나머지 학생 활동 기록·첨부·**백업·휴지통까지** 복구 불가 방식으로 파기해요", "**배포 주소·API 키·DB 권한**을 닫아 방치 주소를 남기지 않아요"]) +
        donts(["유출 사고가 의심되는데 접속 기록·설정 증적 확보 없이 서버·DB부터 삭제하기"]),
      src: [["파기 · 제21조", "https://www.law.go.kr/법령/개인정보보호법/제21조"]] });
  },
  g_school_flow: function () { return incidentAfter() + incidentSchool([], "pii"); }
};

function freeAnswer(value) {
  var key = Object.keys(CHAT_FOLLOW).find(function (k) { return followQuestion(k) === value; });
  if (key) return followAnswer(key);
  if (/학생이.*(입력|적었|썼|넣었)/.test(value)) return incidentAnswer(["student_ai"], "pii", []);
  var topic = matches(value)[0];
  if (!topic) {
    return say({ tone: "reply", title: "질문을 조금 **짧게** 바꿔 볼까요?",
      body: '<div class="next-q">' + ["구글 시트가 전체 공개됐어요", "생성형 AI에 학생 자료를 입력했어요", "직접 만든 앱도 학운위 심의가 필요한가요?"].map(function (q) {
        return '<button type="button" class="next-chip" data-ask-text="' + esc(q) + '">' + esc(q) + "</button>";
      }).join("") + "</div>" });
  }
  if (TOPIC_ANSWER[topic.id]) return TOPIC_ANSWER[topic.id]();
  // 사고 질문: 문장에 겹쳐 나온 상황을 모두 잡는다 (예: 키가 깃허브에 올라감)
  var hints = [["github", /깃|github/i], ["ai", /AI|GPT|지피티|챗지피티|클로드|claude|제미나이|gemini/i],
    ["db", /시트|DB|데이터베이스|supabase|firebase|수파베이스|파이어베이스/i], ["key", /키|암호|토큰|비밀번호/],
    ["webapp", /배포|웹앱|사이트|페이지|vercel|pages/i]];
  var types = hints.filter(function (h) { return h[1].test(value); }).map(function (h) { return h[0]; });
  if (/학생이.*(입력|적었|썼)/.test(value)) types = ["student_ai"].concat(types.filter(function (t) { return t !== "ai"; }));
  if (!types.length && topic.id !== "g_common") types = [topic.id.slice(2)];
  var keyOnly = types.length === 1 && types[0] === "key";
  var info = keyOnly ? "secret" : types.indexOf("key") !== -1 ? "both" : "pii";
  return incidentAnswer(types, info, []);
}

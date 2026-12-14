const $ = selector => document.querySelector(selector);
const main = $('#main');
const topics = [...INTRO_GUIDE_SECTIONS, ...GUIDE_SECTIONS];
// 챗봇이 직접 입력한 질문의 주제를 찾을 때 쓴다(chat-answers.js의 freeAnswer).
const questions = {
  ig_judge:'직접 만든 앱도 학운위 심의가 필요한가요?',
  ig_cloud:'구글 시트나 AI에 학생 정보를 보내도 되나요?',
  ig_doc:'개인정보 처리방침은 어떻게 쓰나요?',
  ig_council:'심의 서류와 학부모 동의는 어떻게 준비하나요?',
  ig_edzip:'다른 학교와 공유하려면 에듀집에 등록해야 하나요?',
  ig_close:'수업이 끝나면 어떤 기록을 지워야 하나요?',
  g_common:'개인정보 유출이 의심돼요. 무엇부터 할까요?',
  g_school_flow:'학교에 알린 뒤 통지와 신고는 어떻게 하나요?',
  g_github:'GitHub에 비공개 파일을 올렸어요.',
  g_ai:'생성형 AI에 학생 자료를 입력했어요.',
  g_webapp:'학생 정보가 담긴 웹앱을 공개했어요.',
  g_db:'구글 시트나 데이터베이스가 전체 공개됐어요.',
  g_key:'API 키나 데이터베이스 암호가 노출됐어요.'
};
const seoul = 'docs/서울특별시교육청 개인정보 유출등 사고 대응 매뉴얼(2026. 6. 개정).pdf';
const national = 'docs/개인정보 유출등 대응 안내서(2026.9.).pdf';
// 예전 주소로 들어와도 새 화면의 같은 내용으로 보낸다.
const OLD_ROUTES = {
  ig_judge:'intro/judge', ig_cloud:'intro/outside', ig_doc:'intro/privacy', ig_council:'intro/council',
  ig_edzip:'intro/edzip', ig_close:'intro/close', chat:'intro', group0:'intro', guides:'home', laws:'home',
  g_common:'incident/now', g_school_flow:'incident/school', g_github:'incident/types', g_ai:'incident/types',
  g_webapp:'incident/types', g_db:'incident/types', g_key:'incident/types', group1:'incident'
};
const external = ([text,url]) => '<a class="link-chip" target="_blank" rel="noopener" href="'+esc(url)+'">'+esc(text)+' ↗</a>';
function fold(title,body,open=false){
  return '<details'+(open?' open':'')+'><summary>'+title+'</summary><div class="inside">'+body+'</div></details>';
}
function trackCard(id){
  const T=TRACKS[id];
  const isInc=id==='incident';
  const desc=isInc
    ? '<ol class="home-now">'+['공개부터 막기','담당자 즉시 보고','증적 남기기'].map((s,i)=>'<li><i>'+(i+1)+'</i>'+s+'</li>').join('')+'</ol>'
    : '<p class="home-desc">학운위 심의(4단계)부터 개인정보 동의·처리방침·사용 종료(7단계)까지 한 번에 확인해요.</p>';
  return '<a class="home-track home-'+id+'" href="#'+id+'"><p class="track-label">'+esc(T.label)+'</p>'+
    '<h2>'+esc(T.title)+'</h2>'+desc+
    '<span class="home-go">'+(isInc?'사고 대응 바로 들어가기':'학교 도입 바로 들어가기')+' →</span></a>';
}
const PROMPT_HARNESS='https://github.com/actafoo/teacher-dev-harness 에서 지침(AGENTS.md·CLAUDE.md·GEMINI.md), .gitignore, scripts/check_before_share.py를 이 폴더에 내려받아 적용해 줘. 적용 끝나면 내 수업·업무 도구 만들기를 안내해 줘.';
const PROMPT_SKILL='https://github.com/actafoo/teacher-app-docs 스킬을 설치하고, 이 프로젝트 코드를 확인해서 이용약관·개인정보 처리방침·안내(푸터/정보 화면)를 앱에 반영하고 학부모 동의서와 에듀집 체크리스트(.hwpx)까지 만들어 줘.';
function home(){
  return '<section class="home-head"><p class="eyebrow">교사 개발자 가이드북 현장 도우미</p>'+
    '<h1>직접 만든 앱, <b>학교에 들이기 전</b>과 <b class="red">사고가 났을 때</b></h1>'+
    '<p>두 가지를 다뤄요. 지금 필요한 쪽을 고르세요. 두 화면 모두 옆에 챗봇이 있어요.</p></section>'+
    '<div class="home-tracks">'+trackCard('intro')+trackCard('incident')+'</div>'+
    '<div class="heading strip"><h2>AI 코딩 도구용 지침 · 스킬</h2><a href="#library">자료실 열기 ›</a></div>'+
    '<div class="tool-strip">'+
      '<div class="tool-mini tool-dark"><span class="tool-badge">01 STARTER HARNESS</span><strong>개발 시작할 때 · 스타터 하네스</strong><p>AI 코딩 도구에 한 줄만 붙여 넣으면 개인정보·보안 규칙과 업무시스템(NEIS·에듀파인) 보호가 자동 적용돼요.</p><div class="tool-actions"><a class="tool-btn" href="#library">사용법 보기 →</a><a class="tool-sub" target="_blank" rel="noopener" href="https://github.com/actafoo/teacher-dev-harness">GitHub ↗</a></div></div>'+
      '<div class="tool-mini tool-lilac"><span class="tool-badge">02 DOC SKILL</span><strong>서류 만들 때 · 서류 생성 스킬</strong><p>약관·처리방침·푸터/정보 화면 반영부터 학부모 동의서·에듀집 공식 체크리스트(.hwpx)까지 한 번에 만들어요.</p><div class="tool-actions"><a class="tool-btn" href="#library">사용법 보기 →</a><a class="tool-sub" target="_blank" rel="noopener" href="https://github.com/actafoo/teacher-app-docs">GitHub ↗</a></div></div>'+
    '</div>'+
    '<div class="heading strip"><h2>한 장 정리</h2><a href="#sheets">8장 모두 보기 ›</a></div>'+gallery([0,2,4,6]);
}
function gallery(indices){
  return '<div class="gallery">'+indices.map(i=>{
    const [,title,image,description]=sheets[i];
    return '<button data-sheet="'+i+'"><strong>'+title+'</strong><span>'+description+'</span><div class="preview-thumb"><img src="'+image+'" alt="" loading="lazy"></div></button>';
  }).join('')+'</div>';
}
function preview(i){
  const [id,title,path,sub,rows,tip]=sheets[i];
  $('#paper').innerHTML='<img alt="'+[title,sub,...rows.flat(),tip].join(' ')+'" src="'+path+'">';
  $('.tools').innerHTML='<a href="#'+(OLD_ROUTES[id]||'home')+'">관련 안내</a><a href="'+path+'" download="'+title.replace(/[?]/g,'')+'.png">PNG 저장 ↓</a><button id="close">닫기 ×</button>';
  $('#reader').showModal();
  $('#reader').scrollTop=0;
}
// 자료명, 형식, 파일 경로 또는 URL. 전자책, MCP, 스킬도 같은 순서로 추가합니다.
const resources=[
  ['교사 개발자 스타터 하네스 전체 묶음 (지침 3종 · 안전 점검 · 템플릿)','ZIP','docs/01_스타터_하네스.zip'],
  ['서류 생성 스킬 · teacher-app-docs (푸터 · 약관 · 처리방침 · 동의서 HWPX · 체크리스트)','ZIP','docs/04_서류생성_스킬.zip'],
  ...['AGENTS','CLAUDE','GEMINI'].map(name=>['개발 도구용 시작 지침 · '+name+'.md','MD','docs/starter/'+name+'.md']),
  ['서류 생성 스킬 설명서 · SKILL.md','MD','docs/skill/SKILL.md'],
  ['개인정보 유출 대응 근거자료','MD','docs/개인정보 유출 대응 근거자료.md'],
  ['서울시교육청 사고 대응 매뉴얼 · 2026. 6.','PDF',seoul],
  ['개인정보보호위원회 유출등 대응 안내서 · 2026. 9.','PDF',national]
];
function library(){
  const pHarness=PROMPT_HARNESS;
  const pSkill=PROMPT_SKILL;
  const hero='<div class="lib-tools">'+
    '<section class="lib-tool lib-dark">'+
      '<span class="tool-badge">01 STARTER HARNESS</span>'+
      '<h2>개발 시작할 때 · 스타터 하네스</h2>'+
      '<p>웹앱·설치형 프로그램·크롬 확장 등 새 프로젝트에서 Claude · Codex · Gemini가 개인정보·보안 규칙과 업무시스템(NEIS·에듀파인) 보호를 자동으로 지키게 하는 시작 꾸러미예요.</p>'+
      '<ol class="lib-steps"><li>아래 <strong>프롬프트 복사</strong>를 눌러요.</li><li>AI 코딩 도구에서 새 폴더를 열고 <strong>그대로 붙여 넣으면 끝</strong>이에요 (ZIP을 따로 풀지 않아도 돼요).</li></ol>'+
      '<div class="lib-prompt-box"><p class="lib-prompt-text">'+esc(pHarness)+'</p><button type="button" class="copy-btn" data-copy="'+esc(pHarness)+'">프롬프트 복사</button></div>'+
      '<p class="lib-note">AI가 지침을 내려받은 뒤 2~3가지만 물어보고, 안전 설계와 배포 전 키·명단 점검까지 알아서 처리해요.</p>'+
      '<div class="tool-actions"><a class="tool-btn" download href="docs/01_스타터_하네스.zip">오프라인 ZIP ↓</a><a class="tool-sub" target="_blank" rel="noopener" href="https://github.com/actafoo/teacher-dev-harness">GitHub 저장소 ↗</a><a class="tool-sub" download href="docs/starter/AGENTS.md">AGENTS.md만 받기</a></div>'+
    '</section>'+
    '<section class="lib-tool lib-lilac">'+
      '<span class="tool-badge">02 DOC SKILL</span>'+
      '<h2>서류 만들 때 · 서류 생성 스킬</h2>'+
      '<p>웹앱·설치형·크롬 확장 폴더에서 AI에게 한 줄만 붙여 넣으면 <strong>이용약관 · 개인정보 처리방침 · 푸터/정보 화면 · 학부모 동의서(.hwpx) · 에듀집 공식 체크리스트(.hwpx)</strong> 9개 파일을 만들고 앱에도 반영해요.</p>'+
      '<ol class="lib-steps"><li>아래 <strong>프롬프트 복사</strong>를 눌러요.</li><li>만든 프로젝트 폴더의 AI 코딩 도구에 <strong>그대로 붙여 넣으면 끝</strong>이에요.</li></ol>'+
      '<div class="lib-prompt-box"><p class="lib-prompt-text">'+esc(pSkill)+'</p><button type="button" class="copy-btn" data-copy="'+esc(pSkill)+'">프롬프트 복사</button></div>'+
      '<p class="lib-note">웹앱은 하단 푸터, 설치형은 설정·정보 화면, 크롬 확장은 옵션 화면·스토어 URL에 맞춰 자동 반영하고, 한글 파일(<code>.hwpx</code>) 2종은 제출용 폴더에 따로 저장해요.</p>'+
      '<div class="tool-actions"><a class="tool-btn" download href="docs/04_서류생성_스킬.zip">오프라인 ZIP ↓</a><a class="tool-sub" target="_blank" rel="noopener" href="https://github.com/actafoo/teacher-app-docs">GitHub 저장소 ↗</a><a class="tool-sub" download href="docs/skill/SKILL.md">SKILL.md 보기</a></div>'+
    '</section>'+
  '</div>'+
  '<div class="heading strip"><h2>전체 파일 · 공식 참고 자료</h2></div>';
  return hero+resources.map(([name,type,url])=>'<a class="row" '+(['MD','ZIP','SKILL'].includes(type)?'download':'target="_blank" rel="noopener"')+' href="'+esc(url)+'"><small>'+esc(type)+'</small>'+esc(name)+' '+(['MD','ZIP','SKILL'].includes(type)?'↓':'↗')+'</a>').join('');
}
function matches(query){
  const priority=[
    [/조치확인서|신고|통지|72시간|공문/,'g_school_flow'],
    [/유출|노출|올렸|열렸|넣었|입력했|공개됐|공개했|보냈|실수/i,
      /시트|DB|데이터베이스/i.test(query)?'g_db':/키|암호/.test(query)?'g_key':/AI|챗지피티|지피티|GPT|클로드|제미나이/i.test(query)?'g_ai':/깃|github/i.test(query)?'g_github':/앱|배포/.test(query)?'g_webapp':'g_common'],
    [/동의서|학부모|법정대리인/,'ig_council'],
    [/에듀집|타교/,'ig_edzip'],
    [/처리방침|체크리스트/,'ig_doc'],
    [/파기|종료/,'ig_close'],
    [/심의 대상|학운위|심의가/,'ig_judge'],
    [/키|암호/,'g_key'],
    [/위탁|국외|호스팅/,'ig_cloud']
  ].find(([pattern])=>pattern.test(query))?.[1];
  const words=query.toLowerCase().replace(/개인 정보/g,'개인정보').split(/[\s?.,]+/).filter(Boolean);
  const aliases={g_common:'사고 노출 유출',g_school_flow:'통지 신고 공문 72시간 1주일',ig_council:'동의서 심의 서류 학부모',ig_judge:'학운위 심의 대상 무료',g_ai:'챗지피티 chatgpt 생성형 업로드 입력',g_db:'구글시트 공유권한',g_key:'키 암호 비밀번호'};
  return topics.map(t=>{
    const title=(questions[t.id]+' '+t.nav+' '+(aliases[t.id]||'')).toLowerCase();
    const content=(JSON.stringify(t)+(t.render?.()||'').replace(/<[^>]+>/g,'')).toLowerCase();
    let score=t.id===priority?100:0;
    for(const word of words){
      const stem=word.replace(/(에는|에서|으로|하고|해요|했어요|인가요|이랑|를|을|에|가|는|은|도|이)$/,'')||word;
      if(title.includes(stem))score+=5;
      else if(content.includes(stem))score+=1;
    }
    return {t,score};
  }).filter(item=>item.score).sort((a,b)=>b.score-a.score).map(item=>item.t);
}
function render(){
  $('#reader').close();
  const route=decodeURIComponent(location.hash.slice(1))||'home';
  if(OLD_ROUTES[route]){ location.replace('#'+OLD_ROUTES[route]); return; }
  const [page,sec]=route.split('/');
  document.querySelectorAll('header nav a').forEach(a=>{
    const active=a.hash==='#'+page;
    a.classList.toggle('selected',active);
    if(active) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
  });
  document.body.classList.remove('chat-open');
  if(TRACKS[page]){
    if(main.dataset.page!==page){
      main.innerHTML=trackPage(page);
      main.dataset.page=page;
      trackBind(page);
    }
    document.title=TRACKS[page].label+' · 교사 개발자 가이드북';
    trackScroll(sec,page);
    return;
  }
  main.dataset.page=page;
  const pages={sheets:'한 장 정리',library:'자료실'};
  const title=pages[page];
  let content='';
  if(page==='sheets')content='<section class="sheet-set"><h2>학교 도입·심의</h2>'+gallery([0,1,2,3])+'</section>'+
    '<section class="sheet-set"><h2>유출 사고 대응</h2>'+gallery([4,5,6,7])+'</section>'+fold('이전 종합 정리 4장',[
    '01_도입_심의대상과_외부전송','02_도입_학운위4단계와_동의파기',
    '03_사고대응_초동30분과_5대유형','04_사고대응_보고이후_학교전체절차'
  ].map(name=>external([name.slice(3).replaceAll('_',' '),'assets/sheets/'+name+'.png'])).join(''));
  else if(page==='library')content=library();
  main.innerHTML=title?'<a class="back" href="#home">← 처음으로</a><h1>'+title+'</h1>'+content:home();
  document.title=(title||'현장 도우미')+' · 교사 개발자 가이드북';
  window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
  if(e.target.matches('#paper>img'))e.target.classList.toggle('large');
  const button=e.target.closest('button');
  if(button?.dataset.copy!==undefined){
    const txt=button.dataset.copy;
    const done=()=>{button.textContent='복사됨 ✓';button.classList.add('copied');setTimeout(()=>{button.textContent='프롬프트 복사';button.classList.remove('copied');},1800);};
    if(navigator.clipboard?.writeText){navigator.clipboard.writeText(txt).then(done).catch(()=>{const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();done();});}
    else{const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();done();}
    return;
  }
  if(button?.dataset.sheet!==undefined)preview(Number(button.dataset.sheet));
  if(button?.id==='close'||e.target===$('#reader'))$('#reader').close();
});
window.onhashchange=render;
render();

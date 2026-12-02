const sheetKinds = {
  compare: '두 생각 비교하기', storyboard: '장면 그리기', map: '관계 연결하기',
  choice: '고르고 이유 쓰기', design: '아이디어 그리기', evidence: '단서 모으기',
  comic4: '네 컷 만화', reading: '읽고 쓰기', poster: '포스터 그리기', sequel: '뒷이야기 쓰기'
};

const workingHints = {
  compare: '두 칸에서 달라진 곳에 밑줄을 그어도 좋아요.',
  storyboard: '먼저 일어난 일부터 그림에 작은 번호를 붙여 봐요.',
  map: '이어지는 두 곳이나 두 생각을 선으로 이어요.',
  choice: '내가 고른 것 옆에 별을 그려요.',
  design: '네 생각이 잘 보이는 곳을 화살표로 짚어 봐요.',
  evidence: '영화에서 직접 본 것에 동그라미를 쳐 봐요.',
  comic4: '첫 칸은 일이 시작되는 순간이에요. 말풍선은 짧아도 좋아요.',
  reading: '글에서 답을 찾았다면 그 말에 밑줄을 그어 봐요.',
  poster: '가장 전하고 싶은 말은 크게 써도 좋아요.',
  sequel: '영화가 끝난 자리에서 딱 한 장면만 더 떠올려요.'
};

function sheetText(value) {
  return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[ch]));
}

function studentSheet(film, edits = {}) {
  const a = worksheetActivities[film.id];
  const safe = sheetText;
  const young = film.grades.some(g => g === '1' || g === '2');
  const subjects = [...new Set(film.codes.map(code => standards[code].subject))].join(' · ');
  const title = edits.title === film.title + ' 감상 활동지' ? film.title : edits.title || film.title;
  const phase = (label, question) => `<section class="ws-question"><h3>${label}</h3><p>${safe(question)}</p><div class="ws-answer" aria-hidden="true"></div></section>`;
  return `<div class="ws ws-${a.format}${young ? ' ws-young' : ''}${a.workshop ? ' ws-workshop' : ''}">
    <header class="ws-ticket"><div class="ws-heading"><p class="ws-edition">교실극장 <span>감상 활동지</span></p><h1>${safe(title)}</h1><p class="ws-meta">${safe(film.gradeLabel)} · ${safe(subjects)}</p></div>
    <div class="ws-still"><img src="assets/${safe(film.id)}.webp" alt=""></div></header>
    <div class="ws-name"><span>날짜</span><i></i><span>반</span><i></i><span>이름</span><i></i></div>
    <div class="ws-goal"><b>배움 목표</b><p>${safe(edits.goal || film.goal)}</p></div>
    <div class="ws-pair">${phase('감상 전', edits.before || a.opening)}${phase('감상 중', edits.during || a.observe)}</div>
    <section class="ws-project"><div class="ws-project-head"><span>감상 후</span><b>${safe(sheetKinds[a.format])}</b></div>
    <h2>${safe(a.output)}</h2>${a.reading ? `<aside class="ws-passage" aria-label="읽을거리">${safe(a.reading)}</aside>` : ''}<p>${safe(edits.after || a.create)}</p>
    ${edits.after && edits.after !== a.create ? '' : '<small class="ws-hint">' + safe(workingHints[a.format]) + '</small>'}
    <div class="ws-slots">${a.labels.map((label,i) => `<div class="ws-slot"><b><em>${i+1}</em>${safe(label)}</b></div>`).join('')}</div></section>
    <div class="ws-check"><b>□ 스스로 확인</b><p>${safe(a.check)}</p></div>
    <footer class="ws-foot"><strong>${safe(a.value)}</strong><span>2022 개정 · ${safe(film.codes.join(' · '))}</span></footer></div>`;
}

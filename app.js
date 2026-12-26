(() => {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') !== 'true';
      menuToggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('nav-open', open);
      const plus = menuToggle.querySelector('span');
      if (plus) plus.textContent = open ? '−' : '＋';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('nav-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      const plus = menuToggle.querySelector('span');
      if (plus) plus.textContent = '＋';
    }));
  }

  // The static site never submits candidate data to a server.
  const personaForm = document.getElementById('persona-form');
  const servineFields = document.getElementById('servine-fields');
  const nevrenFields = document.getElementById('nevren-fields');
  const speciesRadios = personaForm ? personaForm.querySelectorAll('input[name="species"]') : [];
  function updateSpeciesFields() {
    if (!personaForm) return;
    const species = personaForm.querySelector('input[name="species"]:checked')?.value || '세르바인';
    if (servineFields) servineFields.hidden = species !== '세르바인';
    if (nevrenFields) nevrenFields.hidden = species !== '네브렌';
  }
  speciesRadios.forEach(radio => radio.addEventListener('change', updateSpeciesFields));
  updateSpeciesFields();

  if (personaForm) {
    personaForm.addEventListener('submit', event => {
      event.preventDefault();
      if (!personaForm.reportValidity()) return;
      const data = new FormData(personaForm);
      const get = key => String(data.get(key) || '').trim();
      const name = get('name');
      const species = get('species') || '세르바인';
      const lines = [
        `【아시윈 아카데미 / 후보자 등록 프로필】`,
        `이름: ${name}`,
        `나이: ${get('age') || '미기재'}`,
        `성별: ${get('gender') || '미기재'}`,
        `대명사 / 호칭: ${get('pronouns') || '미기재'}`,
        `종족: ${species}`
      ];
      if (species === '세르바인') {
        lines.push(`마법 티어: ${get('tier') || '비공개 / 미기재'}`);
        lines.push(`마법 종류 / 특성: ${get('magic') || '미기재'}`);
      } else {
        lines.push(`입학 특기 / 선발 사유: ${get('specialty') || '미기재'}`);
      }
      lines.push(
        `희망 기숙사: ${get('house') || '미정'}`,
        `입학 경로: ${get('admission') || '미기재'}`,
        `배경과 기존 관계: ${get('background') || '미기재'}`,
        `아시윈에 오게 된 이유: ${get('motivation') || '미기재'}`,
        `성격: ${get('personality') || '미기재'}`,
        `외모: ${get('appearance') || '미기재'}`,
        `복장 / 소지품: ${get('clothing') || '미기재'}`,
        `목표와 욕망: ${get('goals') || '미기재'}`,
        `비밀 / 약점: ${get('secret') || '미기재'}`,
        `기타 설정 / 플레이 희망 사항: ${get('notes') || '미기재'}`,
        '',
        '※ 후보자 설정 초안. 실제 등록 데이터베이스에는 저장되지 않음.'
      );
      const output = document.getElementById('profile-output');
      const profileText = document.getElementById('profile-text');
      if (profileText) profileText.textContent = lines.join('\n');
      if (output) {
        output.hidden = false;
        output.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      const status = document.getElementById('copy-status');
      if (status) status.textContent = '프로필 초안이 생성되었습니다. 내용을 복사해 보관하세요.';
    });
  }

  const copyButton = document.getElementById('copy-profile');
  if (copyButton) {
    copyButton.addEventListener('click', async () => {
      const profileText = document.getElementById('profile-text');
      const status = document.getElementById('copy-status');
      if (!profileText) return;
      const text = profileText.textContent || '';
      try {
        await navigator.clipboard.writeText(text);
        if (status) status.textContent = '클립보드에 복사했습니다.';
      } catch (_) {
        const range = document.createRange();
        range.selectNodeContents(profileText);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        if (status) status.textContent = '자동 복사를 사용할 수 없어 텍스트를 선택했습니다. Ctrl+C로 복사하세요.';
      }
    });
  }

  // House quiz, five one-point questions. Ties resolve to the first house in the fixed order.
  const questions = Array.from(document.querySelectorAll('.test-question'));
  const nextButton = document.getElementById('test-next');
  const backButton = document.getElementById('test-back');
  const resultBox = document.getElementById('test-result');
  let currentQuestion = 0;
  const houseData = {
    anvil: { name: 'ANVIL / 앤빌', symbol: 'A', desc: '야망과 전략, 성취를 중시합니다. 목표가 분명하고 주도권을 잡는 데 익숙한 후보자에게 추천됩니다.' },
    ledger: { name: 'LEDGER / 레저', symbol: 'ϟ', desc: '창조와 변형, 도전을 중시합니다. 주어진 답에 만족하지 않고 다른 가능성을 시험하는 후보자에게 추천됩니다.' },
    veil: { name: 'VEIL / 베일', symbol: '✧', desc: '통찰과 기억, 이해를 중시합니다. 관찰과 연결을 통해 표면 아래의 원인을 찾는 후보자에게 추천됩니다.' },
    sceptre: { name: 'SCEPTRE / 셉터', symbol: '♢', desc: '의지와 책임, 질서를 중시합니다. 결정을 내리고 그 결과를 감당하는 후보자에게 추천됩니다.' }
  };
  function renderQuestion() {
    questions.forEach((question, index) => question.classList.toggle('active', index === currentQuestion));
    if (backButton) backButton.disabled = currentQuestion === 0;
    const label = document.getElementById('test-progress-label');
    const fill = document.getElementById('test-progress-fill');
    const message = document.getElementById('test-message');
    if (label) label.textContent = `QUESTION ${String(currentQuestion + 1).padStart(2, '0')} / ${String(questions.length).padStart(2, '0')}`;
    if (fill) fill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
    if (message) message.textContent = document.querySelector(`input[name="q${currentQuestion}"]:checked`) ? '응답이 기록되었습니다.' : '응답을 선택해 주세요.';
    if (nextButton) nextButton.innerHTML = currentQuestion === questions.length - 1 ? '결과 확인 <span>↗</span>' : '다음 질문 <span>→</span>';
    if (resultBox) resultBox.hidden = true;
  }
  if (questions.length && nextButton && backButton) {
    questions.forEach((question, index) => question.querySelectorAll('input[type="radio"]').forEach(input => input.addEventListener('change', () => {
      const message = document.getElementById('test-message');
      if (message) message.textContent = '응답이 기록되었습니다.';
    })));
    nextButton.addEventListener('click', () => {
      const selected = document.querySelector(`input[name="q${currentQuestion}"]:checked`);
      if (!selected) {
        const message = document.getElementById('test-message');
        if (message) message.textContent = '먼저 하나를 선택해 주세요.';
        questions[currentQuestion].classList.add('needs-answer');
        return;
      }
      questions[currentQuestion].classList.remove('needs-answer');
      if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        renderQuestion();
      } else {
        const tally = { anvil: 0, ledger: 0, veil: 0, sceptre: 0 };
        questions.forEach((_, i) => {
          const answer = document.querySelector(`input[name="q${i}"]:checked`);
          if (answer && Object.prototype.hasOwnProperty.call(tally, answer.value)) tally[answer.value]++;
        });
        const winner = Object.keys(tally).sort((a, b) => tally[b] - tally[a])[0];
        const result = houseData[winner];
        document.getElementById('result-symbol').textContent = result.symbol;
        document.getElementById('result-house').textContent = result.name;
        document.getElementById('result-description').textContent = result.desc;
        questions.forEach(question => question.classList.remove('active'));
        if (resultBox) resultBox.hidden = false;
        document.getElementById('test-progress-label').textContent = 'ASSESSMENT COMPLETE';
        document.getElementById('test-progress-fill').style.width = '100%';
        nextButton.hidden = true;
        backButton.hidden = true;
        document.getElementById('test-message').textContent = '분류가 완료되었습니다.';
      }
    });
    backButton.addEventListener('click', () => {
      if (currentQuestion > 0) currentQuestion--;
      renderQuestion();
    });
    const retry = document.getElementById('retry-test');
    if (retry) retry.addEventListener('click', () => {
      document.querySelectorAll('.test-question input[type="radio"]').forEach(input => input.checked = false);
      currentQuestion = 0;
      nextButton.hidden = false;
      backButton.hidden = false;
      renderQuestion();
      document.getElementById('house-test').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    renderQuestion();
  }

  // Image URLs can be inserted by setting data-image-url on each portrait element.
  document.querySelectorAll('[data-image-url]').forEach(slot => {
    const url = slot.getAttribute('data-image-url');
    if (url && /^https?:\/\//i.test(url)) {
      slot.style.backgroundImage = `linear-gradient(180deg, rgba(9,15,23,.04), rgba(9,15,23,.78)), url("${url.replace(/["\\]/g, '')}")`;
      // Character directory uses a landscape 4:3 frame; crop portrait artwork to fill it.
      slot.style.backgroundSize = '100% 100%, cover';
      slot.style.backgroundPosition = 'center center, center 24%';
      slot.style.backgroundRepeat = 'no-repeat, no-repeat';
      slot.classList.add('has-image');
    }
  });
})();

const SECONDARY_THRESHOLD = 2;
const LANG_STORAGE_KEY = 'retro-inspire-lang';

const state = {
  lang: localStorage.getItem(LANG_STORAGE_KEY) || 'en',
  screen: 'welcome',
  round1Index: 0,
  round1Answers: [],
  scores: { people: 0, process: 0, project: 0, tools: 0, product: 0 },
  primaryCategory: null,
  secondaryCategory: null,
  round2Answers: [],
  copyFeedback: '',
};

const app = document.getElementById('app');

function getLocale() {
  return LOCALES[state.lang] || LOCALES.en;
}

function ui() {
  return getLocale().ui;
}

function getCategories() {
  return getLocale().categories;
}

function getCategory(id) {
  return getCategories()[id];
}

function getRound1Questions() {
  return getLocale().round1;
}

function getRound2Questions() {
  return getLocale().round2[state.primaryCategory];
}

function getRatingLabel(rating) {
  return getLocale().ratingLabels[rating] || '';
}

function setLanguage(lang) {
  state.lang = lang;
  localStorage.setItem(LANG_STORAGE_KEY, lang);
  updatePageChrome();
  render();
}

function updatePageChrome() {
  const strings = ui();
  document.documentElement.lang = state.lang;
  document.title = strings.pageTitle;
  document.getElementById('page-title').textContent = strings.pageTitle;
  document.getElementById('page-subtitle').textContent = strings.pageSubtitle;

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === state.lang);
  });
}

function bindLangToggle() {
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.lang !== state.lang) {
        setLanguage(btn.dataset.lang);
      }
    });
  });
}

function resetState() {
  state.screen = 'welcome';
  state.round1Index = 0;
  state.round1Answers = [];
  state.scores = { people: 0, process: 0, project: 0, tools: 0, product: 0 };
  state.primaryCategory = null;
  state.secondaryCategory = null;
  state.round2Answers = [];
  state.copyFeedback = '';
}

function scoreRound1() {
  const scores = { people: 0, process: 0, project: 0, tools: 0, product: 0 };
  const questions = getRound1Questions();

  state.round1Answers.forEach((optionIndex, questionIndex) => {
    const option = questions[questionIndex].options[optionIndex];
    Object.entries(option.scores).forEach(([category, points]) => {
      scores[category] += points;
    });
  });

  state.scores = scores;

  const sorted = CATEGORY_ORDER
    .map((id) => ({ id, score: scores[id] }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.id.localeCompare(b.id);
    });

  state.primaryCategory = sorted[0].id;
  state.secondaryCategory =
    sorted[1] && sorted[0].score - sorted[1].score <= SECONDARY_THRESHOLD
      ? sorted[1].id
      : null;
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function createEmptyRound2Answers() {
  return getRound2Questions().map(() => ({ rating: null, note: '' }));
}

function formatStars(rating) {
  return `${'★'.repeat(rating)}${'☆'.repeat(5 - rating)} (${rating}/5)`;
}

function getRatedRound2Items() {
  const questions = getRound2Questions();
  return questions
    .map((question, index) => ({
      question,
      answer: state.round2Answers[index],
      index,
    }))
    .filter((item) => item.answer.rating !== null && item.answer.rating >= 1)
    .sort((a, b) => b.answer.rating - a.answer.rating);
}

function hasAnyRound2Rated() {
  return state.round2Answers.some((answer) => answer.rating !== null && answer.rating >= 1);
}

function buildSummary() {
  const strings = ui();
  const primary = getCategory(state.primaryCategory);
  const secondary = state.secondaryCategory ? getCategory(state.secondaryCategory) : null;
  const ratedItems = getRatedRound2Items();
  const priorities = ratedItems.filter((item) => item.answer.rating >= 3);

  let text = `${strings.summaryHeading(primary.label)}\n\n`;
  text += `${strings.primaryLens}: ${primary.label}`;
  if (secondary) {
    text += ` (${strings.secondary}: ${secondary.label})`;
  }
  text += '\n\n';
  text += `${strings.categoryInsight}:\n${primary.description}\n\n`;

  if (ratedItems.length === 0) {
    text += `${strings.noRatedIssues}\n\n`;
  } else {
    if (priorities.length > 0) {
      text += `${strings.topPrioritiesRated}:\n`;
      priorities.forEach((item, rank) => {
        text += `${rank + 1}. ${formatStars(item.answer.rating)} — ${item.question.text}\n`;
        if (item.answer.note.trim()) {
          text += `   ${item.answer.note.trim()}\n`;
        }
        text += '\n';
      });
    }

    text += `${strings.allRatedIssues}:\n`;
    ratedItems.forEach((item, rank) => {
      text += `${rank + 1}. ${formatStars(item.answer.rating)} — ${item.question.text}\n`;
      if (item.answer.note.trim()) {
        text += `   ${item.answer.note.trim()}\n`;
      }
      text += '\n';
    });
  }

  text += `${strings.suggestedTalkingPoint}:\n"${primary.talkingPoint}"`;

  return text;
}

async function copySummary() {
  const text = buildSummary();
  try {
    await navigator.clipboard.writeText(text);
    state.copyFeedback = ui().copied;
  } catch {
    state.copyFeedback = ui().copyFailed;
  }
  render();
}

function renderProgress(current, total, label) {
  const percent = total === 0 ? 0 : Math.round((current / total) * 100);
  return `
    <div class="progress-wrap">
      <span class="progress-label">${label} ${current} of ${total}</span>
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${percent}%"></div>
      </div>
    </div>
  `;
}

function renderWelcome() {
  const strings = ui();

  app.innerHTML = `
    <div class="question-card">
      <p class="subtitle">${strings.welcomeIntro}</p>
      <ul class="welcome-list">
        <li><strong>Round 1:</strong> ${strings.welcomeRound1}</li>
        <li><strong>Round 2:</strong> ${strings.welcomeRound2}</li>
        <li><strong>Summary:</strong> ${strings.welcomeSummary}</li>
      </ul>
      <div class="center-actions">
        <button type="button" id="start-btn">${strings.startRound1}</button>
      </div>
    </div>
  `;

  document.getElementById('start-btn').addEventListener('click', () => {
    state.screen = 'round1';
    render();
  });
}

function renderRound1() {
  const strings = ui();
  const questions = getRound1Questions();
  const question = questions[state.round1Index];

  const optionsHtml = question.options
    .map(
      (option, index) => `
        <button
          type="button"
          class="option-btn"
          data-index="${index}"
        >${option.text}</button>
      `,
    )
    .join('');

  app.innerHTML = `
    ${renderProgress(state.round1Index + 1, questions.length, strings.question)}
    <div class="question-card">
      <h2>${question.text}</h2>
      <div class="options">${optionsHtml}</div>
      <div class="nav-row">
        <button type="button" class="secondary" id="back-btn" ${state.round1Index === 0 ? 'disabled' : ''}>${strings.back}</button>
      </div>
    </div>
  `;

  app.querySelectorAll('.option-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.round1Answers[state.round1Index] = Number(btn.dataset.index);
      btn.classList.add('selected');

      setTimeout(() => {
        if (state.round1Index < questions.length - 1) {
          state.round1Index += 1;
          render();
        } else {
          scoreRound1();
          state.screen = 'result';
          render();
        }
      }, 250);
    });
  });

  const backBtn = document.getElementById('back-btn');
  if (backBtn && !backBtn.disabled) {
    backBtn.addEventListener('click', () => {
      state.round1Index -= 1;
      render();
    });
  }
}

function renderResult() {
  const strings = ui();
  const primary = getCategory(state.primaryCategory);
  const secondary = state.secondaryCategory ? getCategory(state.secondaryCategory) : null;
  const color = CATEGORY_COLORS[state.primaryCategory];

  app.innerHTML = `
    <div class="question-card">
      <h2>${strings.yourFocus}</h2>
      <div class="result-card">
        <span class="category-badge ${color}">${primary.label}</span>
        <p class="subtitle" style="color: var(--text-main); margin: 0;">${primary.description}</p>
        ${
          secondary
            ? `<p class="secondary-note">${strings.secondaryNote(primary.label, secondary.label)}</p>`
            : ''
        }
      </div>
      <div class="nav-row">
        <button type="button" class="secondary" id="back-btn">${strings.back}</button>
        <button type="button" id="continue-btn">${strings.continueRound2}</button>
      </div>
    </div>
  `;

  document.getElementById('back-btn').addEventListener('click', () => {
    state.screen = 'round1';
    state.round1Index = getRound1Questions().length - 1;
    render();
  });

  document.getElementById('continue-btn').addEventListener('click', () => {
    state.screen = 'round2';
    state.round2Answers = createEmptyRound2Answers();
    render();
  });
}

function renderStarRating(questionIndex, currentRating) {
  const strings = ui();

  return [1, 2, 3, 4, 5]
    .map(
      (value) => `
        <button
          type="button"
          class="star-btn${currentRating !== null && currentRating >= value ? ' active' : ''}"
          data-question="${questionIndex}"
          data-rating="${value}"
          aria-label="${strings.starAria(value)}"
        >★</button>
      `,
    )
    .join('');
}

function bindRound2Events() {
  app.querySelectorAll('.star-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const questionIndex = Number(btn.dataset.question);
      const rating = Number(btn.dataset.rating);
      const current = state.round2Answers[questionIndex].rating;

      state.round2Answers[questionIndex].rating = current === rating ? null : rating;
      renderRound2();
    });
  });

  app.querySelectorAll('.note-input').forEach((input) => {
    input.addEventListener('input', () => {
      const questionIndex = Number(input.dataset.question);
      state.round2Answers[questionIndex].note = input.value;
    });
  });
}

function renderRound2() {
  const strings = ui();
  const questions = getRound2Questions();
  const primary = getCategory(state.primaryCategory);
  const color = CATEGORY_COLORS[state.primaryCategory];
  const ratedCount = state.round2Answers.filter(
    (answer) => answer.rating !== null && answer.rating >= 1,
  ).length;
  const canProceed = hasAnyRound2Rated();

  const itemsHtml = questions
    .map((question, index) => {
      const answer = state.round2Answers[index];
      const ratingLabel =
        answer.rating !== null && answer.rating >= 1
          ? getRatingLabel(answer.rating)
          : strings.notRated;

      return `
        <div class="round2-item">
          <h3>${index + 1}. ${question.text}</h3>
          <p class="hint">${question.placeholder}</p>
          <div class="rating-block">
            <div class="rating-label-row">
              <p class="rating-prompt">${strings.ratingPrompt}</p>
              <span class="rating-value">${ratingLabel}</span>
            </div>
            <div class="star-rating" role="group" aria-label="${strings.ratingPrompt}">
              ${renderStarRating(index, answer.rating)}
            </div>
          </div>
          <input
            type="text"
            class="note-input"
            data-question="${index}"
            placeholder="${strings.notePlaceholder}"
            value="${escapeHtml(answer.note)}"
          >
        </div>
      `;
    })
    .join('');

  app.innerHTML = `
    ${renderProgress(ratedCount, questions.length, strings.rated)}
    <div class="question-card">
      <span class="category-badge ${color}">${primary.label} ${strings.focusSuffix}</span>
      <h2>${strings.rateTitle}</h2>
      <p class="subtitle" style="text-align: left; margin: 0;">${strings.rateIntro}</p>
      <div class="round2-list">${itemsHtml}</div>
      <p class="validation-hint">${
        canProceed ? strings.ratedCount(ratedCount, questions.length) : strings.rateAtLeastOne
      }</p>
      <div class="nav-row">
        <button type="button" class="secondary" id="back-btn">${strings.back}</button>
        <button type="button" id="next-btn" ${canProceed ? '' : 'disabled'}>${strings.viewSummary}</button>
      </div>
    </div>
  `;

  bindRound2Events();

  document.getElementById('back-btn').addEventListener('click', () => {
    state.screen = 'result';
    render();
  });

  const nextBtn = document.getElementById('next-btn');
  if (nextBtn && !nextBtn.disabled) {
    nextBtn.addEventListener('click', () => {
      state.screen = 'summary';
      render();
    });
  }
}

function renderSummary() {
  const strings = ui();
  const summaryText = escapeHtml(buildSummary());
  const priorities = getRatedRound2Items().filter((item) => item.answer.rating >= 3);

  const priorityHtml =
    priorities.length > 0
      ? `
        <div class="priority-list">
          <h2 style="font-size: 1rem; margin-bottom: 12px;">${strings.topPriorities}</h2>
          ${priorities
            .map(
              (item) => `
                <div class="priority-item">
                  <strong>${formatStars(item.answer.rating)}</strong> — ${item.question.text}
                  ${item.answer.note.trim() ? `<br><span class="hint">${escapeHtml(item.answer.note.trim())}</span>` : ''}
                </div>
              `,
            )
            .join('')}
        </div>
      `
      : '';

  app.innerHTML = `
    <div class="question-card">
      <h2>${strings.summaryTitle}</h2>
      <p class="subtitle">${strings.summaryIntro}</p>
      ${priorityHtml}
      <div class="summary-box">${summaryText}</div>
      <p class="copy-feedback">${state.copyFeedback}</p>
      <div class="nav-row">
        <button type="button" class="secondary" id="back-btn">${strings.back}</button>
        <button type="button" class="success" id="copy-btn">${strings.copySummary}</button>
        <button type="button" id="restart-btn">${strings.startOver}</button>
      </div>
    </div>
  `;

  document.getElementById('back-btn').addEventListener('click', () => {
    state.screen = 'round2';
    render();
  });

  document.getElementById('copy-btn').addEventListener('click', copySummary);
  document.getElementById('restart-btn').addEventListener('click', () => {
    resetState();
    render();
  });
}

function render() {
  switch (state.screen) {
    case 'welcome':
      renderWelcome();
      break;
    case 'round1':
      renderRound1();
      break;
    case 'result':
      renderResult();
      break;
    case 'round2':
      renderRound2();
      break;
    case 'summary':
      renderSummary();
      break;
    default:
      renderWelcome();
  }
}

bindLangToggle();
updatePageChrome();
render();

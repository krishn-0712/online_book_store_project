const state = {
  query: '',
  module: 'all',
  type: 'all',
  selectedArticleId: null
};

const byId = (id) => document.getElementById(id);
const moduleById = Object.fromEntries(IPROFIT_KB.modules.map((module) => [module.id, module]));
const articleById = Object.fromEntries(IPROFIT_KB.articles.map((article) => [article.id, article]));

function unique(values) {
  return [...new Set(values)].sort();
}

function normalize(value) {
  return String(value || '').toLowerCase();
}

function articleSearchText(article) {
  const module = moduleById[article.module];
  return normalize([
    article.id,
    article.title,
    article.summary,
    article.type,
    article.role,
    article.difficulty,
    module?.title,
    ...(article.keywords || [])
  ].join(' '));
}

function setHashForArticle(articleId) {
  if (articleId) {
    history.replaceState(null, '', `#article=${encodeURIComponent(articleId)}`);
  }
}

function readArticleFromHash() {
  const hash = window.location.hash.replace(/^#/, '');
  const params = new URLSearchParams(hash);
  return params.get('article');
}

function renderFilters() {
  const moduleSelect = byId('moduleFilter');
  const typeSelect = byId('typeFilter');

  moduleSelect.innerHTML = '<option value="all">All modules</option>' + IPROFIT_KB.modules
    .map((module) => `<option value="${module.id}">${module.title}</option>`)
    .join('');

  typeSelect.innerHTML = '<option value="all">All article types</option>' + unique(IPROFIT_KB.articles.map((article) => article.type))
    .map((type) => `<option value="${type}">${type}</option>`)
    .join('');
}

function renderStats() {
  byId('moduleCount').textContent = IPROFIT_KB.modules.length;
  byId('articleCount').textContent = IPROFIT_KB.articles.length;
  byId('processCount').textContent = IPROFIT_KB.processes.length;
  byId('competitorCount').textContent = IPROFIT_KB.competitors.length;
}

function renderSuggestions() {
  const suggestions = ['create invoice', 'stock mismatch', 'GST setup', 'approval workflow', 'API error', 'purchase order', 'payroll', 'dashboard'];
  byId('suggestions').innerHTML = suggestions
    .map((suggestion) => `<button class="suggestion-chip" type="button" data-suggestion="${suggestion}">${suggestion}</button>`)
    .join('');
}

function renderModules() {
  byId('modulesGrid').innerHTML = IPROFIT_KB.modules.map((module) => `
    <article class="module-card" tabindex="0" role="button" data-module-card="${module.id}">
      <div class="module-top">
        <span class="module-icon">${module.icon}</span>
        <div>
          <span class="badge ${module.priority === 'P0' ? '' : 'warn'}">${module.priority}</span>
          <h3>${module.title}</h3>
        </div>
      </div>
      <p>${module.description}</p>
      <div class="card-footer">
        <div class="tags">${module.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}</div>
        <span aria-hidden="true">→</span>
      </div>
    </article>
  `).join('');
}

function getFilteredArticles() {
  const query = normalize(state.query);
  return IPROFIT_KB.articles.filter((article) => {
    const matchesQuery = !query || articleSearchText(article).includes(query);
    const matchesModule = state.module === 'all' || article.module === state.module;
    const matchesType = state.type === 'all' || article.type === state.type;
    return matchesQuery && matchesModule && matchesType;
  });
}

function renderArticleList() {
  const articles = getFilteredArticles();
  const list = byId('articleList');
  byId('resultCount').textContent = articles.length;

  if (!articles.length) {
    list.innerHTML = '<div class="empty-state">No articles match this search. Try a module name, article ID, or common task such as invoice, stock, approval, or API.</div>';
    renderArticleDetail(null);
    return;
  }

  if (!state.selectedArticleId || !articles.some((article) => article.id === state.selectedArticleId)) {
    state.selectedArticleId = articles[0].id;
  }

  list.innerHTML = articles.map((article) => {
    const module = moduleById[article.module];
    const isActive = article.id === state.selectedArticleId;
    return `
      <article class="article-card ${isActive ? 'active' : ''}" tabindex="0" role="button" data-article-id="${article.id}">
        <div class="article-meta">
          <span class="article-id">${article.id}</span>
          <span>${module.title}</span>
          <span>${article.type}</span>
        </div>
        <h3>${article.title}</h3>
        <p>${article.summary}</p>
      </article>
    `;
  }).join('');

  renderArticleDetail(articleById[state.selectedArticleId]);
}

function renderArticleDetail(article) {
  const detail = byId('articleDetail');
  if (!article) {
    detail.innerHTML = `
      <span class="badge warn">No result</span>
      <h2>No article selected</h2>
      <p>Change your search or filters to view an article.</p>
    `;
    return;
  }

  const module = moduleById[article.module];
  detail.innerHTML = `
    <div class="article-meta">
      <span class="article-id">${article.id}</span>
      <span>${module.title}</span>
      <span>${article.type}</span>
      <span>${article.role}</span>
      <span>${article.difficulty}</span>
    </div>
    <h2>${article.title}</h2>
    <p>${article.summary}</p>
    <div class="tags">${article.keywords.slice(0, 6).map((keyword) => `<span class="tag">${keyword}</span>`).join('')}</div>

    <section class="article-section">
      <h3>Before you begin</h3>
      <p>Confirm your iProfit role has permission for ${module.title}. Make sure required master data, tax rules, accounts, and approvals are configured before posting live transactions.</p>
    </section>

    <section class="article-section">
      <h3>Steps</h3>
      <ol class="step-list">${article.steps.map((step) => `<li>${step}</li>`).join('')}</ol>
    </section>

    <section class="article-section">
      <h3>What happens next</h3>
      <p>${article.impact}</p>
    </section>

    <section class="article-section">
      <h3>Common mistakes</h3>
      <ul class="bullet-list">${article.mistakes.map((mistake) => `<li>${mistake}</li>`).join('')}</ul>
    </section>

    <section class="article-section">
      <h3>Troubleshooting</h3>
      <table class="trouble-table">
        <thead><tr><th>Symptom</th><th>Resolution</th></tr></thead>
        <tbody>${article.troubleshoot.map(([symptom, resolution]) => `<tr><td>${symptom}</td><td>${resolution}</td></tr>`).join('')}</tbody>
      </table>
    </section>

    <section class="article-section">
      <h3>Related links</h3>
      <div class="tags">
        ${article.related.map((id) => `<button class="suggestion-chip" type="button" data-related="${id}">${id}</button>`).join('')}
        <a class="suggestion-chip" href="${module.doc}" target="_blank" rel="noopener">Open module documentation</a>
      </div>
    </section>
  `;
  setHashForArticle(article.id);
}

function renderProcesses() {
  byId('processGrid').innerHTML = IPROFIT_KB.processes.map((process) => `
    <article class="path-card">
      <h3>${process.name}</h3>
      <p>${process.modules.join(' + ')}</p>
      <div class="path-steps">${process.steps.map((step) => `<span>${step}</span>`).join('')}</div>
    </article>
  `).join('');
}

function renderBenchmark() {
  byId('benchmarkBody').innerHTML = IPROFIT_KB.competitors.map(([source, pattern, advantage]) => `
    <tr><td><strong>${source}</strong></td><td>${pattern}</td><td>${advantage}</td></tr>
  `).join('');
}

function renderModulePreview(moduleId) {
  const module = moduleById[moduleId];
  if (!module) return;

  state.module = moduleId;
  byId('moduleFilter').value = moduleId;
  byId('articleSearch').value = '';
  state.query = '';
  byId('typeFilter').value = 'all';
  state.type = 'all';
  state.selectedArticleId = null;
  renderArticleList();
  document.querySelector('#articles').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function clearFilters() {
  state.query = '';
  state.module = 'all';
  state.type = 'all';
  state.selectedArticleId = null;
  byId('articleSearch').value = '';
  byId('moduleFilter').value = 'all';
  byId('typeFilter').value = 'all';
  renderArticleList();
}

function bindEvents() {
  byId('articleSearch').addEventListener('input', (event) => {
    state.query = event.target.value;
    state.selectedArticleId = null;
    renderArticleList();
  });

  byId('moduleFilter').addEventListener('change', (event) => {
    state.module = event.target.value;
    state.selectedArticleId = null;
    renderArticleList();
  });

  byId('typeFilter').addEventListener('change', (event) => {
    state.type = event.target.value;
    state.selectedArticleId = null;
    renderArticleList();
  });

  byId('clearFilters').addEventListener('click', clearFilters);

  byId('suggestions').addEventListener('click', (event) => {
    const suggestion = event.target.closest('[data-suggestion]');
    if (!suggestion) return;
    state.query = suggestion.dataset.suggestion;
    state.selectedArticleId = null;
    byId('articleSearch').value = state.query;
    renderArticleList();
    document.querySelector('#articles').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  byId('modulesGrid').addEventListener('click', (event) => {
    const card = event.target.closest('[data-module-card]');
    if (card) renderModulePreview(card.dataset.moduleCard);
  });

  byId('modulesGrid').addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const card = event.target.closest('[data-module-card]');
    if (card) {
      event.preventDefault();
      renderModulePreview(card.dataset.moduleCard);
    }
  });

  byId('articleList').addEventListener('click', (event) => {
    const card = event.target.closest('[data-article-id]');
    if (!card) return;
    state.selectedArticleId = card.dataset.articleId;
    renderArticleList();
  });

  byId('articleList').addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const card = event.target.closest('[data-article-id]');
    if (card) {
      event.preventDefault();
      state.selectedArticleId = card.dataset.articleId;
      renderArticleList();
    }
  });

  byId('articleDetail').addEventListener('click', (event) => {
    const related = event.target.closest('[data-related]');
    if (!related || !articleById[related.dataset.related]) return;
    state.selectedArticleId = related.dataset.related;
    state.query = '';
    state.module = 'all';
    state.type = 'all';
    byId('articleSearch').value = '';
    byId('moduleFilter').value = 'all';
    byId('typeFilter').value = 'all';
    renderArticleList();
  });

  byId('supportForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const subject = data.get('subject') || 'Support request';
    const module = data.get('module') || 'selected module';
    const ticketId = `IPF-${Math.floor(100000 + Math.random() * 899999)}`;
    byId('formMessage').textContent = `Prototype ticket ${ticketId} created for ${module}: ${subject}. In production this would route to support and suggest matching articles first.`;
    byId('formMessage').classList.add('visible');
    form.reset();
  });
}

function populateSupportModuleOptions() {
  const select = byId('supportModule');
  select.innerHTML = '<option value="">Select module</option>' + IPROFIT_KB.modules
    .map((module) => `<option value="${module.title}">${module.title}</option>`)
    .join('');
}

function init() {
  renderFilters();
  renderStats();
  renderSuggestions();
  renderModules();
  renderProcesses();
  renderBenchmark();
  populateSupportModuleOptions();
  bindEvents();

  const articleFromHash = readArticleFromHash();
  if (articleFromHash && articleById[articleFromHash]) {
    state.selectedArticleId = articleFromHash;
  }
  renderArticleList();
}

init();

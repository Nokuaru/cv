import { content } from './data.js';

let currentLang = 'es';
let activeWorkflowId = 'triage';

function renderNav(t) {
  const navLinks = document.getElementById('nav-links');
  navLinks.innerHTML = t.nav
    .map((item) => `<a href="${item.href}" class="hover:text-sky-400 transition">${item.label}</a>`)
    .join('');

  const navCvBtn = document.getElementById('nav-cv-btn');
  navCvBtn.href = t.cvFile;

  const btnEs = document.getElementById('btn-lang-es');
  const btnEn = document.getElementById('btn-lang-en');
  btnEs.className = `rounded-md px-2.5 py-1 transition ${currentLang === 'es' ? 'bg-sky-500 text-slate-950 font-semibold' : 'text-slate-400 hover:text-white'}`;
  btnEn.className = `rounded-md px-2.5 py-1 transition ${currentLang === 'en' ? 'bg-sky-500 text-slate-950 font-semibold' : 'text-slate-400 hover:text-white'}`;
}

function renderHero(t) {
  const hero = document.getElementById('hero');
  hero.innerHTML = `
    <div class="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 font-mono text-xs text-sky-300">
      <span class="h-1.5 w-1.5 rounded-full bg-sky-400"></span>
      ${t.hero.badge}
    </div>

    <h1 class="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
      ${t.hero.title}
    </h1>

    <p class="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300 sm:text-xl">
      ${t.hero.subtitle}
    </p>

    <p class="mt-3 font-mono text-xs text-slate-400 sm:text-sm">
      ${t.hero.location}
    </p>

    <div class="mt-8 flex flex-wrap items-center gap-3">
      <a href="${t.cvFile}" download class="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400">
        <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 16v-12m0 12l-4-4m4 4l4-4M4 20h16"/></svg>
        ${t.hero.ctaPrimary}
      </a>
      <a href="${t.cvAltFile}" download class="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white">
        ${t.hero.ctaSecondary}
      </a>
      <a href="https://linkedin.com/in/facundotomas" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-sky-500/60 hover:text-sky-300">
        LinkedIn
      </a>
      <a href="mailto:fntomas@gmail.com" class="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-emerald-500/60 hover:text-emerald-300">
        ${t.hero.ctaContact}
      </a>
    </div>
  `;
}

function renderAiWorkflows(t) {
  const section = document.getElementById('ai-workflows');
  const active = t.ai.workflows.find((w) => w.id === activeWorkflowId) || t.ai.workflows[0];

  section.innerHTML = `
    <div class="font-mono text-xs uppercase tracking-widest text-sky-400">${t.ai.eyebrow}</div>
    <h2 class="mt-2 text-2xl font-bold text-white sm:text-3xl">${t.ai.title}</h2>
    <p class="mt-3 max-w-3xl text-slate-300">${t.ai.description}</p>

    <div class="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-4" role="tablist">
      ${t.ai.workflows
        .map(
          (w) => `
        <button
          type="button"
          data-workflow-id="${w.id}"
          role="tab"
          aria-selected="${w.id === active.id}"
          class="workflow-tab rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-left text-sm font-medium text-slate-300 transition hover:border-slate-600 ${w.id === active.id ? 'tab-active' : ''}"
        >
          ${w.tab}
        </button>
      `
        )
        .join('')}
    </div>

    <div class="card-surface mt-5 rounded-2xl p-6 sm:p-8">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <span class="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
          ${active.badge}
        </span>
        <div class="flex flex-wrap gap-1.5">
          ${active.tags
            .map((tag) => `<span class="rounded-md bg-slate-800 px-2.5 py-0.5 font-mono text-xs text-slate-300">${tag}</span>`)
            .join('')}
        </div>
      </div>

      <h3 class="mt-4 text-xl font-bold text-white sm:text-2xl">${active.title}</h3>

      <div class="mt-6 grid gap-6 lg:grid-cols-3">
        <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div class="font-mono text-xs font-semibold uppercase tracking-wider text-rose-300">${t.ai.labels.problem}</div>
          <p class="mt-2 text-sm leading-relaxed text-slate-300">${active.problem}</p>
        </div>

        <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4 lg:col-span-2">
          <div class="font-mono text-xs font-semibold uppercase tracking-wider text-sky-300">${t.ai.labels.architecture}</div>
          <ol class="mt-3 space-y-2.5 text-sm text-slate-300">
            ${active.steps
              .map(
                (step, idx) => `
              <li class="flex gap-3">
                <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-500/15 font-mono text-xs font-semibold text-sky-300">${idx + 1}</span>
                <span>${step}</span>
              </li>
            `
              )
              .join('')}
          </ol>
        </div>
      </div>

      <div class="mt-5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 text-sm text-emerald-200">
        <span class="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">${t.ai.labels.impact}: </span>
        ${active.impact}
      </div>
    </div>
  `;

  section.querySelectorAll('.workflow-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeWorkflowId = btn.dataset.workflowId;
      renderAiWorkflows(t);
    });
  });
}

function renderProductImpact(t) {
  const section = document.getElementById('product-impact');
  section.innerHTML = `
    <div class="font-mono text-xs uppercase tracking-widest text-sky-400">${t.product.eyebrow}</div>
    <h2 class="mt-2 text-2xl font-bold text-white sm:text-3xl">${t.product.title}</h2>
    <p class="mt-3 max-w-3xl text-slate-300">${t.product.description}</p>

    <div class="mt-8 grid gap-4 md:grid-cols-3">
      ${t.product.cards
        .map(
          (card) => `
        <div class="card-surface rounded-2xl p-6">
          <h3 class="text-base font-bold text-white">${card.title}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-300">${card.text}</p>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

function renderExperience(t) {
  const section = document.getElementById('experience');
  section.innerHTML = `
    <div class="font-mono text-xs uppercase tracking-widest text-sky-400">${t.experience.eyebrow}</div>
    <h2 class="mt-2 text-2xl font-bold text-white sm:text-3xl">${t.experience.title}</h2>

    <div class="mt-8 space-y-5">
      ${t.experience.items
        .map(
          (item) => `
        <article class="card-surface rounded-2xl p-6">
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <h3 class="text-lg font-bold text-white">${item.role} <span class="text-sky-400">@ ${item.company}</span></h3>
            <span class="font-mono text-xs text-slate-400">${item.period}</span>
          </div>
          <ul class="mt-3 space-y-2 text-sm text-slate-300">
            ${item.highlights
              .map(
                (h) => `
              <li class="flex gap-2.5">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"></span>
                <span>${h}</span>
              </li>
            `
              )
              .join('')}
          </ul>
        </article>
      `
        )
        .join('')}
    </div>

    <div class="mt-6 rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
      <div class="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">${t.experience.beyond.title}</div>
      <p class="mt-1.5 text-sm leading-relaxed text-slate-300">${t.experience.beyond.text}</p>
    </div>
  `;
}

function renderStack(t) {
  const section = document.getElementById('stack');
  section.innerHTML = `
    <div class="font-mono text-xs uppercase tracking-widest text-sky-400">${t.stack.eyebrow}</div>
    <h2 class="mt-2 text-2xl font-bold text-white sm:text-3xl">${t.stack.title}</h2>

    <div class="mt-8 grid gap-4 md:grid-cols-3">
      ${t.stack.groups
        .map(
          (g) => `
        <div class="card-surface rounded-2xl p-5">
          <h3 class="font-mono text-sm font-semibold text-sky-300">${g.name}</h3>
          <div class="mt-3 flex flex-wrap gap-2">
            ${g.items
              .map((skill) => `<span class="rounded-lg border border-slate-700/80 bg-slate-950/70 px-2.5 py-1 text-xs text-slate-200">${skill}</span>`)
              .join('')}
          </div>
        </div>
      `
        )
        .join('')}
    </div>

    <div class="mt-6 grid gap-4 md:grid-cols-2">
      <div class="card-surface rounded-2xl p-5">
        <h3 class="font-mono text-sm font-semibold text-white">${t.stack.educationTitle}</h3>
        <ul class="mt-3 space-y-2 text-sm">
          ${t.stack.education
            .map(
              (edu) => `
            <li>
              <div class="font-medium text-slate-200">${edu.title}</div>
              <div class="font-mono text-xs text-slate-400">${edu.place}</div>
            </li>
          `
            )
            .join('')}
        </ul>
      </div>

      <div class="card-surface flex flex-col justify-center rounded-2xl p-5">
        <h3 class="font-mono text-sm font-semibold text-white">${t.stack.languagesTitle}</h3>
        <p class="mt-2 text-sm text-slate-300">${t.stack.languages}</p>
      </div>
    </div>
  `;
}

function renderFooter(t) {
  const footer = document.getElementById('contact');
  footer.innerHTML = `
    <div class="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center">
      <div>
        <h2 class="text-xl font-bold text-white">${t.footer.title}</h2>
        <p class="mt-1 text-sm text-slate-400">${t.footer.subtitle}</p>
      </div>
      <div class="flex flex-wrap items-center gap-3 text-sm">
        <a href="mailto:${t.footer.email}" class="rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-slate-200 transition hover:border-sky-500/60 hover:text-sky-300">${t.footer.email}</a>
        <a href="https://linkedin.com/in/facundotomas" target="_blank" rel="noopener noreferrer" class="rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-slate-200 transition hover:border-sky-500/60 hover:text-sky-300">${t.footer.linkedin}</a>
        <a href="./cv/Facundo_Tomas_CV_ES.pdf" download class="rounded-lg bg-slate-800 px-3.5 py-2 text-slate-200 transition hover:bg-slate-700">${t.footer.cvEs}</a>
        <a href="./cv/Facundo_Tomas_CV_EN.pdf" download class="rounded-lg bg-slate-800 px-3.5 py-2 text-slate-200 transition hover:bg-slate-700">${t.footer.cvEn}</a>
      </div>
    </div>
  `;
}

function renderAll() {
  const t = content[currentLang];
  document.documentElement.lang = currentLang;
  renderNav(t);
  renderHero(t);
  renderAiWorkflows(t);
  renderProductImpact(t);
  renderExperience(t);
  renderStack(t);
  renderFooter(t);
}

document.getElementById('btn-lang-es').addEventListener('click', () => {
  currentLang = 'es';
  renderAll();
});

document.getElementById('btn-lang-en').addEventListener('click', () => {
  currentLang = 'en';
  renderAll();
});

renderAll();

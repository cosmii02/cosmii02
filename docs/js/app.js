import { PORTFOLIO } from './data.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const escapeHtml = (str) =>
  String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

/* Toast */
let toastTimer = null;
function showToast(message) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2200);
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`Copied ${label}: ${text}`);
  } catch {
    const tmp = document.createElement('textarea');
    tmp.value = text;
    tmp.style.position = 'fixed';
    tmp.style.opacity = '0';
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand('copy');
    tmp.remove();
    showToast(`Copied ${label}: ${text}`);
  }
}

/* Theme */
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('cosmii-theme', theme);
  const meta = $('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'light' ? '#fafafa' : '#09090b');
  }
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(next);
  showToast(`Theme switched to ${next}`);
}

/* Render static sections */
function renderHero() {
  const { profile } = PORTFOLIO;
  $('#hero-status').textContent = `${profile.status} · ${profile.location}`;
  $('#hero-summary').textContent = profile.summary;
  $('#hero-bio').textContent = profile.bio;
  $('#footer-year').textContent = `© ${new Date().getFullYear()}`;

  const isMac = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);
  const shortcutText = isMac ? '⌘K' : 'Ctrl K';
  $('#cmd-shortcut').textContent = shortcutText;
  const footerKbd = $('.footer-hint kbd');
  if (footerKbd) footerKbd.textContent = shortcutText;
}

function renderExperience() {
  const root = $('#experience-list');
  root.innerHTML = PORTFOLIO.experience
    .map(
      (exp) => `
      <article class="exp-card" id="exp-${escapeHtml(exp.id)}">
        <div class="exp-meta">
          <span class="exp-period">${escapeHtml(exp.period)}</span>
          ${exp.current ? '<span class="badge-current">CURRENT</span>' : ''}
        </div>
        <div>
          <div class="exp-header">
            <h3 class="exp-company">${escapeHtml(exp.company)}</h3>
            <span class="exp-role">${escapeHtml(exp.role)}</span>
          </div>
          ${exp.subtitle ? `<div class="exp-subtitle">${escapeHtml(exp.subtitle)}</div>` : ''}
          <p class="exp-summary">${escapeHtml(exp.summary)}</p>
          <div class="tag-list">
            ${exp.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

let activeStackFilter = 'all';

function renderStackFilters() {
  const totalItems = PORTFOLIO.stackCategories.reduce((sum, c) => sum + c.items.length, 0);
  const tabs = [
    { id: 'all', label: 'All', count: totalItems },
    ...PORTFOLIO.stackCategories.map((c) => ({
      id: c.id,
      label: c.shortLabel || c.label,
      count: c.items.length,
    })),
  ];

  const bar = $('#stack-filters');
  bar.innerHTML = tabs
    .map(
      (tab) => `
      <button
        type="button"
        role="tab"
        aria-selected="${activeStackFilter === tab.id}"
        class="filter-btn ${activeStackFilter === tab.id ? 'is-active' : ''}"
        data-filter="${escapeHtml(tab.id)}"
      >
        <span>${escapeHtml(tab.label)}</span>
        <span class="filter-count">${tab.count}</span>
      </button>
    `
    )
    .join('');

  $$('.filter-btn', bar).forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStackFilter = btn.dataset.filter;
      renderStackFilters();
      renderStackGrid();
    });
  });
}

function renderStackGrid() {
  const grid = $('#stack-grid');
  const categories =
    activeStackFilter === 'all'
      ? PORTFOLIO.stackCategories
      : PORTFOLIO.stackCategories.filter((c) => c.id === activeStackFilter);

  grid.innerHTML = categories
    .map(
      (cat) => `
      <article class="stack-card" data-category="${escapeHtml(cat.id)}">
        <div class="stack-card-head">
          <h3 class="stack-card-title">${escapeHtml(cat.label)}</h3>
          <span class="stack-card-code">${escapeHtml(cat.code)}</span>
        </div>
        <p class="stack-card-desc">${escapeHtml(cat.description)}</p>
        <ul class="stack-items">
          ${cat.items
            .map(
              (item) => `
            <li class="stack-item">
              <span class="stack-item-name">${escapeHtml(item.name)}</span>
              <span class="stack-item-detail">${escapeHtml(item.detail)}</span>
            </li>
          `
            )
            .join('')}
        </ul>
      </article>
    `
    )
    .join('');
}

function renderProjects() {
  const grid = $('#projects-grid');
  grid.innerHTML = PORTFOLIO.projects
    .map(
      (proj) => `
      <a
        href="${escapeHtml(proj.url)}"
        target="_blank"
        rel="noopener noreferrer"
        class="project-card"
      >
        <div>
          <div class="project-top">
            <span class="project-repo">${escapeHtml(proj.repo)}</span>
            <svg class="project-arrow" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </div>
          <h3 class="project-name">${escapeHtml(proj.name)}</h3>
          <p class="project-summary">${escapeHtml(proj.summary)}</p>
        </div>
        <div class="project-footer">
          <span class="project-lang">
            <span class="lang-dot" aria-hidden="true"></span>
            <span>${escapeHtml(proj.language)}</span>
          </span>
          <div class="tag-list">
            ${proj.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
          </div>
        </div>
      </a>
    `
    )
    .join('');
}

function renderContact() {
  const { profile } = PORTFOLIO;
  const rows = [
    {
      label: 'email',
      display: profile.email,
      href: `mailto:${profile.email}`,
      copy: profile.email,
    },
    {
      label: 'github',
      display: 'github.com/cosmii02',
      href: profile.links.github,
      external: true,
    },
    {
      label: 'linkedin',
      display: 'linkedin.com/in/kenneth-tuisk',
      href: profile.links.linkedin,
      external: true,
    },
  ];

  const container = $('#contact-rows');
  container.innerHTML = rows
    .map(
      (row) => `
      <div class="endpoint-row">
        <span class="endpoint-label">${escapeHtml(row.label)}</span>
        <span class="endpoint-value">
          ${
            row.href
              ? `<a href="${escapeHtml(row.href)}" ${
                  row.external ? 'target="_blank" rel="noopener noreferrer"' : ''
                }>${escapeHtml(row.display)}</a>`
              : escapeHtml(row.display)
          }
        </span>
        ${
          row.copy
            ? `<button type="button" class="copy-mini" data-copy="${escapeHtml(row.copy)}" data-label="${escapeHtml(row.label)}">copy</button>`
            : ''
        }
      </div>
    `
    )
    .join('');

  $$('.copy-mini', container).forEach((btn) => {
    btn.addEventListener('click', () => copyText(btn.dataset.copy, btn.dataset.label));
  });
}

/* Interactive Terminal */
const terminalHistory = [];
let historyIndex = -1;

const TERMINAL_COMMANDS = [
  'help',
  'neofetch',
  'whoami',
  'experience',
  'stack',
  'projects',
  'contact',
  'theme',
  'open',
  'clear',
];

function appendTerminalEntry(command, htmlOutput) {
  const out = $('#terminal-output');
  const entry = document.createElement('div');
  entry.className = 'term-entry';
  entry.innerHTML = `
    <div class="term-cmd-line">
      <span class="term-prompt-mark">$</span>
      <span>${escapeHtml(command)}</span>
    </div>
    <div class="term-out">${htmlOutput}</div>
  `;
  out.appendChild(entry);
  out.scrollTop = out.scrollHeight;
}

function buildNeofetchHtml() {
  const entries = Object.entries(PORTFOLIO.profile.neofetch);
  return `<div class="term-kv">${entries
    .map(
      ([k, v]) =>
        `<span class="term-key">${escapeHtml(k)}</span><span class="term-val">${escapeHtml(v)}</span>`
    )
    .join('')}</div>`;
}

function runTerminalCommand(rawInput) {
  const trimmed = rawInput.trim();
  if (!trimmed) return;

  terminalHistory.push(trimmed);
  historyIndex = terminalHistory.length;

  const [cmdRaw, ...args] = trimmed.split(/\s+/);
  const cmd = cmdRaw.toLowerCase();
  const arg = args.join(' ').toLowerCase();

  switch (cmd) {
    case 'clear':
      $('#terminal-output').innerHTML = '';
      return;

    case 'help':
      appendTerminalEntry(
        trimmed,
        [
          '<span class="term-accent">Available commands:</span>',
          '  neofetch    System & profile summary',
          '  whoami      Quick identity readout',
          '  experience  Work history timeline',
          '  stack       Core infrastructure & software stack',
          '  projects    Public GitHub repositories',
          '  contact     Email & social endpoints',
          '  open &lt;key&gt;  Open github | linkedin | email',
          '  theme       Toggle dark/light theme',
          '  clear       Clear terminal output',
        ].join('\n')
      );
      return;

    case 'neofetch':
      appendTerminalEntry(trimmed, buildNeofetchHtml());
      return;

    case 'whoami':
      appendTerminalEntry(
        trimmed,
        `<span class="term-accent">${escapeHtml(PORTFOLIO.profile.name)}</span> (${escapeHtml(
          PORTFOLIO.profile.handle
        )})\n${escapeHtml(PORTFOLIO.profile.role)} — ${escapeHtml(PORTFOLIO.profile.location)}\n${escapeHtml(
          PORTFOLIO.profile.summary
        )}`
      );
      return;

    case 'experience':
    case 'exp':
      appendTerminalEntry(
        trimmed,
        PORTFOLIO.experience
          .map(
            (e) =>
              `<span class="term-accent">${escapeHtml(e.period.padEnd(15, ' '))}</span> ${escapeHtml(
                e.company
              )} <span class="term-muted">(${escapeHtml(e.role)})</span>`
          )
          .join('\n')
      );
      return;

    case 'stack':
    case 'skills':
      appendTerminalEntry(
        trimmed,
        PORTFOLIO.stackCategories
          .map(
            (c) =>
              `<span class="term-key">${escapeHtml(c.label)}:</span> ${escapeHtml(
                c.items.map((i) => i.name).join(', ')
              )}`
          )
          .join('\n')
      );
      return;

    case 'projects':
    case 'repos':
      appendTerminalEntry(
        trimmed,
        PORTFOLIO.projects
          .map(
            (p) =>
              `<span class="term-accent">${escapeHtml(p.name)}</span> <span class="term-muted">[${escapeHtml(
                p.language
              )}]</span>\n  ${escapeHtml(p.url)}`
          )
          .join('\n')
      );
      return;

    case 'contact':
      appendTerminalEntry(
        trimmed,
        [
          `<span class="term-key">email   </span> ${escapeHtml(PORTFOLIO.profile.email)}`,
          `<span class="term-key">github  </span> ${escapeHtml(PORTFOLIO.profile.links.github)}`,
          `<span class="term-key">linkedin</span> ${escapeHtml(PORTFOLIO.profile.links.linkedin)}`,
        ].join('\n')
      );
      return;

    case 'theme':
      toggleTheme();
      appendTerminalEntry(
        trimmed,
        `Switched theme to <span class="term-accent">${escapeHtml(
          document.documentElement.dataset.theme
        )}</span>.`
      );
      return;

    case 'open': {
      const targets = {
        github: PORTFOLIO.profile.links.github,
        linkedin: PORTFOLIO.profile.links.linkedin,
        email: `mailto:${PORTFOLIO.profile.email}`,
      };
      if (targets[arg]) {
        window.open(targets[arg], arg === 'email' ? '_self' : '_blank', 'noopener,noreferrer');
        appendTerminalEntry(trimmed, `Opening <span class="term-accent">${escapeHtml(targets[arg])}</span>...`);
      } else {
        appendTerminalEntry(
          trimmed,
          `<span class="term-warn">Usage:</span> open &lt;github | linkedin | email&gt;`
        );
      }
      return;
    }

    default:
      appendTerminalEntry(
        trimmed,
        `<span class="term-warn">zsh: command not found:</span> ${escapeHtml(
          cmd
        )}\nType <span class="term-accent">help</span> to list available commands.`
      );
  }
}

function initTerminal() {
  appendTerminalEntry('neofetch', buildNeofetchHtml());

  const form = $('#terminal-form');
  const input = $('#terminal-input');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    runTerminalCommand(input.value);
    input.value = '';
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex -= 1;
        input.value = terminalHistory[historyIndex] || '';
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < terminalHistory.length - 1) {
        historyIndex += 1;
        input.value = terminalHistory[historyIndex] || '';
      } else {
        historyIndex = terminalHistory.length;
        input.value = '';
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.value.trim().toLowerCase();
      if (!val) return;
      const match = TERMINAL_COMMANDS.find((c) => c.startsWith(val));
      if (match) input.value = match;
    }
  });

  $$('.terminal-chips .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      runTerminalCommand(chip.dataset.cmd);
      input.focus();
    });
  });

  $('#terminal-clear').addEventListener('click', () => {
    $('#terminal-output').innerHTML = '';
    input.focus();
  });
}

/* Command Palette */
let paletteItems = [];
let filteredPalette = [];
let selectedIndex = 0;

function buildPaletteIndex() {
  const items = [
    {
      title: 'Experience',
      sub: 'Career & Organizations',
      type: 'SECTION',
      action: () => jumpTo('#experience'),
    },
    {
      title: 'Technical Stack',
      sub: 'Fortinet, Kubernetes, Zabbix, MCP, Linux, MDM',
      type: 'SECTION',
      action: () => jumpTo('#stack'),
    },
    {
      title: 'Public Repositories',
      sub: 'Open-source GitHub projects',
      type: 'SECTION',
      action: () => jumpTo('#projects'),
    },
    {
      title: 'Contact',
      sub: 'Email, LinkedIn, GitHub',
      type: 'SECTION',
      action: () => jumpTo('#contact'),
    },
    {
      title: 'Copy email address',
      sub: PORTFOLIO.profile.email,
      type: 'ACTION',
      action: () => copyText(PORTFOLIO.profile.email, 'email'),
    },
    {
      title: 'Toggle dark / light theme',
      sub: 'Switch interface appearance',
      type: 'ACTION',
      action: () => toggleTheme(),
    },
    {
      title: 'Focus interactive terminal',
      sub: 'Run shell commands in hero terminal',
      type: 'ACTION',
      action: () => {
        jumpTo('#top');
        setTimeout(() => $('#terminal-input').focus(), 180);
      },
    },
  ];

  PORTFOLIO.experience.forEach((exp) => {
    items.push({
      title: exp.company,
      sub: `${exp.role} · ${exp.period}`,
      type: 'ROLE',
      keywords: exp.tags.join(' '),
      action: () => jumpTo(`#exp-${exp.id}`),
    });
  });

  PORTFOLIO.stackCategories.forEach((cat) => {
    cat.items.forEach((skill) => {
      items.push({
        title: skill.name,
        sub: `${cat.label} — ${skill.detail}`,
        type: 'STACK',
        action: () => {
          activeStackFilter = cat.id;
          renderStackFilters();
          renderStackGrid();
          jumpTo('#stack');
        },
      });
    });
  });

  PORTFOLIO.projects.forEach((proj) => {
    items.push({
      title: proj.name,
      sub: proj.summary,
      type: 'GITHUB',
      keywords: proj.tags.join(' '),
      action: () => window.open(proj.url, '_blank', 'noopener,noreferrer'),
    });
  });

  paletteItems = items;
}

function jumpTo(selector) {
  const el = $(selector);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function openPalette() {
  const backdrop = $('#palette-backdrop');
  const input = $('#palette-input');
  backdrop.hidden = false;
  input.value = '';
  selectedIndex = 0;
  filterPalette('');
  setTimeout(() => input.focus(), 10);
}

function closePalette() {
  $('#palette-backdrop').hidden = true;
}

function filterPalette(query) {
  const q = query.trim().toLowerCase();
  filteredPalette = !q
    ? paletteItems.slice(0, 12)
    : paletteItems.filter((item) => {
        const hay = `${item.title} ${item.sub} ${item.type} ${item.keywords || ''}`.toLowerCase();
        return hay.includes(q);
      });
  selectedIndex = 0;
  renderPaletteResults();
}

function renderPaletteResults() {
  const list = $('#palette-results');
  if (!filteredPalette.length) {
    list.innerHTML = '<div class="palette-empty">No matching sections, skills, or commands.</div>';
    return;
  }

  list.innerHTML = filteredPalette
    .map(
      (item, idx) => `
      <button
        type="button"
        role="option"
        aria-selected="${idx === selectedIndex}"
        class="palette-item ${idx === selectedIndex ? 'is-selected' : ''}"
        data-idx="${idx}"
      >
        <span class="palette-item-main">
          <span class="palette-item-title">${escapeHtml(item.title)}</span>
          <span class="palette-item-sub">${escapeHtml(item.sub)}</span>
        </span>
        <span class="palette-item-type">${escapeHtml(item.type)}</span>
      </button>
    `
    )
    .join('');

  $$('.palette-item', list).forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      const item = filteredPalette[idx];
      closePalette();
      if (item) item.action();
    });
  });
}

function initPalette() {
  buildPaletteIndex();

  const backdrop = $('#palette-backdrop');
  const input = $('#palette-input');

  $('#open-palette').addEventListener('click', openPalette);

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closePalette();
  });

  input.addEventListener('input', () => filterPalette(input.value));

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closePalette();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!filteredPalette.length) return;
      selectedIndex = (selectedIndex + 1) % filteredPalette.length;
      renderPaletteResults();
      const active = $('.palette-item.is-selected', $('#palette-results'));
      if (active) active.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!filteredPalette.length) return;
      selectedIndex = (selectedIndex - 1 + filteredPalette.length) % filteredPalette.length;
      renderPaletteResults();
      const active = $('.palette-item.is-selected', $('#palette-results'));
      if (active) active.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const item = filteredPalette[selectedIndex];
      if (item) {
        closePalette();
        item.action();
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop.hidden) openPalette();
      else closePalette();
    } else if (e.key === 'Escape' && !backdrop.hidden) {
      closePalette();
    }
  });
}

/* Scroll spy & mobile nav */
function initNavigation() {
  const links = $$('.site-nav .nav-link');
  const sections = links.map((l) => $(`#${l.dataset.section}`)).filter(Boolean);

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((l) => l.classList.toggle('is-active', l.dataset.section === entry.target.id));
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  const menuBtn = $('#mobile-menu-toggle');
  const mobileNav = $('#mobile-nav');

  menuBtn.addEventListener('click', () => {
    const nextOpen = mobileNav.hidden;
    mobileNav.hidden = !nextOpen;
    menuBtn.setAttribute('aria-expanded', String(nextOpen));
  });

  $$('.mobile-nav-link', mobileNav).forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* Bootstrap */
document.addEventListener('DOMContentLoaded', () => {
  renderHero();
  renderExperience();
  renderStackFilters();
  renderStackGrid();
  renderProjects();
  renderContact();
  initTerminal();
  initPalette();
  initNavigation();

  $('#theme-toggle').addEventListener('click', toggleTheme);
  $('#copy-email-hero').addEventListener('click', () =>
    copyText(PORTFOLIO.profile.email, 'email')
  );
});

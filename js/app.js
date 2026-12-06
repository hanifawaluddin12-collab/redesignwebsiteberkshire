/* ==========================================================================
   Berkshire Hathaway Inc. — Interactive Frontend Logic
   Navigation Drawer, Global Archive Search, Document Reader, Filters, Form Validation
   ========================================================================== */

const BERKSHIRE_DOCUMENTS = [
  {
    id: 'tribute-buffett',
    category: 'Leadership & Tribute',
    badge: 'IN MEMORIAM · 1930–2026',
    date: 'December 2026',
    title: 'Announcement of the Passing of Warren Buffett & Tribute from Greg Abel',
    summary: 'Official statement from CEO Greg Abel honoring Warren E. Buffett’s extraordinary six-decade stewardship of Berkshire Hathaway.',
    body: [
      'OMAHA, NE — Berkshire Hathaway Inc. announces with profound sorrow the passing of Warren E. Buffett, Chairman Emeritus and architect of modern Berkshire Hathaway.',
      'Chief Executive Officer Greg Abel shared: "Warren Buffett taught us that integrity, patient capital allocation, and decentralized trust in extraordinary managers are the bedrock of enduring value. Every Berkshire Hathaway shareholder, employee, and customer stands in the shade of the tree he planted more than sixty years ago."',
      'Berkshire Hathaway’s Board of Directors and leadership team remain steadfastly committed to the culture of transparency, fortress balance sheet strength, and owner-oriented principles that Warren Buffett established.'
    ],
    url: 'letters.html#tribute'
  },
  {
    id: 'archived-message-buffett',
    category: 'Leadership & Tribute',
    badge: 'ARCHIVED MESSAGE',
    date: 'September 2026',
    title: 'Archived: A Message from Warren Buffett',
    summary: 'Warren Buffett’s personal farewell message to Berkshire Hathaway shareholders upon transitioning to Chairman Emeritus.',
    body: [
      'To my fellow Berkshire shareholders: For more than sixty years, it has been the privilege of my lifetime to serve as steward of your savings alongside Charlie Munger and our extraordinary operating managers.',
      'Greg Abel and the leadership team embody everything Berkshire stands for. Treat your shares as partial ownership in wonderful businesses, keep a wide margin of safety, and never lose sight of reputation.'
    ],
    url: 'letters.html#buffett-message'
  },
  {
    id: 'fraud-notice',
    category: 'Official Advisory',
    badge: 'FRAUD WARNING',
    date: 'Active Notice',
    title: 'Fraudulent Claims Regarding Warren Buffett’s Endorsements',
    summary: 'Official notice regarding unauthorized use of Warren Buffett’s image or name for investment products and political endorsements.',
    body: [
      'Berkshire Hathaway Inc. alerts the public to fraudulent claims circulating online and via social media falsely stating or implying that Warren E. Buffett endorsed specific investment schemes, cryptocurrency tokens, or political candidates.',
      'Neither Berkshire Hathaway nor Warren Buffett ever endorsed third-party investment products or political candidates. Official communications are published exclusively at berkshirehathaway.com and via SEC EDGAR.'
    ],
    url: 'governance.html#fraud'
  },
  {
    id: 'q3-2026-report',
    category: 'Financial Reports',
    badge: 'INTERIM REPORT · 10-Q',
    date: 'Updated Nov 7, 2026',
    title: 'Annual & Interim Reports — 2026 Third Quarter Filing',
    summary: 'Unaudited consolidated financial statements, insurance underwriting results, and MD&A for the period ended September 30, 2026.',
    body: [
      'The 2026 Third Quarter Interim Report (Form 10-Q), updated November 7, 2026, details operating earnings across Insurance (GEICO, Berkshire Hathaway Primary Group, Reinsurance), BNSF Railway, Berkshire Hathaway Energy, and Manufacturing, Service & Retailing.',
      'Liquidity remains anchored by substantial U.S. Treasury holdings and decentralized cash generation across operating subsidiaries.'
    ],
    url: 'reports.html'
  },
  {
    id: 'abel-letter-2026',
    category: 'Shareholder Letters',
    badge: 'CEO LETTER',
    date: 'Updated Feb 28, 2026',
    title: 'Greg Abel’s Letters to Berkshire Shareholders',
    summary: 'CEO Greg Abel’s annual letter reviewing 2025 performance, capital deployment, and Berkshire’s long-term operating framework.',
    body: [
      'Published February 28, 2026: "Our mandate remains unchanged—preserve Berkshire’s fortress balance sheet, reinvest thoughtfully into our regulated utilities, rail infrastructure, and wholly-owned businesses, and communicate candidly with our owners."'
    ],
    url: 'letters.html#abel-2026'
  },
  {
    id: 'buffett-letters-archive',
    category: 'Shareholder Letters',
    badge: '1977–2025 ARCHIVE',
    date: 'Updated Feb 22, 2025',
    title: 'Warren Buffett’s Letters to Berkshire Shareholders',
    summary: 'Complete historical archive of Warren Buffett’s annual shareholder letters (1977–2025).',
    body: [
      'Spanning nearly five decades from 1977 to February 22, 2025, Warren Buffett’s letters are widely recognized as the definitive curriculum on business valuation, insurance float, capital allocation, and corporate ethics.'
    ],
    url: 'letters.html#buffett-archive'
  },
  {
    id: 'anniversary-letters',
    category: 'Shareholder Letters',
    badge: '50TH ANNIVERSARY',
    date: 'Special Edition',
    title: 'Berkshire’s 50th Anniversary Letters: Past, Present and Future',
    summary: 'Joint reflections by Warren Buffett and Charlie Munger examining Berkshire Hathaway’s fifty-year transformation.',
    body: [
      'In their landmark 50th Anniversary essays, Warren Buffett and Charlie Munger each independently assessed Berkshire’s evolution from a struggling New England textile mill into a global conglomerate, outlining principles for the next fifty years.'
    ],
    url: 'letters.html#anniversary'
  },
  {
    id: 'wesco-letters',
    category: 'Shareholder Letters',
    badge: 'WESCO ARCHIVE',
    date: '1983–2009',
    title: 'Charlie Munger’s Letters to Wesco Shareholders',
    summary: 'Archived annual letters by Charles T. Munger to Wesco Financial Corporation shareholders.',
    body: [
      'Charlie Munger’s Wesco letters offer razor-sharp insights on multidisciplinary thinking, avoiding institutional folly, and compounding capital patiently.'
    ],
    url: 'letters.html#wesco'
  },
  {
    id: 'news-releases-2026',
    category: 'News Releases',
    badge: 'NEWS RELEASES',
    date: 'Updated Dec 1, 2026',
    title: 'News Releases from Berkshire Hathaway (incl. Buffett Archive)',
    summary: 'Official press releases, quarterly earnings announcements, and historical announcements.',
    body: [
      'Updated December 1, 2026. Browse chronological corporate announcements, board resolutions, and archived press releases issued by Berkshire Hathaway Inc.'
    ],
    url: 'reports.html#news'
  },
  {
    id: 'annual-meeting-2026',
    category: 'Governance & Events',
    badge: 'ANNUAL MEETING',
    date: 'Updated Apr 20, 2026',
    title: '2026 Annual Shareholders Meeting Information',
    summary: 'Omaha weekend schedule, credential policies, proxy statement, and CHI Health Center visitor guide.',
    body: [
      'Updated April 20, 2026. Information regarding shareholder credentials, Q&A procedures with Greg Abel and vice chairmen, and subsidiary shopping weekend in Omaha, Nebraska.'
    ],
    url: 'governance.html#meeting'
  },
  {
    id: 'sec-filings',
    category: 'Regulatory',
    badge: 'SEC EDGAR',
    date: 'Real-Time Filings',
    title: 'Link to SEC Filings (Form 10-K, 10-Q, 8-K, Proxy)',
    summary: 'Direct regulatory disclosures filed with the U.S. Securities and Exchange Commission.',
    body: [
      'Access all statutory filings submitted by Berkshire Hathaway Inc. (CIK: 0001067983) to the SEC EDGAR database, including Forms 10-K, 10-Q, 8-K, 13F-HR, and DEF 14A.'
    ],
    url: 'reports.html#sec'
  },
  {
    id: 'bhe-presentations',
    category: 'Energy & Subsidiaries',
    badge: 'BHE INVESTOR DECK',
    date: '2026 Edition',
    title: 'Berkshire Hathaway Energy Investor Presentations',
    summary: 'Fixed-income investor presentations for BHE, MidAmerican Energy, PacifiCorp, and NV Energy.',
    body: [
      'Comprehensive operational and financial updates for fixed-income investors covering grid modernization, transmission expansion, and clean energy capital expenditure plans.'
    ],
    url: 'reports.html#bhe'
  },
  {
    id: 'geico-spotlight',
    category: 'Operating Companies',
    badge: 'INSURANCE · GEICO',
    date: '24/7 Service',
    title: 'GEICO — Auto, Motorcycle & Property Insurance Quotes',
    summary: 'For a free car insurance rate quote that could save you substantial money, visit geico.com or call 1-888-395-6349, 24 hours a day.',
    body: [
      'GEICO is a flagship wholly-owned subsidiary of Berkshire Hathaway Inc., providing direct-to-consumer auto and property coverage across the United States. Visit www.geico.com or call 1-888-395-6349 anytime.'
    ],
    url: 'companies.html'
  },
  {
    id: 'governance-sustainability',
    category: 'Governance',
    badge: 'GOVERNANCE & ESG',
    date: 'Corporate Policy',
    title: 'Corporate Governance, Common Stock & Sustainability',
    summary: 'Board committee charters, Code of Business Conduct, Class A/B common stock rights, and sustainability disclosures.',
    body: [
      'Includes Governance Guidelines, Audit Committee Charter, Insider Trading Policy, Class A (BRK.A) & Class B (BRK.B) share conversion terms, and subsidiary environmental sustainability reports.'
    ],
    url: 'governance.html'
  }
];

// ---------- Document Modal Logic ----------
function initModals() {
  const docModal = document.getElementById('doc-modal');
  const searchModal = document.getElementById('search-modal');

  window.openDocModal = function (docId) {
    if (!docModal) return;
    const item = BERKSHIRE_DOCUMENTS.find(d => d.id === docId) || BERKSHIRE_DOCUMENTS[0];
    docModal.querySelector('[data-doc-badge]').textContent = item.badge;
    docModal.querySelector('[data-doc-date]').textContent = item.date;
    docModal.querySelector('[data-doc-title]').textContent = item.title;
    const bodyEl = docModal.querySelector('[data-doc-body]');
    bodyEl.innerHTML = item.body.map(p => `<p style="margin:0;color:var(--color-text-primary);line-height:1.7;">${p}</p>`).join('');
    const linkEl = docModal.querySelector('[data-doc-link]');
    if (linkEl) linkEl.href = item.url;
    docModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  window.openSearchModal = function () {
    if (!searchModal) return;
    searchModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    const input = searchModal.querySelector('#global-search-input');
    if (input) {
      input.value = '';
      renderSearchResults('');
      setTimeout(() => input.focus(), 50);
    }
  };

  document.querySelectorAll('[data-open-doc]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      window.openDocModal(btn.getAttribute('data-open-doc'));
    });
  });

  document.querySelectorAll('[data-open-search]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      window.openSearchModal();
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', e => {
      if (e.target === backdrop || e.target.closest('[data-close-modal]')) {
        backdrop.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.is-open').forEach(m => m.classList.remove('is-open'));
      document.body.style.overflow = '';
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      window.openSearchModal();
    }
  });

  const searchInput = document.getElementById('global-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', e => renderSearchResults(e.target.value));
  }
}

function renderSearchResults(query) {
  const list = document.getElementById('global-search-results');
  if (!list) return;
  const q = query.trim().toLowerCase();
  const matches = BERKSHIRE_DOCUMENTS.filter(d =>
    !q ||
    d.title.toLowerCase().includes(q) ||
    d.summary.toLowerCase().includes(q) ||
    d.category.toLowerCase().includes(q) ||
    d.date.toLowerCase().includes(q)
  );
  if (matches.length === 0) {
    list.innerHTML = `<p style="color:var(--color-text-secondary);margin:8px 0;">No documents matched "${q}". Try "Buffett", "Abel", "2026", "10-Q", or "GEICO".</p>`;
    return;
  }
  list.innerHTML = matches.slice(0, 8).map(d => `
    <a href="${d.url}" class="snapshot-item" data-search-doc="${d.id}">
      <div>
        <span class="snapshot-item__title">${d.title}</span>
        <span class="snapshot-item__date">${d.category} · ${d.date}</span>
      </div>
      <span class="badge badge-primary">${d.badge}</span>
    </a>
  `).join('');
  list.querySelectorAll('[data-search-doc]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      document.getElementById('search-modal')?.classList.remove('is-open');
      window.openDocModal(el.getAttribute('data-search-doc'));
    });
  });
}

// ---------- Mobile Navigation Drawer ----------
function initMobileMenu() {
  const toggleBtn = document.querySelector('[data-mobile-toggle]');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggleBtn || !drawer) return;
  toggleBtn.addEventListener('click', () => {
    const open = drawer.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(open));
  });
}

// ---------- Filterable Lists & Tables ----------
function initFilters() {
  document.querySelectorAll('[data-filter-group]').forEach(group => {
    const targetSelector = group.getAttribute('data-filter-group');
    const buttons = group.querySelectorAll('[data-filter]');
    const items = document.querySelectorAll(targetSelector);
    const searchBox = document.querySelector(`[data-filter-search="${targetSelector}"]`);

    let activeCat = 'all';
    let queryText = '';

    function applyFilter() {
      let visibleCount = 0;
      items.forEach(item => {
        const cat = (item.getAttribute('data-category') || '').toLowerCase();
        const text = item.textContent.toLowerCase();
        const matchCat = activeCat === 'all' || cat.includes(activeCat);
        const matchQuery = !queryText || text.includes(queryText);
        const show = matchCat && matchQuery;
        item.style.display = show ? '' : 'none';
        if (show) visibleCount++;
      });
      const emptyEl = document.querySelector(`[data-empty-for="${targetSelector}"]`);
      if (emptyEl) emptyEl.style.display = visibleCount === 0 ? 'block' : 'none';
    }

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => {
          b.classList.remove('btn-primary');
          b.classList.add('btn-tertiary');
        });
        btn.classList.remove('btn-tertiary');
        btn.classList.add('btn-primary');
        activeCat = btn.getAttribute('data-filter').toLowerCase();
        applyFilter();
      });
    });

    if (searchBox) {
      searchBox.addEventListener('input', e => {
        queryText = e.target.value.trim().toLowerCase();
        applyFilter();
      });
    }
  });
}

// ---------- Shareholder Inquiry Form Validation ----------
function initInquiryForm() {
  const form = document.getElementById('shareholder-form');
  if (!form) return;
  const toast = document.getElementById('form-toast');

  function validateField(fieldWrap) {
    const input = fieldWrap.querySelector('input, select, textarea');
    const helper = fieldWrap.querySelector('.form-helper');
    if (!input) return true;
    const val = input.value.trim();
    let errorMsg = '';

    if (input.hasAttribute('required') && !val) {
      errorMsg = 'This field is required.';
    } else if (input.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      errorMsg = 'Please enter a valid corporate or personal email address.';
    } else if (input.tagName === 'TEXTAREA' && val && val.length < 12) {
      errorMsg = 'Please enter at least 12 characters describing your request.';
    }

    if (errorMsg) {
      fieldWrap.classList.add('is-error');
      input.classList.add('is-error');
      if (helper) helper.textContent = errorMsg;
      return false;
    } else {
      fieldWrap.classList.remove('is-error');
      input.classList.remove('is-error');
      if (helper) helper.textContent = fieldWrap.getAttribute('data-default-helper') || '';
      return true;
    }
  }

  form.querySelectorAll('.form-field').forEach(fw => {
    const helper = fw.querySelector('.form-helper');
    if (helper) fw.setAttribute('data-default-helper', helper.textContent);
    const input = fw.querySelector('input, select, textarea');
    if (input) {
      input.addEventListener('blur', () => validateField(fw));
      input.addEventListener('input', () => {
        if (fw.classList.contains('is-error')) validateField(fw);
      });
    }
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let allValid = true;
    form.querySelectorAll('.form-field').forEach(fw => {
      if (!validateField(fw)) allValid = false;
    });
    if (!allValid) {
      if (toast) toast.classList.remove('is-visible');
      return;
    }
    const nameVal = form.querySelector('#inq-name')?.value.trim() || 'Shareholder';
    const topicVal = form.querySelector('#inq-topic')?.value || 'Inquiry';
    if (toast) {
      toast.textContent = `Thank you, ${nameVal}. Your "${topicVal}" request has been logged for printed material dispatch / web review (Ref: BRK-2026-${Math.floor(1000 + Math.random() * 9000)}).`;
      toast.classList.add('is-visible');
    }
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initModals();
  initMobileMenu();
  initFilters();
  initInquiryForm();
});
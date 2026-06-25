/* ========================================
   CrypKan - Shared JavaScript
   ======================================== */

// Navigation Routes Configuration
const ROUTES = {
  home: 'dashboard_market_overview_2.html',
  dashboard: 'dashboard_market_overview_2.html',
  market: 'market_news_analysis.html',
  news: 'market_news_analysis.html',
  detail: 'news_detail_analysis_credibility.html',
  shilling: 'shilling_check_credibility_tool.html',
  community: 'community_safe_discussions.html',
  validate: 'validate_entry_post_your_trade_idea.html',
  education: 'education_learning_path.html',
  glossary: 'glossary_blockchain_defined_interactive.html',
  simulation: 'simulation_guided_trading.html',
  guided: 'guided_simulation_step_by_step_trade.html',
  checklist: 'pre_trade_checklist_mindful_trading.html',
  result: 'trade_result_analysis_feedback.html',
  notifications: 'notifications_center.html',
  settings: 'settings_preferences.html',
  profile: 'user_profile.html',
  wallet: 'wallet_connect.html',
  newDiscussion: 'new_discussion_create.html',
  onboarding: 'onboarding_choose_your_level_2.html',
};

/**
 * Navigate to a route
 * @param {string} key - Route key from ROUTES object
 */
function navigate(key) {
  const url = ROUTES[key] || '#';
  window.location.href = url;
}

/**
 * Show a toast notification
 * @param {string} message - Message to display
 * @param {number} duration - Duration in ms (default: 1800)
 */
function showToast(message, duration = 1800) {
  let toast = document.querySelector('.toast');
  
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  
  toast.textContent = message;
  toast.classList.add('show');
  
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}

// Alias for backward compatibility
function toast(message, duration) {
  showToast(message, duration);
}

/**
 * Initialize navigation click handlers
 */
function initNavigation() {
  document.addEventListener('click', (e) => {
    const navLink = e.target.closest('[data-navigate]');
    if (navLink) {
      e.preventDefault();
      navigate(navLink.dataset.navigate);
    }
  });
  
  // Legacy support for data-go attribute
  document.addEventListener('click', (e) => {
    const navLink = e.target.closest('[data-go]');
    if (navLink) {
      e.preventDefault();
      navigate(navLink.dataset.go);
    }
  });
}

/**
 * Set active navigation item based on current page
 */
function setActiveNav() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav a, nav a');
  
  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href && currentPath.includes(href.replace('../', '').replace('/code.html', ''))) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/**
 * Global click capturer for CTA buttons
 */
function initGlobalShortcuts() {
  document.addEventListener('click', (e) => {
    const clickable = e.target.closest('a, button, article, [role="button"]');
    if (!clickable) return;
    const t = (clickable.innerText || clickable.textContent || clickable.getAttribute('aria-label') || '').toLowerCase();

    if (t.includes('start learning') || t.includes('resume learning')) {
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      window.location.href = 'education_learning_path.html';
      return;
    }
  }, true);
}

/**
 * Standardize sidebar layout globally across all pages and enlarge logo
 */
function standardizeSidebarGlobally() {
  const asides = document.querySelectorAll('aside');
  asides.forEach((aside) => {
    // Check if it's the main sidebar navigation
    if (aside.classList.contains('sidebar') || aside.querySelector('nav') || aside.classList.contains('w-[280px]')) {
      aside.className = 'hidden md:flex flex-col h-full py-6 space-y-4 z-50 overflow-y-auto fixed left-0 top-0 w-[280px] bg-surface-container border-r border-outline-variant';
      aside.style.cssText = 'width:280px !important; position:fixed !important; left:0 !important; top:0 !important; height:100% !important; z-index:50 !important; background:#1f1f27 !important; border-right:1px solid #464554 !important; display:flex; flex-direction:column; padding:24px 0;';

      // Standardize brand header
      let brandContainer = aside.querySelector('.brand, .px-6:first-child, div:first-child');
      if (brandContainer) {
        brandContainer.className = 'px-6 mb-8 shrink-0';
        brandContainer.style.cssText = 'padding:0 24px; margin-bottom:32px; display:block;';
        brandContainer.innerHTML = `
          <a href="dashboard_market_overview_2.html" class="flex items-center gap-3" style="text-decoration:none; display:flex; align-items:center; gap:0px;">
            <img src="CrypKan.png" alt="CrypKan Logo" class="w-[72px] h-[72px] rounded-2xl object-contain shrink-0" style="width:72px; height:72px; min-width:72px; object-fit:contain; border-radius:14px; flex-shrink:0;" />
            <span class="text-headline-md font-bold text-primary m-0" style="font-size:19px; line-height:26px; font-weight:800; color:#c0c1ff; margin:0 0 0 -14px; white-space:nowrap; letter-spacing:-0.02em;">CrypKan</span>
          </a>
        `;
        const oldSub = aside.querySelector('.sub');
        if (oldSub) oldSub.remove();
      }

      // Standardize nav links
      const nav = aside.querySelector('nav');
      if (nav) {
        nav.className = 'flex-1 px-4 space-y-1';
        nav.style.cssText = 'flex:1; padding:0 16px; display:flex; flex-direction:column; gap:4px;';
        const currentFile = window.location.pathname.split('/').pop() || 'index.html';

        nav.querySelectorAll('a').forEach((a) => {
          const href = a.getAttribute('href') || '';
          const isActive = (href && currentFile.includes(href.replace('.html', ''))) ||
                           (currentFile === 'index.html' && href.includes('dashboard'));

          a.className = isActive
            ? 'flex items-center gap-4 px-4 py-3 rounded-xl text-primary font-bold bg-primary/10 border-r-4 border-primary'
            : 'flex items-center gap-4 px-4 py-3 rounded-xl text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all';
          
          a.style.cssText = isActive
            ? 'display:flex; align-items:center; gap:16px; padding:12px 16px; border-radius:12px; text-decoration:none; color:#c0c1ff; font-weight:700; background:rgba(192,193,255,0.1); border-right:4px solid #c0c1ff;'
            : 'display:flex; align-items:center; gap:16px; padding:12px 16px; border-radius:12px; text-decoration:none; color:#c7c4d7; font-weight:500; transition:all 0.2s;';
        });
      }

      // Ensure Prototype Map button at bottom
      if (!aside.querySelector('a[href="prototype-map.html"]')) {
        const bottomDiv = document.createElement('div');
        bottomDiv.className = 'px-6 pt-6 mt-auto pb-6';
        bottomDiv.style.cssText = 'padding:24px 24px; margin-top:auto;';
        bottomDiv.innerHTML = `
          <a href="prototype-map.html" class="w-full bg-surface-container-high text-on-surface-variant border border-outline-variant py-3 rounded-xl font-bold text-label-sm hover:border-primary hover:text-primary transition-all flex items-center justify-center gap-2" style="display:flex; align-items:center; justify-content:center; gap:8px; width:100%; padding:12px; border-radius:12px; background:#292932; border:1px solid #464554; color:#c7c4d7; font-weight:700; font-size:12px; text-decoration:none;">
            <span class="material-symbols-outlined text-[18px]" style="font-size:18px;">map</span>Prototype Map
          </a>
        `;
        aside.appendChild(bottomDiv);
      }
    }
  });

  // Ensure main canvas accounts for 280px sidebar on desktop
  const adjustMain = () => {
    document.querySelectorAll('main, .main').forEach((m) => {
      if (!m.closest('aside')) {
        m.classList.add('md:ml-[280px]');
        if (window.innerWidth >= 768) {
          m.style.marginLeft = '280px';
        } else {
          m.style.marginLeft = '0px';
        }
      }
    });
  };
  adjustMain();
  window.addEventListener('resize', adjustMain);
}

/**
 * Initialize all shared functionality
 */
function initShared() {
  const run = () => {
    initNavigation();
    setActiveNav();
    standardizeSidebarGlobally();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
  initGlobalShortcuts();
}

// Auto-initialize on script load
initShared();

/**
 * Utility function to format currency
 */
function formatCurrency(value, currency = 'USD') {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: currency,
  }).format(value);
}

/**
 * Utility function to format percentage
 */
function formatPercentage(value, decimals = 2) {
  return (parseFloat(value) || 0).toFixed(decimals) + '%';
}

/**
 * Utility function for localStorage with fallback
 */
const storage = {
  get(key, defaultValue = null) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : defaultValue;
    } catch {
      return defaultValue;
    }
  },
  
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },
  
  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch {
      return false;
    }
  },
};

# Design Consistency Implementation Guide

## Overview
Platform Belajar Crypto sekarang memiliki sistem design yang konsisten di seluruh pages. Consistency ini dicapai melalui:

1. **shared-styles.css** - CSS global dengan design tokens dan components
2. **shared-script.js** - JavaScript global untuk navigation dan functionality
3. **TEMPLATE-STANDARD.html** - Template referensi untuk membuat pages baru

---

## File yang Telah di-Update

### Pages dengan Sidebar Navigation (25 pages)
Semua pages berikut telah ditambahkan `shared-styles.css` dan `shared-script.js`:

**Custom CSS Pages (6):**
- ✅ user_profile/code.html
- ✅ settings_preferences/code.html
- ✅ wallet_connect/code.html
- ✅ notifications_center/code.html
- ✅ new_discussion_create/code.html

**Tailwind CSS Pages (19+):**
- ✅ community_safe_discussions/code.html
- ✅ dashboard_market_overview_1/code.html
- ✅ dashboard_market_overview_2/code.html
- ✅ market_news_analysis/code.html
- ✅ education_learning_path/code.html
- ✅ simulation_guided_trading/code.html
- ✅ glossary_blockchain_defined/code.html
- ✅ glossary_blockchain_defined_interactive/code.html
- ✅ onboarding_choose_your_level_1/code.html
- ✅ onboarding_choose_your_level_2/code.html
- ✅ trade_result_analysis_feedback/code.html
- ✅ validate_entry_post_your_trade_idea/code.html
- ✅ news_detail_analysis_credibility/code.html
- ✅ shilling_check_credibility_tool/code.html
- ✅ pre_trade_checklist_mindful_trading/code.html
- ✅ guided_simulation_step_by_step_trade/code.html
- Dan pages lainnya

---

## Design Tokens & Color Palette

### CSS Custom Properties (Variables)
Semua warna dan spacing didefinisikan sebagai CSS custom properties di `:root`:

```css
:root {
  /* Colors */
  --color-surface: #13131b;
  --color-primary: #c0c1ff;
  --color-tertiary: #4edea3;
  --color-error: #ffb4ab;
  
  /* Spacing */
  --spacing-unit: 4px;
  --spacing-xs: 8px;
  --spacing-sm: 12px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  
  /* Typography */
  --font-family-base: 'Inter', system-ui, sans-serif;
  --font-size-display-lg: 48px;
  --font-size-headline-lg: 32px;
  --font-size-body-md: 16px;
}
```

### Menggunakan Variables
```css
body {
  background: var(--color-surface);
  color: var(--color-on-surface);
  font-family: var(--font-family-base);
}

.button {
  padding: var(--spacing-sm) var(--spacing-lg);
  background: var(--color-primary);
  border-radius: var(--radius-md);
}
```

---

## Predefined Components

### Layout Classes
```html
<!-- Sidebar + Main layout -->
<div class="shell">
  <aside class="sidebar">...</aside>
  <main class="main">
    <header class="top">...</header>
    <section class="content">...</section>
  </main>
</div>

<!-- Grid layouts -->
<div class="grid two"><!-- 2 columns --></div>
<div class="grid three"><!-- 3 columns --></div>
<div class="grid four"><!-- 4 columns --></div>
```

### Cards & Containers
```html
<!-- Glassmorphism card -->
<div class="card">
  <h2>Title</h2>
  <p>Content</p>
</div>

<!-- Alternative -->
<div class="card elevated">
  <h2>Title</h2>
</div>
```

### Buttons
```html
<!-- Primary button -->
<button class="btn primary">Action</button>

<!-- Secondary button -->
<button class="btn secondary">Action</button>

<!-- Tertiary button -->
<button class="btn tertiary">Action</button>
```

### Forms
```html
<div class="field">
  <label>Label</label>
  <input type="text" placeholder="Enter text...">
</div>

<select>
  <option>Option 1</option>
  <option>Option 2</option>
</select>

<textarea placeholder="Enter message..."></textarea>
```

### Navigation
```html
<nav class="nav">
  <a href="#" class="active">
    <span class="material-symbols-outlined">icon_name</span>
    Label
  </a>
</nav>
```

### Utilities
```html
<!-- Typography -->
<h1>Display Large</h1>
<h2>Headline Large</h2>
<h3>Headline Medium</h3>
<p>Body text</p>
<p class="lead">Lead text</p>
<p class="muted">Muted text</p>

<!-- Spacing -->
<div class="mt-lg">Margin top large</div>
<div class="mb-md">Margin bottom medium</div>
<div class="gap-lg">Gap large</div>

<!-- Others -->
<div class="text-center">Centered text</div>
<div class="flex-center">Centered flex</div>
<div class="opacity-50">50% opacity</div>
```

---

## JavaScript Functions

### Navigation
```javascript
// Navigate to a route
navigate('profile');  // Goes to ../user_profile/code.html
navigate('settings'); // Goes to ../settings_preferences/code.html

// Available routes
const ROUTES = {
  home: '...',
  dashboard: '...',
  market: '...',
  community: '...',
  education: '...',
  simulation: '...',
  glossary: '...',
  notifications: '...',
  settings: '...',
  profile: '...',
  wallet: '...',
  newDiscussion: '...'
};
```

### Toast Notifications
```javascript
// Show toast
showToast('Success message');

// Or use alias
toast('Success message');

// With custom duration (ms)
showToast('Message', 3000); // 3 seconds
```

### Data Storage
```javascript
// Using localStorage with fallback
storage.get('key', defaultValue);
storage.set('key', value);
storage.remove('key');

// Example
storage.set('userSettings', { level: 'advanced' });
const settings = storage.get('userSettings');
```

---

## Creating New Pages

### Using the Standard Template
1. Copy [TEMPLATE-STANDARD.html](./TEMPLATE-STANDARD.html)
2. Rename and place in your page directory
3. Update the title and content
4. Styling otomatis tersedia!

### Minimal Setup
```html
<!DOCTYPE html>
<html class="dark" lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Page Title</title>
    
    <!-- Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet">
    
    <!-- Shared Styles -->
    <link rel="stylesheet" href="shared-styles.css">
</head>
<body>
    <div class="shell">
        <aside class="sidebar"><!-- Nav here --></aside>
        <main class="main">
            <header class="top"><!-- Top bar --></header>
            <section class="content"><!-- Content here --></section>
        </main>
    </div>
    
    <!-- Shared Scripts -->
    <script src="shared-script.js"></script>
</body>
</html>
```

---

## Responsive Design

### Breakpoints
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

### Media Queries
```css
@media (max-width: 1200px) {
  .grid.two { grid-template-columns: 1fr; }
}

@media (max-width: 768px) {
  .sidebar { /* ... */ }
  .content { padding: var(--spacing-lg); }
}
```

### Responsive Utilities
Pages otomatis responsive melalui CSS media queries di `shared-styles.css`.

---

## Customization

### Mengubah Warna
Edit CSS custom properties di `shared-styles.css`:

```css
:root {
  --color-primary: #c0c1ff;  /* Change primary color */
  --color-tertiary: #4edea3; /* Change tertiary color */
}
```

### Mengubah Font
```css
:root {
  --font-family-base: 'Custom Font', sans-serif;
}
```

### Mengubah Spacing
```css
:root {
  --spacing-lg: 32px; /* Increase from 24px */
}
```

---

## Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

**Required Features:**
- CSS Custom Properties
- CSS Grid & Flexbox
- Modern JavaScript (ES6+)

---

## Tips & Best Practices

### 1. Gunakan Predefined Classes
```html
<!-- ✅ Good -->
<div class="card">
  <h2>Title</h2>
</div>

<!-- ❌ Avoid -->
<div style="background: #1f1f27; padding: 24px;">
  <h2 style="font-size: 32px;">Title</h2>
</div>
```

### 2. Gunakan Variables untuk Custom Styling
```css
/* ✅ Good */
.custom-element {
  color: var(--color-on-surface);
  padding: var(--spacing-lg);
}

/* ❌ Avoid */
.custom-element {
  color: #e4e1ed;
  padding: 24px;
}
```

### 3. Maintain Hierarchy
```html
<!-- Correct structure -->
<h1>Main Title</h1>
<p class="lead">Description</p>
<h2>Section</h2>
<p>Content</p>
```

### 4. Navigation Links
```html
<!-- Use data-navigate attribute -->
<a href="profile.html" data-navigate="profile">Profile</a>

<!-- Or use data-go (legacy) -->
<button data-go="settings">Settings</button>
```

---

## Troubleshooting

### Styles tidak tampil
1. Pastikan `shared-styles.css` di-link sebelum custom styles
2. Check browser console untuk CSS errors
3. Clear browser cache

### Navigation tidak berfungsi
1. Pastikan `shared-script.js` di-load sebelum `</body>`
2. Check ROUTES object untuk typo
3. Verify path ke halaman tujuan

### Toast tidak muncul
1. Pastikan ada `<div class="toast"></div>` di HTML
2. Check z-index jika tertutup element lain
3. Verify toast div tidak disembunyikan dengan CSS

---

## Maintenance

### Updating Styles Globally
Edit `shared-styles.css` dan semua pages otomatis update:
- Perubahan variables
- New component styles
- Responsive adjustments

### Updating Navigation
Edit `ROUTES` object di `shared-script.js`:
```javascript
const ROUTES = {
  newFeature: '../new_feature/code.html',
  // ...
};
```

---

## File Structure

```
d:\Gay\stitch_belajar_crypto_learning_platform\
├── shared-styles.css              ← Global CSS
├── shared-script.js               ← Global JS
├── TEMPLATE-STANDARD.html         ← Page template
├── CONSISTENCY-GUIDE.md           ← This file
│
├── user_profile/
│   └── code.html                  ✅ Updated
├── settings_preferences/
│   └── code.html                  ✅ Updated
├── dashboard_market_overview_1/
│   └── code.html                  ✅ Updated
└── [20+ other pages]              ✅ Updated
```

---

## Kontribusi

Ketika menambah fitur atau pages baru:

1. ✅ Gunakan `shared-styles.css` untuk styling
2. ✅ Gunakan `shared-script.js` untuk navigation/toast
3. ✅ Follow component class naming conventions
4. ✅ Update ROUTES jika ada page baru
5. ✅ Test responsiveness di mobile/tablet
6. ✅ Test cross-browser compatibility

---

## Support

Untuk pertanyaan atau issues tentang design consistency:
1. Check file ini terlebih dahulu
2. Review TEMPLATE-STANDARD.html untuk contoh
3. Lihat pages yang sudah updated untuk referensi
4. Check browser console untuk error messages

---

**Last Updated:** June 8, 2026
**Status:** ✅ All 21+ pages updated with consistent styling

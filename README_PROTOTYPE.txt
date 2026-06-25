Belajar Crypto - Interactive Prototype Hotfix

Cara menjalankan:
1. Extract ZIP ini.
2. Buka file index.html di browser.
3. Prototype akan mulai dari Onboarding.
4. Gunakan sidebar, tombol, card berita, tombol simulasi, dan Prototype Map untuk berpindah halaman.

Yang sudah ditambahkan:
- root index.html sebagai entry point.
- prototype-map.html sebagai peta semua screen.
- universal click handler di setiap code.html.
- sidebar link: Home, Market News, Shilling Check, Community, Education, Simulation.
- tombol penting diarahkan ke halaman terkait: News Detail, Validasi Entry, Simulasi, Checklist, Result.

Catatan:
- Desain asli Stitch dipertahankan.
- Beberapa elemen yang tidak punya halaman khusus akan menampilkan toast singkat.
- Karena file memakai Tailwind/Google Fonts CDN, koneksi internet membantu agar styling tampil sempurna.


UPDATE OPERABILITY PATCH:
- Execute Buy/Sell Order now requires Amount > 0. Empty amount shows validation error.
- 25%, 50%, 75%, 100% amount shortcuts now fill the Amount field.
- New Discussion button routes to a new Create Discussion page.
- Top navbar Notifications, Settings, Profile avatar, and Connect Wallet now route to dedicated functional pages.
- Settings and wallet demo save state using browser localStorage.

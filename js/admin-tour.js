/* Self-hosted Animated Admin Guided Tour Engine (Bahasa Indonesia) */
(function () {
    'use strict';

    function getSteps() {
        var path = (window.location.pathname || '').replace(/\/+$/, '');
        var hash = (window.location.hash || '').replace(/^#/, '');
        var isMockup = !!document.getElementById('sidenav');

        if (isMockup) {
            var mockupCommon = [
                {
                    selector: '#sidenav',
                    sidebar: true,
                    title: 'Menu Navigasi Admin',
                    text: 'Gunakan bilah samping ini untuk berpindah antara Dashboard, Konten Situs, Katalog Produk, Portofolio, Blog, Newsletter, dan Pengaturan.'
                },
                {
                    selector: '#sidenav a[href="#products"]',
                    sidebar: true,
                    title: 'Kelola & Urutkan Produk',
                    text: 'Buka menu Products untuk menambah, mengedit, atau menggeser urutan tampil produk (drag-and-drop) di website.'
                },
                {
                    selector: '#sidenav a[href="#settings"]',
                    sidebar: true,
                    title: 'Pengaturan & Katalog PDF',
                    text: 'Atur nomor telepon kantor, WhatsApp, media sosial (Facebook/TikTok), dan 6 slot unggah katalog PDF di menu Settings.'
                },
                {
                    selector: '#topbar-actions',
                    title: 'Aksi Cepat Halaman',
                    text: 'Tombol aksi utama seperti tambah data baru atau panduan selalu tersedia di bagian kanan atas ini.'
                },
                {
                    selector: '#view',
                    title: 'Area Kerja Utama',
                    text: 'Seluruh daftar data, formulir, dan statistik tampil di sini. Pada mode mockup, perubahan disimpan lokal di browser Anda.'
                }
            ];
            if (hash === 'products') {
                return [
                    {
                        selector: '#topbar-actions button.primary, #topbar-actions .btn',
                        title: 'Tambah Produk Baru',
                        text: 'Klik tombol ini untuk membuka panel tambah produk baru lengkap dengan foto, kemasan, dan poin keunggulan.'
                    },
                    {
                        selector: '#view .drag-handle, #view tr[data-id], #view table',
                        title: 'Urutkan Produk (Drag & Drop)',
                        text: 'Tahan dan geser baris produk untuk mengatur urutan tampil produk di halaman katalog website.'
                    },
                    {
                        selector: '#sidenav a[href="#settings"]',
                        sidebar: true,
                        title: 'Pengaturan Katalog PDF',
                        text: 'Jangan lupa perbarui tautan PDF katalog dan kontak kantor di menu Settings.'
                    }
                ];
            }
            return mockupCommon;
        }

        // Laravel Production Admin Panel
        if (path === '/admin/products') {
            return [
                {
                    selector: 'a[href*="/admin/products/create"]',
                    title: 'Tambah Produk Baru',
                    text: 'Klik tombol Add Product untuk menambahkan produk baru. Foto yang diunggah akan otomatis dikompresi ke format WebP agar website tetap cepat.'
                },
                {
                    selector: 'form[action*="/admin/products"]',
                    title: 'Cari & Filter Produk',
                    text: 'Gunakan kolom pencarian nama/slug dan filter kategori untuk menemukan produk tertentu dengan cepat.'
                },
                {
                    selector: '.drag-handle, #sortable-products, .table',
                    title: 'Atur Urutan Tampil (Drag & Drop)',
                    text: 'Seret baris produk (ikon garis tiga) untuk mengubah urutan tampilan produk di website. Urutan tersimpan otomatis.'
                },
                {
                    selector: '#sidebar a[href*="/admin/settings"]',
                    sidebar: true,
                    title: 'Pengaturan & Katalog PDF',
                    text: 'Untuk mengganti file PDF katalog tiap kategori atau nomor kontak kantor, buka menu Settings di bilah samping.'
                }
            ];
        }

        if (path === '/admin/settings') {
            return [
                {
                    selector: '#site_name',
                    title: 'Identitas Perusahaan',
                    text: 'Perbarui nama perusahaan, tagline, deskripsi singkat, dan logo resmi di bagian Company Information.'
                },
                {
                    selector: 'input[name*="phone"], input[name*="whatsapp"], input[name*="facebook"]',
                    title: 'Kontak & Media Sosial',
                    text: 'Isi nomor telepon kantor, WhatsApp, serta tautan resmi Facebook dan TikTok agar tombol hubungi kami dan footer selalu akurat.'
                },
                {
                    selector: 'input[type="file"][name*="pdf"]',
                    title: 'Unggah 6 File Katalog PDF',
                    text: 'Unggah 5 katalog kategori produk dan 1 Company Profile (PDF maks. 20 MB) agar tombol unduh di halaman Katalog aktif.'
                },
                {
                    selector: 'button[type="submit"].btn-primary',
                    title: 'Simpan Perubahan',
                    text: 'Klik tombol Simpan untuk menerapkan pengaturan. Cache website akan otomatis diperbarui seketika.'
                }
            ];
        }

        // Default / Dashboard & All Other Admin Pages
        return [
            {
                selector: '#sidebar',
                sidebar: true,
                title: 'Selamat Datang di Admin Panel',
                text: 'Ini adalah panel kendali website PT Karmand Mitra Andalan. Gunakan menu di sebelah kiri untuk mengelola seluruh konten website.'
            },
            {
                selector: '#sidebar a[href*="/admin/hero-sliders"]',
                sidebar: true,
                title: 'Banner Utama (Hero Sliders)',
                text: 'Kelola slide gambar dan teks utama di Beranda. Foto yang diunggah otomatis dioptimalkan ke WebP.'
            },
            {
                selector: '#sidebar a[href*="/admin/products"]',
                sidebar: true,
                title: 'Katalog Produk & Urutan Tampil',
                text: 'Tambah, ubah, nonaktifkan, atau geser urutan tampil produk (drag-and-drop) melalui menu Products.'
            },
            {
                selector: '#sidebar a[href*="/admin/portfolios"]',
                sidebar: true,
                title: 'Portofolio & Artikel Blog',
                text: 'Unggah dokumentasi proyek di Portfolio dan publikasikan artikel edukasi di Blog Posts.'
            },
            {
                selector: '#sidebar a[href*="/admin/settings"]',
                sidebar: true,
                title: 'Pengaturan Global & Katalog PDF',
                text: 'Atur nomor telepon, WhatsApp, tautan media sosial, serta 6 file PDF katalog & Company Profile di menu Settings.'
            },
            {
                selector: '#btnStartTour',
                title: 'Butuh Panduan Lagi?',
                text: 'Klik tombol Panduan kapan saja di halaman mana pun (termasuk halaman Products dan Settings) untuk melihat panduan khusus halaman tersebut.'
            }
        ];
    }

    var state = {
        active: false,
        steps: [],
        index: 0,
        backdrop: null,
        spotlight: null,
        popover: null
    };

    function isMobile() {
        return window.innerWidth <= 768;
    }

    function setMobileSidebar(open) {
        if (!isMobile()) return;
        var laravelSidebar = document.getElementById('sidebar');
        var laravelOverlay = document.getElementById('sidebarOverlay');
        if (laravelSidebar) {
            laravelSidebar.classList.toggle('active', open);
            if (laravelOverlay) laravelOverlay.classList.toggle('active', open);
            document.body.style.overflow = open ? 'hidden' : '';
            return;
        }
        var mockupSide = document.getElementById('side');
        if (mockupSide) {
            mockupSide.classList.toggle('open', open);
        }
    }

    function createElements() {
        state.backdrop = document.createElement('div');
        state.backdrop.className = 'km-tour-backdrop';
        state.backdrop.addEventListener('click', endTour);

        state.spotlight = document.createElement('div');
        state.spotlight.className = 'km-tour-spotlight';

        state.popover = document.createElement('div');
        state.popover.className = 'km-tour-popover';
        state.popover.setAttribute('role', 'dialog');
        state.popover.setAttribute('aria-modal', 'true');
        state.popover.addEventListener('click', function (e) { e.stopPropagation(); });

        document.body.appendChild(state.backdrop);
        document.body.appendChild(state.spotlight);
        document.body.appendChild(state.popover);
    }

    function positionCurrentStep() {
        if (!state.active || !state.steps.length) return;
        var step = state.steps[state.index];
        var el = document.querySelector(step.selector);
        if (!el) return;

        var rect = el.getBoundingClientRect();
        var pad = 6;
        var top = Math.max(4, rect.top - pad);
        var left = Math.max(4, rect.left - pad);
        var width = Math.min(window.innerWidth - left - 4, rect.width + pad * 2);
        var height = Math.min(window.innerHeight - top - 4, rect.height + pad * 2);

        state.spotlight.style.top = top + 'px';
        state.spotlight.style.left = left + 'px';
        state.spotlight.style.width = Math.max(24, width) + 'px';
        state.spotlight.style.height = Math.max(24, height) + 'px';

        var pop = state.popover;
        var popRect = pop.getBoundingClientRect();
        var gap = 14;
        var popTop, popLeft;

        // Prefer right of sidebar on desktop, else below target, else above target
        if (step.sidebar && !isMobile() && (rect.right + gap + popRect.width < window.innerWidth - 12)) {
            popLeft = rect.right + gap;
            popTop = Math.min(Math.max(12, rect.top), window.innerHeight - popRect.height - 12);
        } else if (rect.bottom + gap + popRect.height < window.innerHeight - 12) {
            popTop = rect.bottom + gap;
            popLeft = Math.min(Math.max(12, rect.left), window.innerWidth - popRect.width - 12);
        } else if (rect.top - gap - popRect.height > 12) {
            popTop = rect.top - gap - popRect.height;
            popLeft = Math.min(Math.max(12, rect.left), window.innerWidth - popRect.width - 12);
        } else {
            popTop = Math.max(12, window.innerHeight - popRect.height - 16);
            popLeft = Math.max(12, (window.innerWidth - popRect.width) / 2);
        }

        pop.style.top = popTop + 'px';
        pop.style.left = popLeft + 'px';
    }

    function renderStep() {
        var step = state.steps[state.index];
        var el = document.querySelector(step.selector);
        if (!el) return;

        setMobileSidebar(!!step.sidebar);

        var total = state.steps.length;
        var pct = Math.round(((state.index + 1) / total) * 100);
        var isLast = state.index === total - 1;

        state.popover.innerHTML =
            '<div class="km-tour-head">' +
                '<span class="km-tour-badge">Panduan &middot; Langkah ' + (state.index + 1) + ' / ' + total + '</span>' +
                '<button type="button" class="km-tour-close" aria-label="Tutup panduan">&times;</button>' +
            '</div>' +
            '<div class="km-tour-progress"><div class="km-tour-progress-bar" style="width:' + pct + '%"></div></div>' +
            '<div class="km-tour-body">' +
                '<h4 class="km-tour-title">' + step.title + '</h4>' +
                '<p class="km-tour-text">' + step.text + '</p>' +
            '</div>' +
            '<div class="km-tour-foot">' +
                '<button type="button" class="km-tour-skip">Lewati</button>' +
                '<div class="km-tour-actions">' +
                    '<button type="button" class="km-tour-btn" data-tour-prev ' + (state.index === 0 ? 'disabled' : '') + '>Sebelumnya</button>' +
                    '<button type="button" class="km-tour-btn km-tour-btn-primary" data-tour-next>' + (isLast ? 'Selesai' : 'Lanjut &rarr;') + '</button>' +
                '</div>' +
            '</div>';

        state.popover.querySelector('.km-tour-close').addEventListener('click', endTour);
        state.popover.querySelector('.km-tour-skip').addEventListener('click', endTour);
        state.popover.querySelector('[data-tour-prev]').addEventListener('click', prevStep);
        state.popover.querySelector('[data-tour-next]').addEventListener('click', nextStep);

        if (!step.sidebar) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        // Allow sidebar transition / smooth scroll to settle
        setTimeout(positionCurrentStep, step.sidebar && isMobile() ? 320 : 180);
    }

    function nextStep() {
        if (state.index + 1 < state.steps.length) {
            state.index++;
            renderStep();
        } else {
            endTour();
        }
    }

    function prevStep() {
        if (state.index > 0) {
            state.index--;
            renderStep();
        }
    }

    function onKeyDown(e) {
        if (!state.active) return;
        if (e.key === 'Escape') endTour();
        else if (e.key === 'ArrowRight') nextStep();
        else if (e.key === 'ArrowLeft') prevStep();
    }

    function onResizeOrScroll() {
        if (state.active) positionCurrentStep();
    }

    function startTour() {
        if (state.active) endTour();
        var all = getSteps();
        var available = all.filter(function (s) { return !!document.querySelector(s.selector); });
        if (!available.length) return;

        state.steps = available;
        state.index = 0;
        state.active = true;

        createElements();
        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('resize', onResizeOrScroll);
        window.addEventListener('scroll', onResizeOrScroll, true);

        renderStep();
    }

    function endTour() {
        if (!state.active) return;
        state.active = false;
        setMobileSidebar(false);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('resize', onResizeOrScroll);
        window.removeEventListener('scroll', onResizeOrScroll, true);
        if (state.backdrop) state.backdrop.remove();
        if (state.spotlight) state.spotlight.remove();
        if (state.popover) state.popover.remove();
        state.backdrop = state.spotlight = state.popover = null;
    }

    window.KMAdminTour = { start: startTour, end: endTour };

    document.addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('#btnStartTour')) {
            e.preventDefault();
            startTour();
        }
    });
})();

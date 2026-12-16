// Portfolio PIN gate, multi-layer editor, media uploader, and persistence.

(function initPortfolioEditorModule() {
    const STORAGE_KEY = 'ndowe_portfolio_content_v1';
    const PIN_SHA256 = '472997d0b4b148e7901f650ddc99fb141492956ec22baeb1ad5483ff7cf800a1';
    const IDB_NAME = 'ndowe-portfolio-media';
    const IDB_STORE = 'media';

    const DEFAULT_PORTFOLIO_STATE = {
        headerBrandName: 'Jundan Arya P',
        home: {
            eyebrowName: 'JUNDAN ARYA P',
            eyebrowRole: 'CREATIVE WEB ENGINEER',
            titlePrefix: 'I design motion-first',
            titleHighlight: 'interfaces that feel alive.',
            descPrefix: 'Saya',
            descName: 'Jundan Arya P',
            descMid: ', kreator yang memadukan',
            phrases: [
                'editing video yang bercerita',
                'desain grafis yang berkarakter',
                'motion graphics yang dinamis',
                'color grading yang sinematik'
            ],
            descSuffix: 'dengan desain visual yang berkarakter.',
            primaryBtnLabel: 'Lihat Karya',
            secondaryBtnLabel: 'Tentang Saya',
            heroImage: 'asset/logo.png',
            tags: [
                'Editing video yang bercerita',
                'Desain visual berkarakter',
                'Motion yang dinamis'
            ]
        },
        about: {
            kicker: 'TENTANG SAYA',
            title: 'Profil Kreator',
            location: 'Jakarta & Bandung, Indonesia',
            profileImage: 'asset/about/profile.JPG?v=2',
            name: 'Jundan Arya P',
            role: 'Senior Graphic Designer & Video Editor',
            availability: 'Available for Freelance & Studio',
            infoRows: [
                { icon: 'briefcase', label: 'Pengalaman', value: '5+ Tahun Profesional' },
                { icon: 'graduation-cap', label: 'Pendidikan', value: 'S1 Desain Komunikasi Visual' },
                { icon: 'globe', label: 'Bahasa', value: 'Indonesia, Inggris' }
            ],
            ctaLabel: 'Hubungi Saya',
            cvLabel: 'CV',
            cvToastMessage: 'Mengunduh CV Jundan Arya Pratama (PDF)...',
            cvUrl: 'asset/about/CV_Jundan_Arya_Pratama.pdf',
            storyTitle: 'Menghidupkan Identitas Visual Lewat Desain & Gerak',
            storyParagraphs: [
                'Saya adalah seorang praktisi kreatif multidisiplin yang berfokus pada Desain Grafis dan Editing Video. Saya percaya bahwa desain yang kuat bukan sekadar estetika visual, melainkan bagaimana setiap warna, tipografi, dan potongan adegan mampu menyampaikan pesan secara emosional dan tepat sasaran.',
                'Selama berkarier, saya telah menangani ratusan produksi iklan digital, video profil perusahaan, konten media sosial berkinerja tinggi, hingga perancangan sistem identitas visual (brand guidelines) dan kemasan produk.'
            ],
            stats: [
                { value: '180+', label: 'Proyek Selesai' },
                { value: '65+', label: 'Klien & Brand' },
                { value: '99%', label: 'Kepuasan Klien' }
            ],
            experienceTitle: 'Ringkasan Pengalaman Kerja',
            experiences: [
                {
                    role: 'Video Editor & Graphic Designer',
                    company: 'PT Amerta Indah Otsuka',
                    period: '',
                    description: [
                        'Video Editing & Production',
                        '• Memproduksi dan mengedit video profesional untuk kebutuhan perusahaan, dokumentasi, serta publikasi internal.',
                        '• Mendokumentasikan dan mengolah konten visual untuk berbagai kegiatan perusahaan, termasuk event, acara perlombaan, dan kegiatan hiburan karyawan.',
                        '• Mengembangkan video kreatif dengan teknik editing, motion graphics, visual effects, dan elemen 3D untuk menghasilkan konten yang menarik dan komunikatif.',
                        '• Mengolah materi audiovisual menjadi tayangan berkualitas dengan memperhatikan alur cerita, komposisi visual, transisi, audio, dan color grading.',
                        '',
                        'Graphic Design & Visual Communication',
                        '• Merancang berbagai kebutuhan desain visual perusahaan, meliputi logo, banner, merchandise, dan desain pakaian.',
                        '• Membuat desain kaos dan seragam untuk mendukung identitas visual serta kebutuhan kegiatan perusahaan.',
                        '• Mengembangkan elemen visual berbasis 3D, termasuk desain 3D lettering dan visual branding.',
                        '• Menghasilkan materi desain yang kreatif, profesional, dan sesuai dengan identitas serta standar visual perusahaan.'
                    ].join('\n')
                }
            ]
        },
        skill: {
            kicker: '03 // KEAHLIAN & PERANGKAT',
            title: 'Keahlian Desain & Editing Video',
            subtitle: 'Alur kerja pascaproduksi & desain visual standar industri',
            groups: [
                {
                    icon: 'film',
                    title: 'Video Editing & Motion',
                    subtitle: 'Cutting, Color Grading & Keyframe Motion',
                    items: [
                        { name: 'Adobe Premiere Pro', percent: 96 },
                        { name: 'Adobe After Effects', percent: 92 },
                        { name: 'DaVinci Resolve Studio (Color Grading)', percent: 90 },
                        { name: 'CapCut Pro (Reels, TikTok & Shorts)', percent: 95 }
                    ]
                },
                {
                    icon: 'palette',
                    title: 'Desain Grafis & Branding',
                    subtitle: 'Identitas Visual, Poster & Komposisi',
                    items: [
                        { name: 'Adobe Illustrator (Logo & Vektor)', percent: 95 },
                        { name: 'Adobe Photoshop (Retouching & Key Visual)', percent: 94 },
                        { name: 'Figma (Social Media System & Layout)', percent: 91 },
                        { name: 'Blender 3D (Product & Title Render)', percent: 83 }
                    ]
                }
            ],
            supportLabel: 'Keahlian Pendukung:',
            supportTags: [
                'Sound Design & Foley',
                'Speed Ramping',
                'Custom LUTs',
                'Packaging Mockup',
                'YouTube Thumbnail CTR'
            ]
        },
        project: {
            kicker: '04 // PORTOFOLIO KARYA',
            title: 'Proyek Pilihan',
            items: []
        },
        colorgrade: {
            kicker: '05 // COLOR GRADING',
            title: 'Transformasi RAW Log ke Sinematik 8K',
            subtitle: 'Bandingkan hasil color grading pada karya Anda. Setiap foto ditampilkan utuh mengikuti rasio aslinya.',
            cases: []
        },
        contact: {
            kicker: '06 // HUBUNGI SAYA',
            title: 'Get In Touch',
            badge: 'Siap menerima proyek freelance & kolaborasi brand',
            introTitle: 'Mari Diskusikan Ide Visual Anda',
            introDesc: 'Butuh editor video komersial, animasi logo, atau perancangan ulang identitas visual brand Anda? Kirimkan pesan singkat dan saya akan segera merespons.',
            email: 'okjnd439@gmail.com',
            studio: 'Kota Pasuruan, Indonesia',
            whatsappNumber: '6285133202006',
            whatsappDisplay: '0851-3320-2006',
            instagramHandle: '@1ndowee',
            instagramUrl: 'https://www.instagram.com/1ndowee/',
            tiktokHandle: '@t3lorr',
            tiktokUrl: 'https://www.tiktok.com/@t3lorr',
            serviceOptions: [
                { value: 'Editing Video', label: 'Editing Video (Iklan, YouTube, Reels)' },
                { value: 'Motion Graphics', label: 'Motion Graphics & Animasi' },
                { value: 'Desain Grafis', label: 'Desain Grafis & Brand Identity' },
                { value: 'Desain & Video', label: 'Paket Lengkap Desain + Video' }
            ],
            waBtnLabel: 'Kirim via WhatsApp',
            emailBtnLabel: 'Kirim via Email'
        }
    };

    const objectUrlCache = new Map();
    let portfolioState = cloneData(DEFAULT_PORTFOLIO_STATE);
    let editorDraft = null;
    let activeEditorTab = 'home';
    let isEditMode = false;
    let unlockedPin = '';
    let hasRemoteApi = false;

    function cloneData(value) {
        return JSON.parse(JSON.stringify(value));
    }

    function escapeHtml(value) {
        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function mergePortfolioState(raw) {
        const base = cloneData(DEFAULT_PORTFOLIO_STATE);
        if (!raw || typeof raw !== 'object') return base;
        if (typeof raw.headerBrandName === 'string') base.headerBrandName = raw.headerBrandName;

        ['home', 'about', 'skill', 'project', 'colorgrade', 'contact'].forEach((section) => {
            if (raw[section] && typeof raw[section] === 'object') {
                Object.assign(base[section], raw[section]);
            }
        });

        base.home.phrases = Array.isArray(raw.home?.phrases) ? raw.home.phrases : base.home.phrases;
        base.home.tags = Array.isArray(raw.home?.tags) ? raw.home.tags : base.home.tags;
        base.about.infoRows = Array.isArray(raw.about?.infoRows) ? raw.about.infoRows : base.about.infoRows;
        base.about.storyParagraphs = Array.isArray(raw.about?.storyParagraphs) ? raw.about.storyParagraphs : base.about.storyParagraphs;
        base.about.stats = Array.isArray(raw.about?.stats) ? raw.about.stats : base.about.stats;
        base.about.experiences = Array.isArray(raw.about?.experiences) ? raw.about.experiences : base.about.experiences;
        base.skill.groups = Array.isArray(raw.skill?.groups) ? raw.skill.groups : base.skill.groups;
        base.skill.supportTags = Array.isArray(raw.skill?.supportTags) ? raw.skill.supportTags : base.skill.supportTags;
        base.project.items = Array.isArray(raw.project?.items) ? raw.project.items : [];
        base.colorgrade.cases = Array.isArray(raw.colorgrade?.cases) ? raw.colorgrade.cases : [];
        base.contact.serviceOptions = Array.isArray(raw.contact?.serviceOptions) ? raw.contact.serviceOptions : base.contact.serviceOptions;
        return base;
    }

    function sha256Fallback(ascii) {
        const rightRotate = (value, amount) => (value >>> amount) | (value << (32 - amount));
        const mathPow = Math.pow;
        const maxWord = mathPow(2, 32);
        const words = [];
        const asciiBitLength = ascii.length * 8;
        let hash = sha256Fallback.h || [];
        let k = sha256Fallback.k || [];
        let primeCounter = k.length;
        const isComposite = {};

        for (let candidate = 2; primeCounter < 64; candidate++) {
            if (!isComposite[candidate]) {
                for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
                hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
                k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
            }
        }
        sha256Fallback.h = hash = hash.slice(0, 8);
        sha256Fallback.k = k;

        let msg = ascii + '\x80';
        while ((msg.length % 64) - 56) msg += '\x00';
        for (let i = 0; i < msg.length; i++) {
            const j = msg.charCodeAt(i);
            words[i >> 2] |= j << (((3 - i) % 4) * 8);
        }
        words[words.length] = (asciiBitLength / maxWord) | 0;
        words[words.length] = asciiBitLength;

        const w = new Array(64);
        for (let j = 0; j < words.length;) {
            const oldHash = hash.slice(0);
            for (let i = 0; i < 64; i++) {
                if (i < 16) w[i] = words[j + i] | 0;
                else {
                    const gamma0x = w[i - 15];
                    const gamma0 = rightRotate(gamma0x, 7) ^ rightRotate(gamma0x, 18) ^ (gamma0x >>> 3);
                    const gamma1x = w[i - 2];
                    const gamma1 = rightRotate(gamma1x, 17) ^ rightRotate(gamma1x, 19) ^ (gamma1x >>> 10);
                    w[i] = (w[i - 16] + gamma0 + w[i - 7] + gamma1) | 0;
                }
                const ch = (hash[4] & hash[5]) ^ (~hash[4] & hash[6]);
                const maj = (hash[0] & hash[1]) ^ (hash[0] & hash[2]) ^ (hash[1] & hash[2]);
                const sigma0 = rightRotate(hash[0], 2) ^ rightRotate(hash[0], 13) ^ rightRotate(hash[0], 22);
                const sigma1 = rightRotate(hash[4], 6) ^ rightRotate(hash[4], 11) ^ rightRotate(hash[4], 25);
                const t1 = (hash[7] + sigma1 + ch + k[i] + w[i]) | 0;
                const t2 = (sigma0 + maj) | 0;
                hash = [(t1 + t2) | 0, hash[0], hash[1], hash[2], (hash[3] + t1) | 0, hash[4], hash[5], hash[6]];
            }
            for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
            j += 16;
        }
        return hash.map((val) => ('00000000' + (val >>> 0).toString(16)).slice(-8)).join('');
    }

    async function hashPin(pin) {
        if (window.crypto && window.crypto.subtle) {
            try {
                const encoded = new TextEncoder().encode(pin);
                const digest = await window.crypto.subtle.digest('SHA-256', encoded);
                return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
            } catch (_) {
                // Fall back to pure JS SHA-256 in insecure contexts.
            }
        }
        return sha256Fallback(unescape(encodeURIComponent(pin)));
    }

    function openMediaDb() {
        return new Promise((resolve, reject) => {
            if (!window.indexedDB) {
                reject(new Error('IndexedDB tidak tersedia.'));
                return;
            }
            const req = window.indexedDB.open(IDB_NAME, 1);
            req.onupgradeneeded = () => {
                const db = req.result;
                if (!db.objectStoreNames.contains(IDB_STORE)) {
                    db.createObjectStore(IDB_STORE);
                }
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error || new Error('Gagal membuka penyimpanan media lokal.'));
        });
    }

    async function saveBlobToIdb(blob) {
        const db = await openMediaDb();
        const key = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
        await new Promise((resolve, reject) => {
            const tx = db.transaction(IDB_STORE, 'readwrite');
            tx.objectStore(IDB_STORE).put(blob, key);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error || new Error('Gagal menyimpan file media.'));
        });
        const idbRef = `idb://${key}`;
        objectUrlCache.set(idbRef, URL.createObjectURL(blob));
        return idbRef;
    }

    async function resolveMediaUrl(src) {
        if (!src || typeof src !== 'string') return '';
        if (!src.startsWith('idb://')) return src;
        if (objectUrlCache.has(src)) return objectUrlCache.get(src);

        try {
            const key = src.slice(6);
            const db = await openMediaDb();
            const blob = await new Promise((resolve, reject) => {
                const tx = db.transaction(IDB_STORE, 'readonly');
                const req = tx.objectStore(IDB_STORE).get(key);
                req.onsuccess = () => resolve(req.result || null);
                req.onerror = () => reject(req.error);
            });
            if (!blob) return '';
            const url = URL.createObjectURL(blob);
            objectUrlCache.set(src, url);
            return url;
        } catch (_) {
            return '';
        }
    }
    window.resolveMediaUrl = resolveMediaUrl;

    async function hydrateMediaElements(root = document) {
        const targets = root.querySelectorAll('[data-media-src]');
        for (const el of targets) {
            const raw = el.getAttribute('data-media-src') || '';
            const resolved = await resolveMediaUrl(raw);
            if (resolved && el.getAttribute('src') !== resolved) {
                el.setAttribute('src', resolved);
            }
        }
    }
    window.hydrateMediaElements = hydrateMediaElements;

    async function uploadPortfolioFile(file, folder) {
        if (window.location.protocol !== 'file:' && unlockedPin) {
            try {
                const res = await fetch('/api/portfolio', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        action: 'create-upload-url',
                        pin: unlockedPin,
                        folder,
                        filename: file.name,
                        contentType: file.type || 'application/octet-stream'
                    })
                });
                if (res.ok) {
                    const data = await res.json();
                    if (data && data.signedUrl && data.publicUrl) {
                        const uploadRes = await fetch(data.signedUrl, {
                            method: 'PUT',
                            headers: { 'Content-Type': file.type || 'application/octet-stream' },
                            body: file
                        });
                        if (uploadRes.ok) {
                            return { url: data.publicUrl, remote: true };
                        }
                    }
                }
            } catch (_) {
                // Fall back to IndexedDB when running statically without Vercel API.
            }
        }
        const idbUrl = await saveBlobToIdb(file);
        return { url: idbUrl, remote: false };
    }

    async function verifyEditPin(pin) {
        const cleanPin = String(pin || '').trim();
        if (!cleanPin) return { ok: false, error: 'PIN wajib diisi.' };

        if (window.location.protocol !== 'file:') {
            try {
                const res = await fetch('/api/portfolio', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ action: 'verify-pin', pin: cleanPin })
                });
                if (res.ok) {
                    hasRemoteApi = true;
                    return { ok: true };
                }
                if (res.status === 401) {
                    hasRemoteApi = true;
                    return { ok: false, error: 'PIN salah. Silakan coba lagi.' };
                }
            } catch (_) {
                // Static server fallback below.
            }
        }

        const digest = await hashPin(cleanPin);
        if (digest === PIN_SHA256) return { ok: true };
        return { ok: false, error: 'PIN salah. Silakan coba lagi.' };
    }

    function saveLocalPortfolioState(state) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (_) {
            // Ignore storage quota errors cleanly.
        }
    }

    function loadLocalPortfolioState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return null;
            return mergePortfolioState(JSON.parse(raw));
        } catch (_) {
            return null;
        }
    }

    async function persistPortfolioState(nextState, silent = false) {
        portfolioState = mergePortfolioState(nextState);
        saveLocalPortfolioState(portfolioState);
        applyPortfolioState();

        let savedRemote = false;
        if (window.location.protocol !== 'file:' && unlockedPin) {
            try {
                const res = await fetch('/api/portfolio', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        action: 'save',
                        pin: unlockedPin,
                        content: portfolioState
                    })
                });
                if (res.ok) {
                    hasRemoteApi = true;
                    savedRemote = true;
                } else if (res.status === 401) {
                    lockEditMode();
                    if (typeof showToast === 'function') showToast('PIN tidak valid atau sesi edit terkunci.');
                    return false;
                }
            } catch (_) {
                // Local-only fallback when API is unavailable.
            }
        }

        if (!silent && typeof showToast === 'function') {
            showToast(savedRemote
                ? 'Perubahan tersimpan ke Supabase & tampil untuk semua pengunjung.'
                : 'Perubahan tersimpan di browser lokal.');
        }
        updateEditorStorageStatus();
        return true;
    }

    async function loadRemotePortfolioState() {
        if (window.location.protocol === 'file:') return;
        try {
            const res = await fetch('/api/portfolio', { cache: 'no-store' });
            if (!res.ok) return;
            hasRemoteApi = true;
            const data = await res.json();
            if (data && data.content) {
                portfolioState = mergePortfolioState(data.content);
                saveLocalPortfolioState(portfolioState);
                applyPortfolioState();
            }
        } catch (_) {
            // Static local server does not serve /api/portfolio.
        }
    }

    function setText(id, value) {
        const el = document.getElementById(id);
        if (el) el.textContent = value ?? '';
    }

    function applyPortfolioState() {
        if (typeof window.cancelAllTabTypewriters === 'function') {
            window.cancelAllTabTypewriters();
        }
        const s = portfolioState;

        setText('header-brand-name', s.headerBrandName);

        // Layer 1: Home
        setText('home-eyebrow-name', s.home.eyebrowName);
        setText('home-eyebrow-role', s.home.eyebrowRole);
        setText('home-title-prefix', s.home.titlePrefix);
        setText('home-title-highlight', s.home.titleHighlight);
        setText('home-desc-prefix', s.home.descPrefix);
        setText('home-desc-name', s.home.descName);
        setText('home-desc-mid', s.home.descMid);
        setText('home-desc-suffix', s.home.descSuffix);
        setText('home-primary-btn-label', s.home.primaryBtnLabel);
        setText('home-secondary-btn-label', s.home.secondaryBtnLabel);

        if (Array.isArray(s.home.phrases) && s.home.phrases.length) {
            window.homeDynamicPhrases = s.home.phrases.filter(Boolean);
            const roleEl = document.getElementById('home-dynamic-role');
            if (roleEl && window.homeDynamicPhrases.length) {
                roleEl.textContent = window.homeDynamicPhrases[0];
            }
        }

        const heroImg = document.getElementById('home-hero-img');
        if (heroImg) {
            heroImg.setAttribute('data-media-src', s.home.heroImage || 'asset/logo.png');
            if (!(s.home.heroImage || '').startsWith('idb://')) {
                heroImg.src = s.home.heroImage || 'asset/logo.png';
            }
        }

        const tagsContainer = document.getElementById('home-hero-tags');
        if (tagsContainer) {
            tagsContainer.innerHTML = (s.home.tags || [])
                .filter((tag) => String(tag || '').trim() !== '')
                .map((tag) => `<span>• ${escapeHtml(tag)}</span>`)
                .join('');
        }

        // Layer 2: About Me
        setText('about-kicker', s.about.kicker);
        setText('about-title', s.about.title);
        setText('about-location', s.about.location);
        setText('about-name', s.about.name);
        setText('about-role', s.about.role);
        setText('about-availability', s.about.availability);
        setText('about-cta-label', s.about.ctaLabel);
        setText('about-cv-label', s.about.cvLabel);
        setText('about-story-title', s.about.storyTitle);
        setText('about-experience-title', s.about.experienceTitle);

        const profileImg = document.getElementById('about-profile-img');
        if (profileImg) {
            profileImg.setAttribute('data-media-src', s.about.profileImage || 'asset/about/profile.JPG?v=2');
            if (!(s.about.profileImage || '').startsWith('idb://')) {
                const resolvedProfile = (!s.about.profileImage || s.about.profileImage === 'asset/about/profile.JPG')
                    ? 'asset/about/profile.JPG?v=2'
                    : s.about.profileImage;
                profileImg.src = resolvedProfile;
            }
        }

        const cvBtn = document.getElementById('about-cv-btn');
        if (cvBtn) {
            const cvTarget = s.about.cvUrl || 'asset/about/CV_Jundan_Arya_Pratama.pdf';
            cvBtn.dataset.toastMessage = s.about.cvToastMessage || 'Mengunduh CV Jundan Arya Pratama (PDF)...';
            if (cvBtn.tagName === 'A') {
                cvBtn.setAttribute('href', cvTarget);
                cvBtn.setAttribute('download', 'CV_Jundan_Arya_Pratama.pdf');
            }
        }

        const infoList = document.getElementById('about-info-list');
        if (infoList) {
            infoList.innerHTML = (s.about.infoRows || []).map((row) => `
                <div class="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 py-1">
                    <span class="text-slate-400 flex min-w-0 items-center gap-2"><i data-lucide="${escapeHtml(row.icon || 'info')}" class="w-3.5 h-3.5 shrink-0"></i> ${escapeHtml(row.label)}</span>
                    <span class="text-white font-semibold text-right max-w-[58%]">${escapeHtml(row.value)}</span>
                </div>
            `).join('');
        }

        const storyContainer = document.getElementById('about-story-paragraphs');
        if (storyContainer) {
            storyContainer.innerHTML = (s.about.storyParagraphs || []).map((para, idx) => `
                <p class="text-sm ${idx === 0 ? 'text-slate-200/90' : 'text-slate-300'} leading-relaxed">${escapeHtml(para)}</p>
            `).join('');
        }

        const statsGrid = document.getElementById('about-stats-grid');
        if (statsGrid) {
            statsGrid.innerHTML = (s.about.stats || []).map((stat) => `
                <div class="rounded-2xl bg-white/[0.06] border border-white/15 p-4 text-center">
                    <div class="text-2xl sm:text-3xl font-extrabold text-white">${escapeHtml(stat.value)}</div>
                    <div class="text-xs text-slate-300 mt-1">${escapeHtml(stat.label)}</div>
                </div>
            `).join('');
        }

        const expList = document.getElementById('about-experience-list');
        if (expList) {
            expList.innerHTML = (s.about.experiences || []).map((exp, idx) => `
                <div class="flex flex-col sm:flex-row sm:items-center justify-between p-2.5 rounded-xl bg-black/25 border border-white/10">
                    <div class="min-w-0">
                        <div class="font-bold text-white">${escapeHtml(exp.role)}</div>
                        <div class="text-slate-400">${escapeHtml(exp.company)}</div>
                        ${exp.description ? `<div class="text-slate-300 mt-2 leading-relaxed whitespace-pre-line">${escapeHtml(exp.description.trim())}</div>` : ''}
                    </div>
                    ${exp.period ? `<span class="font-mono text-[11px] mt-1 sm:mt-0 shrink-0 ${idx === 0 ? '' : 'text-slate-400'}" ${idx === 0 ? 'style="color: var(--accent-primary);"' : ''}>${escapeHtml(exp.period)}</span>` : ''}
                </div>
            `).join('');
        }

        // Layer 3: Skill
        setText('skill-kicker', s.skill.kicker);
        setText('skill-title', s.skill.title);
        setText('skill-subtitle', s.skill.subtitle);
        setText('skill-support-label', s.skill.supportLabel);

        const skillGroupsGrid = document.getElementById('skill-groups-grid');
        if (skillGroupsGrid) {
            skillGroupsGrid.innerHTML = (s.skill.groups || []).map((group, idx) => `
                <div class="${idx % 2 === 0 ? 'smooth-reveal-left' : 'smooth-reveal-right'} rounded-2xl bg-slate-950/50 border border-white/15 p-6 space-y-5" style="--stagger: ${idx + 2};">
                    <div class="flex items-center gap-3 pb-3 border-b border-white/10">
                        <div class="w-10 h-10 rounded-xl flex items-center justify-center border border-white/20" style="background-color: var(--accent-soft-bg); color: var(--accent-primary);">
                            <i data-lucide="${escapeHtml(group.icon || 'layers')}" class="w-5 h-5"></i>
                        </div>
                        <div>
                            <h3 class="text-base font-bold text-white">${escapeHtml(group.title)}</h3>
                            <p class="text-xs text-slate-300">${escapeHtml(group.subtitle)}</p>
                        </div>
                    </div>
                    <div class="space-y-4">
                        ${(group.items || []).map((item) => {
                            const pct = Math.max(0, Math.min(100, Number(item.percent) || 0));
                            return `
                                <div>
                                    <div class="flex justify-between text-xs font-medium mb-1.5">
                                        <span class="text-white">${escapeHtml(item.name)}</span>
                                        <span class="font-mono" style="color: var(--accent-primary);">${pct}%</span>
                                    </div>
                                    <div class="h-2 rounded-full bg-white/10 overflow-hidden">
                                        <div class="skill-progress-fill h-full rounded-full" style="--target-width: ${pct}%;"></div>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `).join('');
        }

        const supportTags = document.getElementById('skill-support-tags');
        if (supportTags) {
            supportTags.innerHTML = (s.skill.supportTags || [])
                .filter((tag) => String(tag || '').trim() !== '')
                .map((tag) => `<span class="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs text-slate-200">${escapeHtml(tag)}</span>`)
                .join('');
        }

        // Layer 4: Project
        setText('project-kicker', s.project.kicker);
        setText('project-title', s.project.title);
        if (typeof window.setProjectsData === 'function') {
            window.setProjectsData(s.project.items || []);
        }

        // Layer 5: Color Grade
        setText('colorgrade-kicker', s.colorgrade.kicker);
        setText('colorgrade-title', s.colorgrade.title);
        setText('colorgrade-subtitle', s.colorgrade.subtitle);
        renderColorGradeCases(s.colorgrade.cases || []);

        // Layer 6: Contact
        setText('contact-kicker', s.contact.kicker);
        setText('contact-title', s.contact.title);
        setText('contact-badge', s.contact.badge);
        setText('contact-intro-title', s.contact.introTitle);
        setText('contact-intro-desc', s.contact.introDesc);
        setText('contact-email-display', s.contact.email);
        setText('contact-studio-display', s.contact.studio);
        setText('contact-wa-display', s.contact.whatsappDisplay);
        setText('contact-ig-display', s.contact.instagramHandle);
        setText('contact-tt-display', s.contact.tiktokHandle);
        setText('contact-wa-btn-label', s.contact.waBtnLabel);
        setText('contact-email-btn-label', s.contact.emailBtnLabel);

        const waDigits = String(s.contact.whatsappNumber || '').replace(/[^0-9]/g, '');
        const waLink = document.getElementById('contact-wa-link');
        if (waLink) waLink.href = `https://wa.me/${waDigits}`;
        const igLink = document.getElementById('contact-ig-link');
        if (igLink) igLink.href = s.contact.instagramUrl || '#';
        const ttLink = document.getElementById('contact-tt-link');
        if (ttLink) ttLink.href = s.contact.tiktokUrl || '#';

        window.portfolioContactConfig = {
            email: s.contact.email,
            whatsappNumber: waDigits
        };

        const selectEl = document.getElementById('project-type');
        if (selectEl) {
            const currentVal = selectEl.value;
            selectEl.innerHTML = (s.contact.serviceOptions || []).map((opt) =>
                `<option value="${escapeHtml(opt.value)}">${escapeHtml(opt.label)}</option>`
            ).join('');
            if ((s.contact.serviceOptions || []).some((opt) => opt.value === currentVal)) {
                selectEl.value = currentVal;
            }
        }

        hydrateMediaElements(document);
        if (window.lucide) lucide.createIcons();
    }

    function renderColorGradeCases(cases) {
        const grid = document.getElementById('raw-case-grid');
        if (!grid) return;

        if (!cases.length) {
            grid.innerHTML = `
                <div class="empty-state-box">
                    <i data-lucide="sliders-horizontal" class="w-8 h-8 text-slate-400"></i>
                    <h4>Belum ada karya Color Grading</h4>
                    <p>Masuk ke mode Edit menggunakan PIN untuk mengunggah foto Before (RAW Log) dan After (Sinematik) Anda sendiri.</p>
                    <button type="button" class="layer-edit-chip" data-action="open-layer-editor" data-editor-tab="colorgrade">
                        <i data-lucide="plus-circle" class="w-3.5 h-3.5"></i>
                        <span>Upload Before / After</span>
                    </button>
                </div>
            `;
            if (window.lucide) lucide.createIcons();
            return;
        }

        grid.innerHTML = cases.map((item) => {
            const ratioClass = item.aspect === 'landscape' ? 'is-landscape' : item.aspect === 'square' ? 'is-square' : 'is-portrait';
            const beforeSrc = String(item.beforeSrc || '');
            const afterSrc = String(item.afterSrc || '');
            return `
                <article class="raw-case-card" data-colorgrade-id="${escapeHtml(item.id)}">
                    <header class="raw-case-heading">
                        <span class="project-kicker">${escapeHtml(item.kicker || 'CASE')}</span>
                        <h3>${escapeHtml(item.title || 'Color Grade')}</h3>
                    </header>
                    <div class="raw-compare" data-raw-compare>
                        <div class="raw-compare-frame ${ratioClass}" style="--compare-position:50%;" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-label="Geser pembatas untuk membandingkan sebelum dan sesudah">
                            <img class="raw-compare-image" data-media-src="${escapeHtml(beforeSrc)}" src="${beforeSrc.startsWith('idb://') ? '' : escapeHtml(beforeSrc)}" alt="${escapeHtml(item.title)} sebelum color grading" loading="lazy">
                            <div class="raw-compare-after">
                                <img class="raw-compare-image" data-media-src="${escapeHtml(afterSrc)}" src="${afterSrc.startsWith('idb://') ? '' : escapeHtml(afterSrc)}" alt="${escapeHtml(item.title)} sesudah color grading" loading="lazy">
                            </div>
                            <span class="raw-compare-label is-before">${escapeHtml(item.beforeLabel || 'BEFORE / RAW LOG')}</span>
                            <span class="raw-compare-label is-after">${escapeHtml(item.afterLabel || 'AFTER / CINEMATIC 8K')}</span>
                            <span class="raw-compare-divider" aria-hidden="true"></span>
                        </div>
                    </div>
                    <div class="card-edit-actions">
                        <button type="button" class="card-edit-btn" data-action="edit-colorgrade-item" data-case-id="${escapeHtml(item.id)}"><i data-lucide="pencil" class="w-3 h-3"></i><span>Edit</span></button>
                        <button type="button" class="card-edit-btn is-danger" data-action="delete-colorgrade-item" data-case-id="${escapeHtml(item.id)}"><i data-lucide="trash-2" class="w-3 h-3"></i><span>Hapus</span></button>
                    </div>
                </article>
            `;
        }).join('');

        hydrateMediaElements(grid);
        if (typeof initBeforeAfterSlider === 'function') {
            initBeforeAfterSlider();
        }
        if (window.lucide) lucide.createIcons();
    }

    function updateEditModeUi() {
        document.body.classList.toggle('is-edit-mode', isEditMode);
        const editBar = document.getElementById('edit-mode-bar');
        if (editBar) editBar.classList.toggle('hidden', !isEditMode);

        const menuEditBtn = document.getElementById('macos-menu-edit-btn');
        if (menuEditBtn) {
            menuEditBtn.title = isEditMode ? 'Buka Editor Konten' : 'Masuk Mode Edit (Perlu PIN)';
        }
        if (window.lucide) lucide.createIcons();
    }

    function openPinModal() {
        const modal = document.getElementById('pin-modal');
        const input = document.getElementById('edit-pin-input');
        const errorEl = document.getElementById('pin-error-msg');
        if (!modal) return;
        if (errorEl) {
            errorEl.textContent = '';
            errorEl.classList.add('hidden');
        }
        if (input) input.value = '';
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        setTimeout(() => input && input.focus(), 40);
    }

    function closePinModal() {
        const modal = document.getElementById('pin-modal');
        if (!modal) return;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }

    function lockEditMode() {
        isEditMode = false;
        unlockedPin = '';
        closeEditorModal();
        updateEditModeUi();
        if (typeof showToast === 'function') showToast('Mode Edit dikunci.');
    }

    function updateEditorStorageStatus() {
        const el = document.getElementById('editor-storage-status');
        if (!el) return;
        el.textContent = hasRemoteApi
            ? 'Terhubung ke Supabase: hasil edit & upload tersimpan untuk semua pengunjung.'
            : 'Mode lokal: hasil edit & upload tersimpan di browser ini (dan otomatis sinkron ke Supabase saat deploy di Vercel).';
    }

    function getActiveLayerKey() {
        const viewport = document.getElementById('macbook-viewport');
        return (viewport && viewport.getAttribute('data-active-tab')) || 'home';
    }

    function openEditorModal(tab = getActiveLayerKey()) {
        if (!isEditMode) {
            openPinModal();
            return;
        }
        editorDraft = cloneData(portfolioState);
        activeEditorTab = ['home', 'about', 'skill', 'project', 'colorgrade', 'contact'].includes(tab) ? tab : 'home';
        const modal = document.getElementById('portfolio-editor-modal');
        if (!modal) return;
        updateEditorStorageStatus();
        renderEditorTabs();
        renderEditorBody();
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }

    function closeEditorModal() {
        const modal = document.getElementById('portfolio-editor-modal');
        if (!modal) return;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        editorDraft = null;
    }

    function renderEditorTabs() {
        document.querySelectorAll('[data-editor-tab-btn]').forEach((btn) => {
            btn.classList.toggle('is-active', btn.getAttribute('data-editor-tab-btn') === activeEditorTab);
        });
    }

    function getByPath(obj, path) {
        return path.split('.').reduce((acc, part) => (acc == null ? undefined : acc[part]), obj);
    }

    function setByPath(obj, path, value) {
        const parts = path.split('.');
        let curr = obj;
        for (let i = 0; i < parts.length - 1; i++) {
            const key = parts[i];
            if (curr[key] == null) curr[key] = {};
            curr = curr[key];
        }
        curr[parts[parts.length - 1]] = value;
    }

    function fieldInput(label, path, value, placeholder = '') {
        return `
            <div class="editor-field">
                <label>${escapeHtml(label)}</label>
                <input type="text" class="editor-input" data-draft-path="${escapeHtml(path)}" value="${escapeHtml(value ?? '')}" placeholder="${escapeHtml(placeholder)}">
            </div>
        `;
    }

    function fieldTextarea(label, path, value, placeholder = '') {
        return `
            <div class="editor-field">
                <label>${escapeHtml(label)}</label>
                <textarea class="editor-textarea" data-draft-path="${escapeHtml(path)}" placeholder="${escapeHtml(placeholder)}">${escapeHtml(value ?? '')}</textarea>
            </div>
        `;
    }

    function renderEditorBody() {
        const body = document.getElementById('editor-modal-body');
        if (!body || !editorDraft) return;

        if (activeEditorTab === 'home') {
            const h = editorDraft.home;
            body.innerHTML = `
                <div class="editor-section">
                    <div class="editor-section-title"><span>Header & Identitas Utama</span></div>
                    <div class="editor-grid-2">
                        ${fieldInput('Nama Brand di Header Atas', 'headerBrandName', editorDraft.headerBrandName)}
                        ${fieldInput('Eyebrow Nama', 'home.eyebrowName', h.eyebrowName)}
                        ${fieldInput('Eyebrow Peran', 'home.eyebrowRole', h.eyebrowRole)}
                        ${fieldInput('Judul Baris 1', 'home.titlePrefix', h.titlePrefix)}
                        ${fieldInput('Judul Sorotan Gradasi', 'home.titleHighlight', h.titleHighlight)}
                        ${fieldInput('Teks Tombol Utama', 'home.primaryBtnLabel', h.primaryBtnLabel)}
                        ${fieldInput('Teks Tombol Kedua', 'home.secondaryBtnLabel', h.secondaryBtnLabel)}
                    </div>
                </div>
                <div class="editor-section">
                    <div class="editor-section-title"><span>Deskripsi & Animasi Kata Home</span></div>
                    <div class="editor-grid-2">
                        ${fieldInput('Awal Kalimat', 'home.descPrefix', h.descPrefix)}
                        ${fieldInput('Nama Tebal', 'home.descName', h.descName)}
                        ${fieldInput('Tengah Kalimat', 'home.descMid', h.descMid)}
                        ${fieldInput('Akhir Kalimat', 'home.descSuffix', h.descSuffix)}
                    </div>
                    ${fieldTextarea('Frasa Bergantian (1 baris = 1 frasa)', 'home.phrases.__lines', (h.phrases || []).join('\n'))}
                    ${fieldTextarea('Tag Footer Home (1 baris = 1 tag)', 'home.tags.__lines', (h.tags || []).join('\n'))}
                </div>
                <div class="editor-section">
                    <div class="editor-section-title"><span>Gambar Hero Home</span></div>
                    <div class="editor-grid-2 items-end">
                        ${fieldInput('Path / URL Gambar Hero', 'home.heroImage', h.heroImage)}
                        <div class="editor-field">
                            <label>Upload Gambar Baru</label>
                            <input type="file" accept="image/*" class="editor-input" data-upload-target="home.heroImage" data-upload-folder="site">
                        </div>
                    </div>
                </div>
            `;
        } else if (activeEditorTab === 'about') {
            const a = editorDraft.about;
            body.innerHTML = `
                <div class="editor-section">
                    <div class="editor-section-title"><span>Header & Kartu Profil</span></div>
                    <div class="editor-grid-2">
                        ${fieldInput('Kicker', 'about.kicker', a.kicker)}
                        ${fieldInput('Judul Layer', 'about.title', a.title)}
                        ${fieldInput('Lokasi Header', 'about.location', a.location)}
                        ${fieldInput('Nama Lengkap', 'about.name', a.name)}
                        ${fieldInput('Jabatan / Peran', 'about.role', a.role)}
                        ${fieldInput('Badge Ketersediaan', 'about.availability', a.availability)}
                        ${fieldInput('Tombol CTA', 'about.ctaLabel', a.ctaLabel)}
                        ${fieldInput('Label Tombol CV', 'about.cvLabel', a.cvLabel)}
                        ${fieldInput('Pesan Notifikasi CV', 'about.cvToastMessage', a.cvToastMessage)}
                        ${fieldInput('Path / URL Foto Profil', 'about.profileImage', a.profileImage)}
                    </div>
                    <div class="editor-field">
                        <label>Upload Foto Profil Baru</label>
                        <input type="file" accept="image/*" class="editor-input" data-upload-target="about.profileImage" data-upload-folder="site">
                    </div>
                </div>
                <div class="editor-section">
                    <div class="editor-section-title">
                        <span>Info Singkat Profil</span>
                        <button type="button" class="editor-mini-btn is-accent" data-editor-add="aboutInfo">+ Tambah Baris</button>
                    </div>
                    <div class="space-y-2">
                        ${(a.infoRows || []).map((row, i) => `
                            <div class="editor-item-card">
                                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                    ${fieldInput('Icon Lucide', `about.infoRows.${i}.icon`, row.icon, 'briefcase')}
                                    ${fieldInput('Label', `about.infoRows.${i}.label`, row.label)}
                                    ${fieldInput('Nilai', `about.infoRows.${i}.value`, row.value)}
                                </div>
                                <div class="flex justify-end">
                                    <button type="button" class="editor-mini-btn is-danger" data-editor-remove="aboutInfo:${i}">Hapus Baris</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="editor-section">
                    <div class="editor-section-title"><span>Cerita & Statistik</span></div>
                    ${fieldInput('Judul Cerita', 'about.storyTitle', a.storyTitle)}
                    ${fieldTextarea('Paragraf Cerita (pisahkan paragraf dengan baris kosong)', 'about.storyParagraphs.__paras', (a.storyParagraphs || []).join('\n\n'))}
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        ${(a.stats || []).map((st, i) => `
                            <div class="editor-item-card">
                                ${fieldInput(`Angka Statistik ${i + 1}`, `about.stats.${i}.value`, st.value)}
                                ${fieldInput(`Label Statistik ${i + 1}`, `about.stats.${i}.label`, st.label)}
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="editor-section">
                    <div class="editor-section-title">
                        <span>Pengalaman Kerja</span>
                        <button type="button" class="editor-mini-btn is-accent" data-editor-add="aboutExp">+ Tambah Pengalaman</button>
                    </div>
                    ${fieldInput('Judul Bagian Pengalaman', 'about.experienceTitle', a.experienceTitle)}
                    <div class="space-y-2">
                        ${(a.experiences || []).map((exp, i) => `
                            <div class="editor-item-card">
                                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                    ${fieldInput('Jabatan / Peran', `about.experiences.${i}.role`, exp.role)}
                                    ${fieldInput('Studio / Agensi', `about.experiences.${i}.company`, exp.company)}
                                    ${fieldInput('Periode', `about.experiences.${i}.period`, exp.period)}
                                </div>
                                ${fieldTextarea('Rincian Pengalaman (baris baru untuk tiap poin)', `about.experiences.${i}.description`, exp.description)}
                                <div class="flex justify-end">
                                    <button type="button" class="editor-mini-btn is-danger" data-editor-remove="aboutExp:${i}">Hapus</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        } else if (activeEditorTab === 'skill') {
            const sk = editorDraft.skill;
            body.innerHTML = `
                <div class="editor-section">
                    <div class="editor-section-title"><span>Header Layer Skill</span></div>
                    <div class="editor-grid-2">
                        ${fieldInput('Kicker', 'skill.kicker', sk.kicker)}
                        ${fieldInput('Judul Layer', 'skill.title', sk.title)}
                        ${fieldInput('Subjudul', 'skill.subtitle', sk.subtitle)}
                        ${fieldInput('Label Keahlian Pendukung', 'skill.supportLabel', sk.supportLabel)}
                    </div>
                    ${fieldTextarea('Tag Keahlian Pendukung (1 baris = 1 tag)', 'skill.supportTags.__lines', (sk.supportTags || []).join('\n'))}
                </div>
                <div class="editor-section">
                    <div class="editor-section-title">
                        <span>Grup Keahlian & Software</span>
                        <button type="button" class="editor-mini-btn is-accent" data-editor-add="skillGroup">+ Tambah Grup</button>
                    </div>
                    <div class="space-y-3">
                        ${(sk.groups || []).map((grp, gi) => `
                            <div class="editor-item-card">
                                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                    ${fieldInput('Icon Lucide', `skill.groups.${gi}.icon`, grp.icon, 'film')}
                                    ${fieldInput('Judul Grup', `skill.groups.${gi}.title`, grp.title)}
                                    ${fieldInput('Subjudul Grup', `skill.groups.${gi}.subtitle`, grp.subtitle)}
                                </div>
                                <div class="space-y-2 pt-1">
                                    ${(grp.items || []).map((item, si) => `
                                        <div class="grid grid-cols-12 gap-2 items-end">
                                            <div class="col-span-7">${fieldInput('Nama Keahlian', `skill.groups.${gi}.items.${si}.name`, item.name)}</div>
                                            <div class="col-span-3">${fieldInput('Persen (0-100)', `skill.groups.${gi}.items.${si}.percent`, item.percent)}</div>
                                            <div class="col-span-2 flex justify-end pb-1">
                                                <button type="button" class="editor-mini-btn is-danger" data-editor-remove="skillItem:${gi}:${si}">Hapus</button>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                                <div class="flex flex-wrap justify-between gap-2 pt-1">
                                    <button type="button" class="editor-mini-btn is-accent" data-editor-add="skillItem:${gi}">+ Tambah Skill</button>
                                    <button type="button" class="editor-mini-btn is-danger" data-editor-remove="skillGroup:${gi}">Hapus Grup</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        } else if (activeEditorTab === 'project') {
            const pr = editorDraft.project;
            body.innerHTML = `
                <div class="editor-section">
                    <div class="editor-section-title"><span>Header Layer Project</span></div>
                    <div class="editor-grid-2">
                        ${fieldInput('Kicker', 'project.kicker', pr.kicker)}
                        ${fieldInput('Judul Layer', 'project.title', pr.title)}
                    </div>
                </div>
                <div class="editor-section">
                    <div class="editor-section-title">
                        <span>Daftar Karya Project (${(pr.items || []).length})</span>
                        <button type="button" class="editor-mini-btn is-accent" data-editor-add="projectItem">+ Upload / Tambah Karya</button>
                    </div>
                    ${(pr.items || []).length === 0 ? `
                        <p class="text-xs text-slate-400">Belum ada karya. Klik "+ Upload / Tambah Karya" untuk menambahkan video atau gambar karya Anda.</p>
                    ` : `
                        <div class="space-y-3">
                            ${pr.items.map((item, idx) => `
                                <div class="editor-item-card" data-editor-project-index="${idx}">
                                    <div class="flex items-center justify-between gap-2">
                                        <strong class="text-xs text-white">Karya #${idx + 1}: ${escapeHtml(item.title || 'Tanpa Judul')}</strong>
                                        <button type="button" class="editor-mini-btn is-danger" data-editor-remove="projectItem:${idx}">Hapus Karya</button>
                                    </div>
                                    <div class="editor-grid-2">
                                        <div class="editor-field">
                                            <label>Kategori</label>
                                            <select class="editor-select" data-draft-path="project.items.${idx}.category" data-project-cat-sync="${idx}">
                                                <option value="video" ${item.category === 'video' ? 'selected' : ''}>Video Editing</option>
                                                <option value="motion" ${item.category === 'motion' ? 'selected' : ''}>Motion Graphics</option>
                                                <option value="design" ${item.category === 'design' ? 'selected' : ''}>Desain Grafis</option>
                                            </select>
                                        </div>
                                        <div class="editor-field">
                                            <label>Tipe Media</label>
                                            <select class="editor-select" data-draft-path="project.items.${idx}.mediaType">
                                                <option value="video" ${item.mediaType === 'video' ? 'selected' : ''}>Video (.mp4 / .webm)</option>
                                                <option value="image" ${item.mediaType === 'image' ? 'selected' : ''}>Gambar (.png / .jpg / .webp)</option>
                                            </select>
                                        </div>
                                        ${fieldInput('Judul Karya', `project.items.${idx}.title`, item.title)}
                                        ${fieldInput('Klien', `project.items.${idx}.client`, item.client)}
                                        ${fieldInput('Peran', `project.items.${idx}.role`, item.role)}
                                        ${fieldInput('Software', `project.items.${idx}.tools`, item.tools)}
                                        ${fieldInput('Label Durasi / Tag', `project.items.${idx}.duration`, item.duration)}
                                        ${fieldInput('URL / Sumber File Media', `project.items.${idx}.src`, item.src, 'https://... atau upload file di bawah')}
                                    </div>
                                    ${fieldTextarea('Deskripsi Karya', `project.items.${idx}.desc`, item.desc)}
                                    <div class="editor-field">
                                        <label>Upload File Video / Gambar</label>
                                        <input type="file" accept="video/*,image/*" class="editor-input" data-upload-target="project.items.${idx}.src" data-upload-project-index="${idx}" data-upload-folder="projects">
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    `}
                </div>
            `;
        } else if (activeEditorTab === 'colorgrade') {
            const cg = editorDraft.colorgrade;
            body.innerHTML = `
                <div class="editor-section">
                    <div class="editor-section-title"><span>Header Layer Color Grade</span></div>
                    <div class="editor-grid-2">
                        ${fieldInput('Kicker', 'colorgrade.kicker', cg.kicker)}
                        ${fieldInput('Judul Layer', 'colorgrade.title', cg.title)}
                    </div>
                    ${fieldTextarea('Subjudul / Deskripsi', 'colorgrade.subtitle', cg.subtitle)}
                </div>
                <div class="editor-section">
                    <div class="editor-section-title">
                        <span>Perbandingan Before / After (${(cg.cases || []).length})</span>
                        <button type="button" class="editor-mini-btn is-accent" data-editor-add="colorgradeCase">+ Upload / Tambah Case</button>
                    </div>
                    ${(cg.cases || []).length === 0 ? `
                        <p class="text-xs text-slate-400">Belum ada case Color Grading. Klik "+ Upload / Tambah Case" untuk mengunggah foto Before (RAW Log) dan After (Sinematik).</p>
                    ` : `
                        <div class="space-y-3">
                            ${cg.cases.map((item, idx) => `
                                <div class="editor-item-card" data-editor-case-index="${idx}">
                                    <div class="flex items-center justify-between gap-2">
                                        <strong class="text-xs text-white">Case #${idx + 1}: ${escapeHtml(item.title || 'Tanpa Judul')}</strong>
                                        <button type="button" class="editor-mini-btn is-danger" data-editor-remove="colorgradeCase:${idx}">Hapus Case</button>
                                    </div>
                                    <div class="editor-grid-2">
                                        ${fieldInput('Kicker', `colorgrade.cases.${idx}.kicker`, item.kicker, 'CASE 01')}
                                        ${fieldInput('Judul Karya', `colorgrade.cases.${idx}.title`, item.title, 'Contoh: Karakter')}
                                        <div class="editor-field">
                                            <label>Rasio Tampilan</label>
                                            <select class="editor-select" data-draft-path="colorgrade.cases.${idx}.aspect">
                                                <option value="portrait" ${item.aspect === 'portrait' ? 'selected' : ''}>Portrait (4:5)</option>
                                                <option value="landscape" ${item.aspect === 'landscape' ? 'selected' : ''}>Landscape (16:9)</option>
                                                <option value="square" ${item.aspect === 'square' ? 'selected' : ''}>Square (1:1)</option>
                                            </select>
                                        </div>
                                        <div></div>
                                        ${fieldInput('Label Before', `colorgrade.cases.${idx}.beforeLabel`, item.beforeLabel, 'BEFORE / RAW LOG')}
                                        ${fieldInput('Label After', `colorgrade.cases.${idx}.afterLabel`, item.afterLabel, 'AFTER / CINEMATIC 8K')}
                                        ${fieldInput('URL Foto Before', `colorgrade.cases.${idx}.beforeSrc`, item.beforeSrc)}
                                        ${fieldInput('URL Foto After', `colorgrade.cases.${idx}.afterSrc`, item.afterSrc)}
                                        <div class="editor-field">
                                            <label>Upload Foto Before (RAW Log)</label>
                                            <input type="file" accept="image/*" class="editor-input" data-upload-target="colorgrade.cases.${idx}.beforeSrc" data-upload-folder="colorgrade">
                                        </div>
                                        <div class="editor-field">
                                            <label>Upload Foto After (Sinematik)</label>
                                            <input type="file" accept="image/*" class="editor-input" data-upload-target="colorgrade.cases.${idx}.afterSrc" data-upload-folder="colorgrade">
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    `}
                </div>
            `;
        } else if (activeEditorTab === 'contact') {
            const c = editorDraft.contact;
            body.innerHTML = `
                <div class="editor-section">
                    <div class="editor-section-title"><span>Header & Intro Get In Touch</span></div>
                    <div class="editor-grid-2">
                        ${fieldInput('Kicker', 'contact.kicker', c.kicker)}
                        ${fieldInput('Judul Layer', 'contact.title', c.title)}
                        ${fieldInput('Badge Kanan', 'contact.badge', c.badge)}
                        ${fieldInput('Judul Kartu Intro', 'contact.introTitle', c.introTitle)}
                    </div>
                    ${fieldTextarea('Deskripsi Kartu Intro', 'contact.introDesc', c.introDesc)}
                </div>
                <div class="editor-section">
                    <div class="editor-section-title"><span>Kontak & Sosial Media</span></div>
                    <div class="editor-grid-2">
                        ${fieldInput('Email Tujuan', 'contact.email', c.email)}
                        ${fieldInput('Lokasi Studio', 'contact.studio', c.studio)}
                        ${fieldInput('Nomor WhatsApp (awalan 62)', 'contact.whatsappNumber', c.whatsappNumber)}
                        ${fieldInput('Tampilan Nomor WhatsApp', 'contact.whatsappDisplay', c.whatsappDisplay)}
                        ${fieldInput('Handle Instagram', 'contact.instagramHandle', c.instagramHandle)}
                        ${fieldInput('URL Instagram', 'contact.instagramUrl', c.instagramUrl)}
                        ${fieldInput('Handle TikTok', 'contact.tiktokHandle', c.tiktokHandle)}
                        ${fieldInput('URL TikTok', 'contact.tiktokUrl', c.tiktokUrl)}
                        ${fieldInput('Label Tombol WhatsApp', 'contact.waBtnLabel', c.waBtnLabel)}
                        ${fieldInput('Label Tombol Email', 'contact.emailBtnLabel', c.emailBtnLabel)}
                    </div>
                </div>
                <div class="editor-section">
                    <div class="editor-section-title">
                        <span>Pilihan Kategori Layanan Form</span>
                        <button type="button" class="editor-mini-btn is-accent" data-editor-add="serviceOption">+ Tambah Opsi</button>
                    </div>
                    <div class="space-y-2">
                        ${(c.serviceOptions || []).map((opt, idx) => `
                            <div class="editor-item-card">
                                <div class="editor-grid-2">
                                    ${fieldInput('Nilai Opsi', `contact.serviceOptions.${idx}.value`, opt.value)}
                                    ${fieldInput('Label Tampilan', `contact.serviceOptions.${idx}.label`, opt.label)}
                                </div>
                                <div class="flex justify-end">
                                    <button type="button" class="editor-mini-btn is-danger" data-editor-remove="serviceOption:${idx}">Hapus</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }
    }

    function handleDraftFieldChange(target) {
        if (!editorDraft) return;
        const path = target.getAttribute('data-draft-path');
        if (!path) return;

        if (path.endsWith('.__lines')) {
            const realPath = path.slice(0, -8);
            const lines = target.value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
            setByPath(editorDraft, realPath, lines);
            return;
        }
        if (path.endsWith('.__paras')) {
            const realPath = path.slice(0, -8);
            const paras = target.value.split(/\r?\n\s*\r?\n/).map((p) => p.trim()).filter(Boolean);
            setByPath(editorDraft, realPath, paras);
            return;
        }
        if (path.endsWith('.percent')) {
            const pct = Math.max(0, Math.min(100, Number(target.value) || 0));
            setByPath(editorDraft, path, pct);
            return;
        }

        setByPath(editorDraft, path, target.value);

        const catSyncIdx = target.getAttribute('data-project-cat-sync');
        if (catSyncIdx !== null) {
            const idx = Number(catSyncIdx);
            const item = editorDraft.project.items[idx];
            if (item) {
                const map = {
                    video: { label: 'Video Editing', icon: 'film' },
                    motion: { label: 'Motion Graphics', icon: 'sparkles' },
                    design: { label: 'Desain Grafis', icon: 'palette' }
                };
                const meta = map[target.value] || map.video;
                item.categoryLabel = meta.label;
                item.icon = meta.icon;
                if (target.value === 'design' && item.mediaType !== 'image') {
                    item.mediaType = 'image';
                    renderEditorBody();
                }
            }
        }
    }

    function bindEditorEvents() {
        const body = document.getElementById('editor-modal-body');
        if (body) {
            body.addEventListener('input', (event) => {
                if (event.target instanceof HTMLElement && event.target.matches('[data-draft-path]')) {
                    handleDraftFieldChange(event.target);
                }
            });
            body.addEventListener('change', async (event) => {
                const target = event.target;
                if (!(target instanceof HTMLElement)) return;
                if (target.matches('[data-draft-path]')) {
                    handleDraftFieldChange(target);
                    return;
                }
                if (target instanceof HTMLInputElement && target.type === 'file' && target.files && target.files[0]) {
                    const file = target.files[0];
                    const draftPath = target.getAttribute('data-upload-target');
                    const folder = target.getAttribute('data-upload-folder') || 'projects';
                    if (!draftPath || !editorDraft) return;
                    target.disabled = true;
                    if (typeof showToast === 'function') showToast(`Mengunggah ${file.name}...`);
                    try {
                        const result = await uploadPortfolioFile(file, folder);
                        setByPath(editorDraft, draftPath, result.url);
                        const projIdxAttr = target.getAttribute('data-upload-project-index');
                        if (projIdxAttr !== null) {
                            const projItem = editorDraft.project.items[Number(projIdxAttr)];
                            if (projItem) {
                                projItem.mediaType = file.type.startsWith('image/') ? 'image' : 'video';
                                if (!projItem.title || projItem.title === 'Karya Baru') {
                                    projItem.title = file.name.replace(/\.[^.]+$/, '');
                                }
                            }
                        }
                        renderEditorBody();
                        if (typeof showToast === 'function') {
                            showToast(result.remote
                                ? `${file.name} berhasil diunggah ke Supabase Storage.`
                                : `${file.name} siap disimpan di browser lokal.`);
                        }
                    } catch (err) {
                        if (typeof showToast === 'function') showToast(`Gagal mengunggah ${file.name}.`);
                    } finally {
                        target.disabled = false;
                    }
                }
            });
            body.addEventListener('click', (event) => {
                const addBtn = event.target instanceof Element ? event.target.closest('[data-editor-add]') : null;
                if (addBtn && editorDraft) {
                    const spec = addBtn.getAttribute('data-editor-add') || '';
                    const [kind, arg1] = spec.split(':');
                    if (kind === 'aboutInfo') {
                        editorDraft.about.infoRows.push({ icon: 'star', label: 'Keterangan', value: 'Nilai baru' });
                    } else if (kind === 'aboutExp') {
                        editorDraft.about.experiences.push({ role: 'Peran Baru', company: 'Nama Studio', period: '2026' });
                    } else if (kind === 'skillGroup') {
                        editorDraft.skill.groups.push({
                            icon: 'sparkles',
                            title: 'Grup Keahlian Baru',
                            subtitle: 'Deskripsi singkat',
                            items: [{ name: 'Software Baru', percent: 85 }]
                        });
                    } else if (kind === 'skillItem') {
                        const gi = Number(arg1);
                        if (editorDraft.skill.groups[gi]) {
                            editorDraft.skill.groups[gi].items.push({ name: 'Keahlian Baru', percent: 85 });
                        }
                    } else if (kind === 'projectItem') {
                        editorDraft.project.items.push({
                            id: `proj-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                            category: 'video',
                            categoryLabel: 'Video Editing',
                            title: 'Karya Baru',
                            client: 'Karya personal',
                            role: 'Video Editor',
                            tools: 'Premiere Pro',
                            duration: 'VIDEO',
                            desc: 'Deskripsi karya baru.',
                            mediaType: 'video',
                            src: '',
                            icon: 'film'
                        });
                    } else if (kind === 'colorgradeCase') {
                        const num = String((editorDraft.colorgrade.cases || []).length + 1).padStart(2, '0');
                        editorDraft.colorgrade.cases.push({
                            id: `cg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                            kicker: `CASE ${num}`,
                            title: `Karya ${num}`,
                            aspect: 'portrait',
                            beforeLabel: 'BEFORE / RAW LOG',
                            afterLabel: 'AFTER / CINEMATIC 8K',
                            beforeSrc: '',
                            afterSrc: ''
                        });
                    } else if (kind === 'serviceOption') {
                        editorDraft.contact.serviceOptions.push({ value: 'Layanan Baru', label: 'Layanan Baru' });
                    }
                    renderEditorBody();
                    return;
                }

                const removeBtn = event.target instanceof Element ? event.target.closest('[data-editor-remove]') : null;
                if (removeBtn && editorDraft) {
                    const spec = removeBtn.getAttribute('data-editor-remove') || '';
                    const [kind, arg1, arg2] = spec.split(':');
                    const i1 = Number(arg1);
                    const i2 = Number(arg2);
                    if (kind === 'aboutInfo') editorDraft.about.infoRows.splice(i1, 1);
                    else if (kind === 'aboutExp') editorDraft.about.experiences.splice(i1, 1);
                    else if (kind === 'skillGroup') editorDraft.skill.groups.splice(i1, 1);
                    else if (kind === 'skillItem' && editorDraft.skill.groups[i1]) editorDraft.skill.groups[i1].items.splice(i2, 1);
                    else if (kind === 'projectItem') editorDraft.project.items.splice(i1, 1);
                    else if (kind === 'colorgradeCase') editorDraft.colorgrade.cases.splice(i1, 1);
                    else if (kind === 'serviceOption') editorDraft.contact.serviceOptions.splice(i1, 1);
                    renderEditorBody();
                }
            });
        }

        const pinForm = document.getElementById('pin-form');
        if (pinForm) {
            pinForm.addEventListener('submit', async (event) => {
                event.preventDefault();
                const input = document.getElementById('edit-pin-input');
                const errorEl = document.getElementById('pin-error-msg');
                const submitBtn = document.getElementById('pin-submit-btn');
                const pin = input ? input.value.trim() : '';
                if (submitBtn) submitBtn.disabled = true;
                try {
                    const result = await verifyEditPin(pin);
                    if (!result.ok) {
                        if (errorEl) {
                            errorEl.textContent = result.error || 'PIN salah.';
                            errorEl.classList.remove('hidden');
                        }
                        if (input) input.select();
                        return;
                    }
                    unlockedPin = pin;
                    isEditMode = true;
                    closePinModal();
                    updateEditModeUi();
                    openEditorModal(getActiveLayerKey());
                    if (typeof showToast === 'function') showToast('Mode Edit terbuka. Anda dapat mengubah seluruh layer.');
                } finally {
                    if (submitBtn) submitBtn.disabled = false;
                }
            });
        }

        document.addEventListener('click', async (event) => {
            const actionTarget = event.target instanceof Element ? event.target.closest('[data-action]') : null;
            if (!actionTarget) return;
            const { action } = actionTarget.dataset;

            switch (action) {
                case 'open-edit-access':
                    if (isEditMode) openEditorModal(getActiveLayerKey());
                    else openPinModal();
                    break;
                case 'close-pin-modal':
                    closePinModal();
                    break;
                case 'lock-edit-mode':
                    lockEditMode();
                    break;
                case 'open-current-layer-editor':
                    openEditorModal(getActiveLayerKey());
                    break;
                case 'open-layer-editor':
                    openEditorModal(actionTarget.dataset.editorTab || getActiveLayerKey());
                    break;
                case 'close-editor-modal':
                    closeEditorModal();
                    break;
                case 'switch-editor-tab':
                    activeEditorTab = actionTarget.dataset.editorTabBtn || 'home';
                    renderEditorTabs();
                    renderEditorBody();
                    break;
                case 'save-editor-changes':
                    if (editorDraft) {
                        const ok = await persistPortfolioState(editorDraft);
                        if (ok) closeEditorModal();
                    }
                    break;
                case 'reset-portfolio-defaults':
                    if (window.confirm('Kembalikan semua teks & hapus daftar Project/Color Grade ke pengaturan awal?')) {
                        editorDraft = cloneData(DEFAULT_PORTFOLIO_STATE);
                        await persistPortfolioState(editorDraft);
                        renderEditorBody();
                    }
                    break;
                case 'edit-project-item': {
                    if (!isEditMode) {
                        openPinModal();
                        break;
                    }
                    const projId = String(actionTarget.dataset.projectId || '');
                    openEditorModal('project');
                    const idx = (editorDraft?.project.items || []).findIndex((p) => String(p.id) === projId);
                    if (idx >= 0) {
                        const card = document.querySelector(`[data-editor-project-index="${idx}"]`);
                        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                    break;
                }
                case 'delete-project-item': {
                    if (!isEditMode) {
                        openPinModal();
                        break;
                    }
                    const projId = String(actionTarget.dataset.projectId || '');
                    if (!window.confirm('Hapus karya project ini?')) break;
                    const next = cloneData(portfolioState);
                    next.project.items = (next.project.items || []).filter((p) => String(p.id) !== projId);
                    await persistPortfolioState(next);
                    break;
                }
                case 'edit-colorgrade-item': {
                    if (!isEditMode) {
                        openPinModal();
                        break;
                    }
                    const caseId = String(actionTarget.dataset.caseId || '');
                    openEditorModal('colorgrade');
                    const idx = (editorDraft?.colorgrade.cases || []).findIndex((c) => String(c.id) === caseId);
                    if (idx >= 0) {
                        const card = document.querySelector(`[data-editor-case-index="${idx}"]`);
                        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                    break;
                }
                case 'delete-colorgrade-item': {
                    if (!isEditMode) {
                        openPinModal();
                        break;
                    }
                    const caseId = String(actionTarget.dataset.caseId || '');
                    if (!window.confirm('Hapus case Color Grading ini?')) break;
                    const next = cloneData(portfolioState);
                    next.colorgrade.cases = (next.colorgrade.cases || []).filter((c) => String(c.id) !== caseId);
                    await persistPortfolioState(next);
                    break;
                }
                default:
                    break;
            }
        });
    }

    const savedLocal = loadLocalPortfolioState();
    if (savedLocal) {
        portfolioState = savedLocal;
    }
    applyPortfolioState();
    updateEditModeUi();
    bindEditorEvents();
    loadRemotePortfolioState();
})();

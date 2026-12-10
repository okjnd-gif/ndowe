// Portfolio interface interactions and application state.

// 1. Inisialisasi Ikon Lucide, Jam Langsung macOS & Animasi Teks Home
if (window.lucide) {
    lucide.createIcons();
}

(function initHomeTextRotator() {
    const roleEl = document.getElementById('home-dynamic-role');
    if (!roleEl) return;
    const phrases = [
        'presisi desain grafis',
        'ritme editing video sinematik',
        'animasi motion graphics',
        'pewarnaan & color grading'
    ];
    let idx = 0;
    setInterval(() => {
        roleEl.classList.add('is-switching');
        setTimeout(() => {
            idx = (idx + 1) % phrases.length;
            roleEl.textContent = phrases[idx];
            roleEl.classList.remove('is-switching');
        }, 380);
    }, 3200);
})();

function updateMacOSClock() {
    const clockEl = document.getElementById('macos-clock');
    if (!clockEl) return;
    const now = new Date();
    const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    const dayName = days[now.getDay()];
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    clockEl.textContent = `${dayName} ${hours}:${minutes}`;
}
updateMacOSClock();
setInterval(updateMacOSClock, 15000);

// 2. Generator Wallpaper Kipas Radial MacBook Air M4 (Utuh Tanpa Terpotong)
function buildPleatedFanWallpaper() {
    const svg = document.getElementById('m4-pleated-fan-svg');
    if (!svg) return;

    const originX = 1140;
    const originY = 755;
    const totalBlades = 32;
    const startAngle = -195;
    const endAngle = -72;
    const step = (endAngle - startAngle) / totalBlades;

    let defs = `
        <defs>
            <linearGradient id="bladeGradMain" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="var(--wp-blade-highlight)" stop-opacity="0.96"/>
                <stop offset="42%" stop-color="var(--wp-blade-light)" stop-opacity="0.9"/>
                <stop offset="80%" stop-color="var(--wp-blade-mid)" stop-opacity="0.88"/>
                <stop offset="100%" stop-color="var(--wp-blade-dark)" stop-opacity="0.98"/>
            </linearGradient>
            <linearGradient id="bladeGradShadow" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="var(--wp-bg-deep)" stop-opacity="0.95"/>
                <stop offset="60%" stop-color="var(--wp-blade-dark)" stop-opacity="0.72"/>
                <stop offset="100%" stop-color="var(--wp-blade-light)" stop-opacity="0.35"/>
            </linearGradient>
        </defs>
    `;

    let bladesMarkup = '';
    for (let i = 0; i < totalBlades; i++) {
        const angle1 = startAngle + i * step;
        const angle2 = angle1 + step * 1.24;
        const rad1 = (angle1 * Math.PI) / 180;
        const rad2 = (angle2 * Math.PI) / 180;

        const radius = 1520 - (i % 3) * 35;
        const x1 = originX + Math.cos(rad1) * radius;
        const y1 = originY + Math.sin(rad1) * radius;
        const x2 = originX + Math.cos(rad2) * radius;
        const y2 = originY + Math.sin(rad2) * radius;

        const ctrlAngle = (angle1 + angle2) / 2;
        const ctrlRad = (ctrlAngle * Math.PI) / 180;
        const cx = originX + Math.cos(ctrlRad) * (radius * 1.06);
        const cy = originY + Math.sin(ctrlRad) * (radius * 1.06);

        bladesMarkup += `
            <path d="M ${originX} ${originY} L ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)} Z"
                  fill="url(#bladeGradMain)"
                  stroke="var(--wp-bg-deep)"
                  stroke-width="2.2"
                  opacity="${(0.78 + (i % 4) * 0.05).toFixed(2)}" />
            <path d="M ${originX} ${originY} L ${x1.toFixed(1)} ${y1.toFixed(1)} L ${((x1 + x2) / 2).toFixed(1)} ${((y1 + y2) / 2).toFixed(1)} Z"
                  fill="url(#bladeGradShadow)"
                  opacity="0.46" />
        `;
    }

    svg.innerHTML = defs + bladesMarkup;
}
buildPleatedFanWallpaper();

// 3. Pengaturan Terpisah: Warna Bodi Laptop (Light / Dark) & Warna Background MacBook
const laptopBodyThemes = {
    light: {
        name: 'Light',
        lidEdge: '#d8dde5',
        lidRim: '#b4bcc8',
        baseTop: '#f1f4f8',
        baseMid: '#d5dbe3',
        baseBottom: '#9ea7b4',
        notchGroove: '#b0b8c4'
    },
    dark: {
        name: 'Dark',
        lidEdge: '#2e3646',
        lidRim: '#181d27',
        baseTop: '#333c4d',
        baseMid: '#1e2430',
        baseBottom: '#10141c',
        notchGroove: '#141922'
    }
};

const backgroundThemes = {
    skyblue: {
        name: 'M4 Sky Blue',
        type: 'fan',
        thumb: 'linear-gradient(135deg, #0b2d48, #38bdf8)',
        wpDeep: '#041320',
        wpMid: '#0b2d48',
        bladeDark: '#072238',
        bladeMid: '#3a7ca5',
        bladeLight: '#a8d5ee',
        bladeHighlight: '#e3f4fc',
        accentPrimary: '#38bdf8',
        accentSecondary: '#0284c7',
        accentGlow: 'rgba(56, 189, 248, 0.38)',
        accentSoftBg: 'rgba(56, 189, 248, 0.15)',
        accentBorder: 'rgba(125, 211, 252, 0.35)'
    },
    mbp_ribbon: {
        name: 'Liquid Chroma',
        type: 'image',
        imageUrl: 'asset/wallpaper/2.png',
        wpDeep: '#07080a',
        wpMid: '#181b20',
        bladeDark: '#0d0f12',
        bladeMid: '#4b5563',
        bladeLight: '#9ca3af',
        bladeHighlight: '#f3f4f6',
        accentPrimary: '#e2e8f0',
        accentSecondary: '#64748b',
        accentGlow: 'rgba(226, 232, 240, 0.32)',
        accentSoftBg: 'rgba(226, 232, 240, 0.14)',
        accentBorder: 'rgba(226, 232, 240, 0.35)'
    },
    big_sur: {
        name: 'Ocean Sunset',
        type: 'image',
        imageUrl: 'asset/wallpaper/3.png',
        wpDeep: '#082542',
        wpMid: '#1d4ed8',
        bladeDark: '#0c355e',
        bladeMid: '#f97316',
        bladeLight: '#fb923c',
        bladeHighlight: '#ffedd5',
        accentPrimary: '#fb923c',
        accentSecondary: '#ea580c',
        accentGlow: 'rgba(251, 146, 60, 0.38)',
        accentSoftBg: 'rgba(251, 146, 60, 0.16)',
        accentBorder: 'rgba(253, 186, 116, 0.35)'
    },
    chroma_swirl: {
        name: 'Neon Aurora',
        type: 'image',
        imageUrl: 'asset/wallpaper/4.png',
        wpDeep: '#12061c',
        wpMid: '#4c1d95',
        bladeDark: '#2e1065',
        bladeMid: '#ec4899',
        bladeLight: '#f43f5e',
        bladeHighlight: '#ffe4e6',
        accentPrimary: '#f43f5e',
        accentSecondary: '#db2777',
        accentGlow: 'rgba(244, 63, 94, 0.38)',
        accentSoftBg: 'rgba(244, 63, 94, 0.16)',
        accentBorder: 'rgba(253, 164, 175, 0.35)'
    },
    monterey_glow: {
        name: 'Midnight Curves',
        type: 'image',
        imageUrl: 'asset/wallpaper/7.png',
        wpDeep: '#09030e',
        wpMid: '#3b0764',
        bladeDark: '#1e0536',
        bladeMid: '#c026d3',
        bladeLight: '#fb7185',
        bladeHighlight: '#ffedd5',
        accentPrimary: '#fb7185',
        accentSecondary: '#c026d3',
        accentGlow: 'rgba(251, 113, 133, 0.38)',
        accentSoftBg: 'rgba(251, 113, 133, 0.16)',
        accentBorder: 'rgba(253, 164, 175, 0.35)'
    },
    spider_shadow: {
        name: 'Spider-Man',
        type: 'image',
        imageUrl: 'asset/wallpaper/5.png',
        wpDeep: '#050507',
        wpMid: '#24080c',
        bladeDark: '#120406',
        bladeMid: '#dc2626',
        bladeLight: '#38bdf8',
        bladeHighlight: '#e0f2fe',
        accentPrimary: '#ef4444',
        accentSecondary: '#b91c1c',
        accentGlow: 'rgba(239, 68, 68, 0.38)',
        accentSoftBg: 'rgba(239, 68, 68, 0.16)',
        accentBorder: 'rgba(252, 165, 165, 0.35)'
    },
    midnight_silk: {
        name: 'Dark Silk',
        type: 'image',
        imageUrl: 'asset/wallpaper/8.png',
        wpDeep: '#090914',
        wpMid: '#1e1b4b',
        bladeDark: '#111029',
        bladeMid: '#4f46e5',
        bladeLight: '#a5b4fc',
        bladeHighlight: '#e0e7ff',
        accentPrimary: '#818cf8',
        accentSecondary: '#4f46e5',
        accentGlow: 'rgba(129, 140, 248, 0.38)',
        accentSoftBg: 'rgba(129, 140, 248, 0.16)',
        accentBorder: 'rgba(165, 180, 252, 0.35)'
    },
    autumn_street: {
        name: 'Autumn Street',
        type: 'image',
        imageUrl: 'asset/wallpaper/6.png',
        wpDeep: '#1a0c04',
        wpMid: '#7c2d12',
        bladeDark: '#431407',
        bladeMid: '#ea580c',
        bladeLight: '#fdba74',
        bladeHighlight: '#ffedd5',
        accentPrimary: '#f97316',
        accentSecondary: '#c2410c',
        accentGlow: 'rgba(249, 115, 22, 0.38)',
        accentSoftBg: 'rgba(249, 115, 22, 0.16)',
        accentBorder: 'rgba(253, 186, 116, 0.35)'
    }
};

function buildWallpaperMenu() {
    const list = document.getElementById('wallpaper-model-list');
    if (!list) return;
    list.innerHTML = Object.entries(backgroundThemes).map(([key, item]) => {
        const bgStyle = item.type === 'image'
            ? `background-image: url('${item.imageUrl}'); background-size: cover; background-position: center;`
            : `background: ${item.thumb};`;
        return `
            <button type="button" data-action="set-background-theme" data-background-key="${key}" data-bg-btn="${key}" class="wp-model-card group relative rounded-xl overflow-hidden border border-white/15 hover:border-sky-400 text-left transition-all">
                <div class="h-12 w-full" style="${bgStyle}"></div>
                <div class="px-2 py-1 bg-slate-950/90 text-[10px] font-medium text-white truncate">${item.name}</div>
            </button>
        `;
    }).join('');
}
buildWallpaperMenu();

function toggleWallpaperMenu(e) {
    if (e) e.stopPropagation();
    closeColorMenu();
    const dropdown = document.getElementById('macos-wallpaper-dropdown');
    const btn = document.getElementById('macos-wallpaper-menu-btn');
    if (!dropdown) return;
    const isHidden = dropdown.classList.contains('hidden');
    dropdown.classList.toggle('hidden', !isHidden);
    if (btn) btn.classList.toggle('bg-white/20', isHidden);
}

function closeWallpaperMenu() {
    const dropdown = document.getElementById('macos-wallpaper-dropdown');
    const btn = document.getElementById('macos-wallpaper-menu-btn');
    if (dropdown) dropdown.classList.add('hidden');
    if (btn) btn.classList.remove('bg-white/20');
}
function toggleColorMenu(e) {
    if (e) e.stopPropagation();
    closeWallpaperMenu();
    const dropdown = document.getElementById('macos-color-dropdown');
    const btn = document.getElementById('macos-color-menu-btn');
    if (!dropdown) return;
    const isHidden = dropdown.classList.contains('hidden');
    dropdown.classList.toggle('hidden', !isHidden);
    if (btn) btn.classList.toggle('bg-white/20', isHidden);
}

function closeColorMenu() {
    const dropdown = document.getElementById('macos-color-dropdown');
    const btn = document.getElementById('macos-color-menu-btn');
    if (dropdown) dropdown.classList.add('hidden');
    if (btn) btn.classList.remove('bg-white/20');
}

document.addEventListener('click', (e) => {
    const wrapper = document.getElementById('macos-color-menu-wrapper');
    if (wrapper && !wrapper.contains(e.target)) {
        closeColorMenu();
    }
    const wpWrapper = document.getElementById('macos-wallpaper-menu-wrapper');
    if (wpWrapper && !wpWrapper.contains(e.target)) {
        closeWallpaperMenu();
    }
});

function setBackgroundTheme(bgKey) {
    const theme = backgroundThemes[bgKey];
    if (!theme) return;

    const root = document.documentElement;
    root.style.setProperty('--wp-bg-deep', theme.wpDeep);
    root.style.setProperty('--wp-bg-mid', theme.wpMid);
    root.style.setProperty('--wp-blade-dark', theme.bladeDark);
    root.style.setProperty('--wp-blade-mid', theme.bladeMid);
    root.style.setProperty('--wp-blade-light', theme.bladeLight);
    root.style.setProperty('--wp-blade-highlight', theme.bladeHighlight);

    root.style.setProperty('--accent-primary', theme.accentPrimary);
    root.style.setProperty('--accent-secondary', theme.accentSecondary);
    root.style.setProperty('--accent-glow', theme.accentGlow);
    root.style.setProperty('--accent-soft-bg', theme.accentSoftBg);
    root.style.setProperty('--accent-border', theme.accentBorder);

    const fanSvg = document.getElementById('m4-pleated-fan-svg');
    const customImg = document.getElementById('m4-custom-wallpaper-img');
    const wallpaperStage = document.querySelector('.m4-wallpaper-stage');
    if (wallpaperStage) {
        wallpaperStage.classList.toggle('is-image-wallpaper', theme.type === 'image');
    }

    if (theme.type === 'image' && customImg && fanSvg) {
        customImg.src = theme.imageUrl;
        customImg.classList.remove('opacity-0');
        customImg.classList.add('opacity-100');
        fanSvg.classList.add('opacity-0');
    } else if (customImg && fanSvg) {
        customImg.classList.remove('opacity-100');
        customImg.classList.add('opacity-0');
        fanSvg.classList.remove('opacity-0');
    }

    document.querySelectorAll('[data-bg-btn]').forEach((btn) => {
        const isMatch = btn.getAttribute('data-bg-btn') === bgKey;
        btn.classList.toggle('ring-2', isMatch);
        btn.classList.toggle('ring-sky-400', isMatch);
    });

    const activeLabel = document.getElementById('active-finish-label');
    if (activeLabel) {
        activeLabel.innerHTML = `
            <span class="w-1.5 h-1.5 rounded-full" style="background-color: ${theme.accentPrimary};"></span>
            <span>${theme.name}</span>
        `;
    }

    closeWallpaperMenu();
}

function setLaptopBodyTheme(mode) {
    const theme = laptopBodyThemes[mode];
    if (!theme) return;

    const root = document.documentElement;
    root.style.setProperty('--mb-lid-edge', theme.lidEdge);
    root.style.setProperty('--mb-lid-rim', theme.lidRim);
    root.style.setProperty('--mb-base-top', theme.baseTop);
    root.style.setProperty('--mb-base-mid', theme.baseMid);
    root.style.setProperty('--mb-base-bottom', theme.baseBottom);
    root.style.setProperty('--mb-notch-groove', theme.notchGroove);

    document.querySelectorAll('[data-body-check]').forEach((icon) => {
        icon.classList.toggle('hidden', icon.getAttribute('data-body-check') !== mode);
    });

    closeColorMenu();
}

// Inisialisasi default: Bodi Laptop Light & Background Sky Blue
setLaptopBodyTheme('light');
setBackgroundTheme('skyblue');

// 4. Pengalih Tampilan MacBook & Layar Penuh
let isFullscreen = false;
function setDisplayMode(mode) {
    isFullscreen = (mode === 'fullscreen');
    document.body.classList.toggle('is-fullscreen-mode', isFullscreen);

    const barText = document.getElementById('macos-bar-mode-text');
    const barIcon = document.getElementById('macos-bar-mode-icon');
    if (barText) {
        barText.textContent = isFullscreen ? (window.matchMedia('(max-width: 640px)').matches ? 'Layar iPhone' : 'Tampilan MacBook') : 'Layar Penuh';
    }
    if (barIcon) {
        barIcon.setAttribute('data-lucide', isFullscreen ? 'minimize-2' : 'maximize-2');
        if (window.lucide) lucide.createIcons();
    }
}

function toggleDisplayMode() {
    setDisplayMode(isFullscreen ? 'macbook' : 'fullscreen');
}

// 5. Perpindahan 5 Tab Layer (Animasi Geser macOS Desktop Spaces)
const tabOrder = ['home', 'about', 'skill', 'project', 'contact'];
let currentTab = 'home';
let isTabTransitioning = false;

function switchTab(targetTab) {
    if (targetTab === currentTab || isTabTransitioning) return;

    const oldIndex = tabOrder.indexOf(currentTab);
    const newIndex = tabOrder.indexOf(targetTab);
    if (newIndex === -1) return;

    const direction = newIndex > oldIndex ? 'next' : 'prev';
    const oldLayer = document.getElementById(`layer-${currentTab}`);
    const newLayer = document.getElementById(`layer-${targetTab}`);
    if (!oldLayer || !newLayer) return;

    isTabTransitioning = true;

    const viewport = document.getElementById('macbook-viewport');
    if (viewport) viewport.setAttribute('data-active-tab', targetTab);

    newLayer.style.transition = 'none';
    newLayer.classList.remove('active', 'exiting-left', 'exiting-right', 'enter-from-left', 'enter-from-right');
    newLayer.classList.add(direction === 'next' ? 'enter-from-right' : 'enter-from-left');
    newLayer.scrollTop = 0;
    void newLayer.offsetWidth;
    newLayer.style.transition = '';

    oldLayer.classList.remove('active', 'enter-from-left', 'enter-from-right');
    oldLayer.classList.add(direction === 'next' ? 'exiting-left' : 'exiting-right');

    newLayer.classList.remove('enter-from-left', 'enter-from-right');
    newLayer.classList.add('active');

    setTimeout(() => {
        oldLayer.classList.remove('exiting-left', 'exiting-right');
        isTabTransitioning = false;
    }, 680);

    document.querySelectorAll('.nav-pill').forEach((btn) => {
        const isMatch = btn.getAttribute('data-tab-btn') === targetTab;
        btn.classList.toggle('theme-pill-active', isMatch);
        if (isMatch) {
            btn.classList.add('font-semibold', 'text-white');
            btn.classList.remove('font-medium', 'text-white/80');
        } else {
            btn.classList.remove('font-semibold', 'text-white');
            btn.classList.add('font-medium', 'text-white/80');
        }
    });

    document.querySelectorAll('.space-dot').forEach((dot) => {
        const isMatch = dot.getAttribute('data-space-dot') === targetTab;
        dot.className = isMatch
            ? 'space-dot w-5 h-1.5 rounded-full bg-white transition-all duration-300'
            : 'space-dot w-1.5 h-1.5 rounded-full bg-white/40 hover:bg-white/75 transition-all duration-300';
    });

    currentTab = targetTab;
}

function stepTab(step) {
    const currentIndex = tabOrder.indexOf(currentTab);
    const nextIndex = currentIndex + step;
    if (nextIndex >= 0 && nextIndex < tabOrder.length) {
        switchTab(tabOrder[nextIndex]);
    }
}

// Kontrol Scroll Mouse Wheel, Trackpad MacBook & Touch Swipe untuk Berpindah Tab Layar
(function initMacBookScrollAndSwipe() {
    const viewport = document.getElementById('macbook-viewport');
    if (!viewport) return;

    let wheelCooldown = false;
    let edgeAccumulator = 0;
    let edgeResetTimer = null;

    viewport.addEventListener('wheel', (e) => {
        // Jangan pindah tab jika modal proyek sedang terbuka
        const modal = document.getElementById('project-modal');
        if (modal && !modal.classList.contains('hidden')) return;

        if (wheelCooldown || isTabTransitioning) return;

        const activeLayer = document.getElementById(`layer-${currentTab}`);
        if (!activeLayer) return;

        // 1. Trackpad MacBook gestur geser horizontal (dua jari kiri/kanan)
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 28) {
            e.preventDefault();
            wheelCooldown = true;
            stepTab(e.deltaX > 0 ? 1 : -1);
            setTimeout(() => { wheelCooldown = false; }, 680);
            return;
        }

        // 2. Scroll vertikal (mouse wheel / dua jari atas-bawah) saat mencapai batas atas/bawah tab
        const isScrollable = activeLayer.scrollHeight > activeLayer.clientHeight + 6;
        const atTop = activeLayer.scrollTop <= 2;
        const atBottom = activeLayer.scrollTop + activeLayer.clientHeight >= activeLayer.scrollHeight - 4;

        if (!isScrollable || (e.deltaY > 0 && atBottom) || (e.deltaY < 0 && atTop)) {
            edgeAccumulator += e.deltaY;
            clearTimeout(edgeResetTimer);
            edgeResetTimer = setTimeout(() => { edgeAccumulator = 0; }, 220);

            if (Math.abs(edgeAccumulator) >= 45) {
                const dir = edgeAccumulator > 0 ? 1 : -1;
                edgeAccumulator = 0;
                wheelCooldown = true;
                stepTab(dir);
                setTimeout(() => { wheelCooldown = false; }, 680);
            }
        } else {
            edgeAccumulator = 0;
        }
    }, { passive: false });

    // 3. Dukungan Touch Swipe (Layar Sentuh / Mobile)
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartTarget = null;
    let trackingTouch = false;

    viewport.addEventListener('touchstart', (e) => {
        trackingTouch = e.touches.length === 1;
        if (!trackingTouch) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartTarget = e.target instanceof Element ? e.target : null;
    }, { passive: true });

    viewport.addEventListener('touchend', (e) => {
        if (!trackingTouch || e.changedTouches.length !== 1 || isTabTransitioning) return;
        trackingTouch = false;
        const target = touchStartTarget;
        touchStartTarget = null;
        if (target && target.closest('button, a, input, textarea, select, label, [role="tab"], #project-modal')) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        const modal = document.getElementById('project-modal');
        if (modal && !modal.classList.contains('hidden')) return;

        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.35) {
            stepTab(dx < 0 ? 1 : -1);
        }
    }, { passive: true });

    viewport.addEventListener('touchcancel', () => {
        trackingTouch = false;
        touchStartTarget = null;
    }, { passive: true });

    // 4. Dukungan Panah Keyboard Kiri / Kanan (Ctrl/Alt atau langsung jika tidak sedang mengetik)
    document.addEventListener('keydown', (e) => {
        const tag = document.activeElement ? document.activeElement.tagName : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (e.key === 'ArrowRight') stepTab(1);
        if (e.key === 'ArrowLeft') stepTab(-1);
    });
})();

// 6. Data Portofolio Proyek & Filter Kategori
const projectsData = [
    {
        id: 1,
        category: 'video',
        categoryLabel: 'Video Editing',
        title: 'Volt EV — Commercial Automotive Film',
        client: 'Klien: Volt Motors Indonesia',
        role: 'Lead Video Editor & Colorist',
        tools: 'Premiere Pro, DaVinci Resolve',
        gradient: 'from-sky-600/80 via-slate-900/90 to-slate-950',
        icon: 'film',
        duration: '01:45 • 4K 60fps',
        desc: 'Iklan komersial kendaraan listrik berdurasi 105 detik dengan teknik speed-ramping presisi, desain suara mesin futuristik, dan color grading sinematik.'
    },
    {
        id: 2,
        category: 'motion',
        categoryLabel: 'Motion Graphics',
        title: 'Paket Visual & Motion TechFest 2026',
        client: 'Klien: Nusantara Tech Summit',
        role: 'Motion Designer',
        tools: 'After Effects, Illustrator',
        gradient: 'from-indigo-600/80 via-slate-900/90 to-slate-950',
        icon: 'sparkles',
        duration: 'Broadcast Package',
        desc: 'Sistem grafis gerak modular meliputi bumper pembuka panggung LED, lower thirds pembicara, dan transisi layar interaktif.'
    },
    {
        id: 3,
        category: 'design',
        categoryLabel: 'Desain Grafis',
        title: 'Identitas Merek & Kemasan "Kala Senja"',
        client: 'Klien: Kala Senja Roastery',
        role: 'Brand & Packaging Designer',
        tools: 'Adobe Illustrator, Photoshop',
        gradient: 'from-amber-600/80 via-stone-900/90 to-slate-950',
        icon: 'palette',
        duration: 'Brand Identity',
        desc: 'Perancangan logo monogram, sistem tipografi editorial, ilustrasi botani kustom, dan desain kemasan kopi artisan.'
    },
    {
        id: 4,
        category: 'video',
        categoryLabel: 'Video Editing',
        title: 'Dokumenter Pendek: Jejak Tambora',
        client: 'Klien: Ekspedisi Nusantara',
        role: 'Offline/Online Editor',
        tools: 'DaVinci Resolve Studio',
        gradient: 'from-emerald-600/80 via-slate-900/90 to-slate-950',
        icon: 'video',
        duration: '12:20 • Rec.709',
        desc: 'Penyuntingan film dokumenter alam dengan ritme naratif emosional, restorasi audio lapangan, dan emulasi warna film.'
    },
    {
        id: 5,
        category: 'motion',
        categoryLabel: 'Motion Graphics',
        title: 'Product Launch Video Aplikasi "SakuPro"',
        client: 'Klien: SakuPro Digital',
        role: 'UI Motion Animator',
        tools: 'After Effects, Figma',
        gradient: 'from-cyan-600/80 via-slate-900/90 to-slate-950',
        icon: 'layers',
        duration: '00:45 • App Launch',
        desc: 'Video peluncuran produk berbasis animasi antarmuka aplikasi yang halus untuk kampanye digital dan App Store.'
    },
    {
        id: 6,
        category: 'design',
        categoryLabel: 'Desain Grafis',
        title: 'Seri Poster Festival "Gelombang Suara"',
        client: 'Klien: Indie Stage Jakarta',
        role: 'Graphic Designer',
        tools: 'Photoshop, Illustrator',
        gradient: 'from-blue-600/80 via-slate-900/90 to-slate-950',
        icon: 'image',
        duration: 'Key Visual & Print',
        desc: 'Eksplorasi poster kampanye musik dengan manipulasi foto dramatis dan sistem tata letak tipografi modern.'
    }
];

function renderProjects(filter = 'all') {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const filtered = filter === 'all'
        ? projectsData
        : projectsData.filter(p => p.category === filter);

    grid.innerHTML = filtered.map((proj, idx) => `
        <article data-action="open-project-modal" data-project-id="${proj.id}" class="smooth-reveal group cursor-pointer rounded-2xl bg-white/[0.06] hover:bg-white/[0.11] backdrop-blur-xl border border-white/15 overflow-hidden transition-all duration-300 flex flex-col" style="--stagger: ${idx + 2};">
            <div class="h-36 bg-gradient-to-br ${proj.gradient} p-4 relative flex flex-col justify-between overflow-hidden">
                <div class="flex items-center justify-between z-10">
                    <span class="px-2.5 py-1 rounded-md bg-black/45 backdrop-blur-md text-[10px] font-semibold text-white border border-white/15">
                        ${proj.categoryLabel}
                    </span>
                    <span class="text-[10px] font-mono text-white/85 bg-black/35 px-2 py-0.5 rounded">
                        ${proj.duration}
                    </span>
                </div>
                <div class="my-auto mx-auto w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                    <i data-lucide="${proj.icon}" class="w-4 h-4"></i>
                </div>
                <div class="h-1 w-full bg-black/40 rounded-full overflow-hidden">
                    <div class="h-full w-2/3 bg-white/70 rounded-full group-hover:w-full transition-all duration-500"></div>
                </div>
            </div>

            <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                    <h3 class="text-sm font-bold text-white line-clamp-1">${proj.title}</h3>
                    <p class="text-xs text-slate-300 mt-1 line-clamp-2 leading-relaxed">${proj.desc}</p>
                </div>
                <div class="pt-2 border-t border-white/10 flex items-center justify-between text-[11px]">
                    <span class="text-slate-400 font-mono truncate max-w-[68%]">${proj.tools}</span>
                    <span class="font-semibold inline-flex items-center gap-1" style="color: var(--accent-primary);">
                        Detail <i data-lucide="arrow-up-right" class="w-3 h-3"></i>
                    </span>
                </div>
            </div>
        </article>
    `).join('');

    if (window.lucide) lucide.createIcons();
}

function filterProjects(category) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.getAttribute('data-filter') === category) {
            btn.classList.add('theme-pill-active', 'font-semibold');
            btn.classList.remove('text-slate-300', 'font-medium');
        } else {
            btn.classList.remove('theme-pill-active', 'font-semibold');
            btn.classList.add('text-slate-300', 'font-medium');
        }
    });
    renderProjects(category);
}

renderProjects('all');

// 7. Modal Detail Proyek, Toast Notifikasi, Form & Salin Kode Sumber
function openProjectModal(projectId) {
    const proj = projectsData.find(p => p.id === projectId);
    if (!proj) return;

    const modal = document.getElementById('project-modal');
    const banner = document.getElementById('modal-banner');
    banner.className = `h-44 sm:h-52 relative flex flex-col justify-between p-5 bg-gradient-to-br ${proj.gradient}`;

    document.getElementById('modal-category-badge').textContent = `${proj.categoryLabel} • ${proj.duration}`;
    document.getElementById('modal-title').textContent = proj.title;
    document.getElementById('modal-client').textContent = proj.client;
    document.getElementById('modal-desc').textContent = proj.desc;
    document.getElementById('modal-role').textContent = proj.role;
    document.getElementById('modal-tools').textContent = proj.tools;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById('macos-toast');
    const textEl = document.getElementById('macos-toast-text');
    if (!toast || !textEl) return;

    textEl.textContent = message;
    toast.classList.remove('opacity-0', 'translate-y-4');
    toast.classList.add('opacity-100', 'translate-y-0');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-4');
        toast.classList.remove('opacity-100', 'translate-y-0');
    }, 3400);
}

async function handleContactSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget || e.target;
    const name = document.getElementById('sender-name').value.trim();
    const email = document.getElementById('sender-email').value.trim();
    const type = document.getElementById('project-type').value;
    const message = document.getElementById('project-message').value.trim();
    const submitButton = form.querySelector('button[type="submit"]');
    const submitLabel = submitButton?.querySelector('span');
    const defaultLabel = submitLabel?.textContent || 'Kirim Pesan Sekarang';

    if (window.location.protocol === 'file:') {
        showToast(`Preview lokal: pesan dari ${name} siap dikirim setelah deploy ke Vercel.`);
        form.reset();
        return;
    }

    if (submitButton) submitButton.disabled = true;
    if (submitLabel) submitLabel.textContent = 'Mengirim...';

    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, serviceType: type, message })
        });
        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(result.error || 'Pesan gagal dikirim.');
        }

        showToast(result.message || `Terima kasih ${name}! Pesan berhasil dikirim.`);
        form.reset();
    } catch (error) {
        console.error('Contact form submission failed:', error);
        showToast('Pesan belum terkirim. Periksa konfigurasi Supabase di Vercel.');
    } finally {
        if (submitButton) submitButton.disabled = false;
        if (submitLabel) submitLabel.textContent = defaultLabel;
    }
}

function copyFullSourceCode() {
    try {
        const fullHtml = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
        const tempTextarea = document.createElement('textarea');
        tempTextarea.value = fullHtml;
        tempTextarea.style.position = 'fixed';
        tempTextarea.style.opacity = '0';
        document.body.appendChild(tempTextarea);
        tempTextarea.select();
        document.execCommand('copy');
        document.body.removeChild(tempTextarea);
        showToast('Seluruh kode lengkap HTML, CSS & JS berhasil disalin!');
    } catch (err) {
        showToast('Kode siap disalin dari panel editor di sebelah kanan.');
    }
}

// Delegated UI actions keep behavior out of the HTML markup.
document.addEventListener('click', (event) => {
    const actionTarget = event.target instanceof Element
        ? event.target.closest('[data-action]')
        : null;
    if (!actionTarget) return;

    const { action } = actionTarget.dataset;

    switch (action) {
        case 'set-display-mode':
            setDisplayMode(actionTarget.dataset.displayMode);
            break;
        case 'toggle-display-mode':
            toggleDisplayMode();
            break;
        case 'toggle-color-menu':
            toggleColorMenu(event);
            break;
        case 'set-laptop-body-theme':
            setLaptopBodyTheme(actionTarget.dataset.bodyMode);
            break;
        case 'toggle-wallpaper-menu':
            toggleWallpaperMenu(event);
            break;
        case 'set-background-theme':
            setBackgroundTheme(actionTarget.dataset.backgroundKey);
            break;
        case 'switch-tab':
            switchTab(actionTarget.dataset.tab);
            break;
        case 'show-toast':
            showToast(actionTarget.dataset.toastMessage || '');
            break;
        case 'filter-projects':
            filterProjects(actionTarget.dataset.filter);
            break;
        case 'open-project-modal':
            openProjectModal(Number(actionTarget.dataset.projectId));
            break;
        case 'close-project-modal':
            closeProjectModal();
            break;
        case 'close-modal-switch-tab':
            closeProjectModal();
            switchTab(actionTarget.dataset.tab);
            break;
        default:
            break;
    }
});

const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', handleContactSubmit);
}


// iPhone-style edge panels: notification/time from top-left, connectivity from top-right.
(function initMobileEdgePanels() {
        if (!window.matchMedia('(max-width: 640px)').matches) return;
const viewport = document.getElementById('macbook-viewport');
    if (!viewport) return;
    const panel = document.createElement('section');
    panel.className = 'ios-control-panel';
    panel.setAttribute('aria-label', 'Panel cepat');
    panel.innerHTML = '<div class="ios-panel-handle"></div><button type="button" data-panel-close style="position:absolute;right:18px;top:16px;color:white;background:transparent;border:0;font-size:22px" aria-label="Tutup panel">×</button><div data-panel-content></div>';
    viewport.appendChild(panel);

    const renderPanel = (kind) => {
        const content = panel.querySelector('[data-panel-content]');
        const now = new Date();
        const day = new Intl.DateTimeFormat('id-ID', { weekday:'long', day:'numeric', month:'long' }).format(now);
        if (kind === 'time') {
            panel.classList.remove('is-connectivity');
            panel.classList.add('is-time');
            content.innerHTML = `<div class="ios-lock-date">${day}</div><div class="ios-lock-time">${now.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})}</div><div class="ios-lock-notice">Tidak ada notifikasi baru</div><div class="ios-lock-shortcuts"><span>◉</span><span>▣</span></div><div class="ios-home-indicator"></div>`;
        } else {
            panel.classList.remove('is-time');
            panel.classList.add('is-connectivity');
            content.innerHTML = `<div class="ios-control-status"><span>▮ US Cellular · Wi-Fi</span><span>◉ 99% ▰</span></div><div class="ios-control-grid"><div class="ios-control-cluster"><button class="ios-control-tile is-on" data-toggle aria-pressed="true"><b>✈</b><small>Airplane</small></button><button class="ios-control-tile is-on" data-toggle aria-pressed="true"><b>◉</b><small>Wi-Fi</small></button><button class="ios-control-tile is-on" data-toggle aria-pressed="true"><b>◔</b><small>Data</small></button><button class="ios-control-tile" data-toggle aria-pressed="false"><b>ᛒ</b><small>Bluetooth</small></button></div><div class="ios-control-tile ios-media-tile"><b>◉</b><strong>Not Playing</strong><div>◀　▶　▶</div></div><button class="ios-control-tile ios-round" data-toggle aria-pressed="false">▣</button><button class="ios-control-tile ios-round" data-toggle aria-pressed="false">♬</button><div class="ios-control-slider"><span>☼</span></div><div class="ios-control-slider"><span>◖))</span></div></div><div class="ios-battery-card">Battery <strong>99%</strong><div><i></i></div></div>`;
        }
        panel.classList.add('is-open');
    };

    let startX = 0, startY = 0, tracking = false;
    viewport.addEventListener('touchstart', (event) => {
        if (event.touches.length !== 1) return;
        startX = event.touches[0].clientX - viewport.getBoundingClientRect().left;
        startY = event.touches[0].clientY;
        tracking = startY - viewport.getBoundingClientRect().top < 90;
    }, { passive:true });
    viewport.addEventListener('touchend', (event) => {
        if (!tracking || event.changedTouches.length !== 1) return;
        tracking = false;
        const dx = event.changedTouches[0].clientX - viewport.getBoundingClientRect().left - startX;
        const dy = event.changedTouches[0].clientY - startY;
        if (dy < 48 || Math.abs(dx) > Math.abs(dy)) return;
        const modal = document.getElementById('project-modal');
        if (modal && !modal.classList.contains('hidden')) return;
        const midpoint = viewport.getBoundingClientRect().width / 2;
        renderPanel(startX < midpoint ? 'time' : 'connectivity');
    }, { passive:true });
    panel.addEventListener('click', (event) => {
        if (event.target.closest('[data-panel-close]')) panel.classList.remove('is-open');
        const toggle = event.target.closest('[data-toggle]');
        if (toggle) toggle.setAttribute('aria-pressed', toggle.getAttribute('aria-pressed') !== 'true');
    });
    panel.addEventListener('touchstart', (event) => { if (event.touches.length === 1) startY = event.touches[0].clientY; }, { passive:true });
    panel.addEventListener('touchend', (event) => {
        if (event.changedTouches.length === 1 && startY - event.changedTouches[0].clientY > 55) panel.classList.remove('is-open');
    }, { passive:true });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') panel.classList.remove('is-open'); });
})();
// Mobile lock-screen intro: swipe up (or activate the button) to enter the portfolio.
(function initPhoneLockScreen() {
    if (!window.matchMedia('(max-width: 640px)').matches) return;
    const viewport = document.getElementById('macbook-viewport');
    if (!viewport) return;
    const phoneNav = viewport.querySelector(":scope > header nav");
    if (phoneNav) {
        phoneNav.classList.add("phone-bottom-nav");
        viewport.appendChild(phoneNav);
    }
    const deviceIsland = viewport.parentElement?.querySelector('.macbook-notch');
    if (deviceIsland) deviceIsland.insertAdjacentHTML('afterbegin', '<span class="island-live-icon">&#9835;</span><span class="island-live-arrow">&#8617;</span><span class="island-live-count">91 M</span>');
    const lock = document.createElement('section');
    lock.className = 'phone-lock-screen';
    lock.setAttribute('aria-label', 'Layar kunci');
    lock.innerHTML = '<div class="phone-lock-status"><span>● ● ●</span><span>Wi-Fi　▰</span></div><div class="phone-lock-island"><i></i></div><div class="phone-lock-mark">▣</div><div class="phone-lock-date"></div><div class="phone-lock-time"></div><div class="phone-lock-bottom"><span class="phone-lock-shortcut" aria-hidden="true">▮</span><span class="phone-lock-shortcut" aria-hidden="true">◉</span></div><div class="phone-lock-hint">Geser ke atas untuk membuka</div><div class="phone-lock-home-indicator"></div>';
    viewport.appendChild(lock);

    const dateEl = lock.querySelector('.phone-lock-date');
    const timeEl = lock.querySelector('.phone-lock-time');
    const updateClock = () => {
        const now = new Date();
        dateEl.textContent = new Intl.DateTimeFormat('id-ID', { weekday:'short', day:'numeric', month:'short' }).format(now);
        timeEl.textContent = now.toLocaleTimeString('id-ID', { hour:'2-digit', minute:'2-digit' });
    };
    updateClock();
    const clockTimer = setInterval(updateClock, 15000);

    const playUnlockChime = () => {
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            const audio = new AudioContextClass();
            const now = audio.currentTime;
            [659.25, 880, 1174.66].forEach((frequency, index) => {
                const oscillator = audio.createOscillator();
                const gain = audio.createGain();
                oscillator.type = 'sine';
                oscillator.frequency.value = frequency;
                gain.gain.setValueAtTime(0.0001, now + index * 0.075);
                gain.gain.exponentialRampToValueAtTime(0.075, now + index * 0.075 + 0.025);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.075 + 0.22);
                oscillator.connect(gain);
                gain.connect(audio.destination);
                oscillator.start(now + index * 0.075);
                oscillator.stop(now + index * 0.075 + 0.24);
            });
            setTimeout(() => audio.close(), 700);
        } catch (_) {
            // Audio is optional; unlocking the site must still work when sound is unavailable.
        }
    };

    let unlocked = false;
    const unlock = () => {
        if (unlocked) return;
        unlocked = true;
        clearInterval(clockTimer);
        playUnlockChime();
        lock.classList.add('is-unlocking');
        viewport.classList.add('phone-is-unlocked');
        setTimeout(() => lock.remove(), 650);
    };
    let startY = 0;
    lock.addEventListener('touchstart', event => {
        if (event.touches.length === 1) startY = event.touches[0].clientY;
    }, { passive:true });
    lock.addEventListener('touchend', event => {
        if (event.changedTouches.length === 1 && startY - event.changedTouches[0].clientY > 55) unlock();
    }, { passive:true });
})();
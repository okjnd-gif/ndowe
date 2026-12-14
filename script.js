// Portfolio interface interactions and application state.

// 1. Inisialisasi Ikon Lucide, Jam Langsung macOS & Animasi Teks Home
if (window.lucide) {
    lucide.createIcons();
}

(function initBrandHeaderAnimation() {
    const brandName = document.getElementById('header-brand-name');
    if (!brandName) return;
    const fullName = brandName.textContent.trim();
    const measureName = brandName.cloneNode(true);
    measureName.removeAttribute('id');
    Object.assign(measureName.style, {
        position: 'absolute',
        visibility: 'hidden',
        width: 'max-content',
        whiteSpace: 'nowrap',
        display: 'inline-block',
        flex: 'none'
    });
    brandName.parentElement.appendChild(measureName);
    brandName.style.display = 'inline-block';
    brandName.style.whiteSpace = 'nowrap';
    brandName.style.flexShrink = '0';
    brandName.style.width = `${measureName.getBoundingClientRect().width}px`;
    measureName.remove();

    let position = fullName.length;
    let deleting = true;

    const animate = () => {
        if (deleting) {
            position--;
            brandName.textContent = fullName.slice(0, position);
            if (position === 0) deleting = false;
            window.setTimeout(animate, position === 0 ? 500 : 55);
        } else {
            position++;
            brandName.textContent = fullName.slice(0, position);
            if (position === fullName.length) deleting = true;
            window.setTimeout(animate, position === fullName.length ? 1500 : 105);
        }
    };

    window.setTimeout(animate, 1800);
})();

window.homeDynamicPhrases = [
    'editing video yang bercerita',
    'desain grafis yang berkarakter',
    'motion graphics yang dinamis',
    'color grading yang sinematik'
];

(function initHomeTextRotator() {
    const roleEl = document.getElementById('home-dynamic-role');
    if (!roleEl) return;
    let idx = 0;
    let rotationTimer = null;
    const startRotation = () => {
        if (rotationTimer) return;
        rotationTimer = setInterval(() => {
            const phrases = Array.isArray(window.homeDynamicPhrases) && window.homeDynamicPhrases.length
                ? window.homeDynamicPhrases
                : ['editing video yang bercerita'];
            roleEl.classList.add('is-switching');
            setTimeout(() => {
                idx = (idx + 1) % phrases.length;
                roleEl.textContent = phrases[idx];
                roleEl.classList.remove('is-switching');
            }, 380);
        }, 3200);
    };
    if (window.matchMedia('(max-width: 640px)').matches) {
        window.addEventListener('portfolio:entered', startRotation, { once: true });
    } else {
        startRotation();
    }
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

// 5. Perpindahan 6 Tab Layer (Animasi Geser macOS Desktop Spaces)
const tabOrder = ['home', 'about', 'skill', 'project', 'colorgrade', 'contact'];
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

    // Layer berpindah lewat swipe horizontal atau navigasi tab; wheel hanya menggulir isi layer.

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
        if (target && target.closest('button, a, input, textarea, select, label, [role=tab], #project-modal, .project-carousel, .before-after-showcase')) return;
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
        if (document.activeElement?.closest('.project-carousel, .before-after-showcase')) return;
        if (e.key === 'ArrowRight') stepTab(1);
        if (e.key === 'ArrowLeft') stepTab(-1);
    });
})();

// 6. Galeri proyek (kosong secara default, diisi lewat fitur Edit)
let projectsData = [];

const projectCategories = [
    { id: 'video', label: 'Video Editing', icon: 'film' },
    { id: 'motion', label: 'Motion Graphics', icon: 'sparkles' },
    { id: 'design', label: 'Desain Grafis', icon: 'palette' }
];

function escapeProjectHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getCategoryMeta(categoryId) {
    return projectCategories.find(c => c.id === categoryId) || projectCategories[0];
}

function renderProjects(filter = 'all') {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;
    const categories = filter === 'all' ? projectCategories : projectCategories.filter(category => category.id === filter);
    grid.dataset.filter = filter;

    const matchingTotal = categories.reduce((sum, cat) => {
        return sum + projectsData.filter(project => project.category === cat.id).length;
    }, 0);

    if (matchingTotal === 0) {
        const emptyLabel = filter === 'all'
            ? 'Belum ada karya yang diunggah'
            : `Belum ada karya di kategori ${getCategoryMeta(filter).label}`;
        grid.innerHTML = `
            <div class="empty-state-box">
                <i data-lucide="folder-open" class="w-8 h-8 text-slate-400"></i>
                <h4>${escapeProjectHtml(emptyLabel)}</h4>
                <p>Masuk ke mode Edit menggunakan PIN untuk mengunggah video atau desain karya Anda sendiri.</p>
                <button type="button" class="layer-edit-chip" data-action="open-layer-editor" data-editor-tab="project">
                    <i data-lucide="plus-circle" class="w-3.5 h-3.5"></i>
                    <span>Tambah / Upload Karya</span>
                </button>
            </div>
        `;
        if (window.lucide) lucide.createIcons();
        return;
    }

    const visibleCategories = filter === 'all'
        ? categories.filter(cat => projectsData.some(project => project.category === cat.id))
        : categories;

    grid.innerHTML = visibleCategories.map((category, categoryIndex) => {
        const items = projectsData.filter(project => project.category === category.id);
        const railId = `project-rail-${category.id}`;
        return `
            <section class="project-rail-section smooth-reveal" data-project-category="${category.id}" style="--stagger: ${categoryIndex + 3};" aria-label="${escapeProjectHtml(category.label)}">
                <div class="project-rail-heading">
                    <div class="project-rail-title-wrap">
                        <span class="project-rail-icon"><i data-lucide="${category.icon}" class="w-4 h-4"></i></span>
                        <div><h3>${escapeProjectHtml(category.label)}</h3><span>${items.length} karya</span></div>
                    </div>
                    <div class="project-rail-controls">
                        <span class="project-drag-hint">Geser untuk melihat karya</span>
                        <button type="button" data-action="scroll-project-rail" data-target="${railId}" data-direction="-1" aria-label="Geser ${escapeProjectHtml(category.label)} ke kiri"><i data-lucide="arrow-left" class="w-4 h-4"></i></button>
                        <button type="button" data-action="scroll-project-rail" data-target="${railId}" data-direction="1" aria-label="Geser ${escapeProjectHtml(category.label)} ke kanan"><i data-lucide="arrow-right" class="w-4 h-4"></i></button>
                    </div>
                </div>
                <div class="project-carousel ${category.id === 'design' ? 'is-design-rail is-coverflow' : category.id === 'video' ? 'is-coverflow' : ''}" id="${railId}" tabindex="0" role="region" aria-label="Karya ${escapeProjectHtml(category.label)}">
                    ${items.map(project => `
                        <article class="project-card" data-project-card="${escapeProjectHtml(project.id)}">
                            <div class="project-card-media ${project.mediaType === 'image' ? 'is-image' : 'is-video'}">
                                ${project.mediaType === 'image'
                                    ? `<img data-media-src="${escapeProjectHtml(project.src)}" src="${project.src.startsWith('idb://') ? '' : escapeProjectHtml(project.src)}" alt="${escapeProjectHtml(project.title)}" loading="lazy" decoding="async">`
                                    : `<video class="project-video-preview" muted playsinline preload="none" data-src="${escapeProjectHtml(project.src)}" aria-label="Pratinjau ${escapeProjectHtml(project.title)}"></video><div class="project-video-placeholder"><i data-lucide="${escapeProjectHtml(project.icon || category.icon)}" class="w-8 h-8"></i><span>Pratinjau video</span></div><button type="button" class="project-play-button" data-action="play-project-video" data-project-id="${escapeProjectHtml(project.id)}" aria-label="Putar ${escapeProjectHtml(project.title)}"><i data-lucide="play" class="w-5 h-5 fill-current"></i></button>`}
                                <span class="project-card-category">${escapeProjectHtml(project.categoryLabel || category.label)}</span>
                            </div>
                            <div class="project-card-info">
                                <div><h4>${escapeProjectHtml(project.title)}</h4><p>${escapeProjectHtml(project.desc)}</p></div>
                                <button type="button" class="project-detail-button" data-action="open-project-modal" data-project-id="${escapeProjectHtml(project.id)}">Detail <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i></button>
                                <div class="card-edit-actions">
                                    <button type="button" class="card-edit-btn" data-action="edit-project-item" data-project-id="${escapeProjectHtml(project.id)}"><i data-lucide="pencil" class="w-3 h-3"></i><span>Edit</span></button>
                                    <button type="button" class="card-edit-btn is-danger" data-action="delete-project-item" data-project-id="${escapeProjectHtml(project.id)}"><i data-lucide="trash-2" class="w-3 h-3"></i><span>Hapus</span></button>
                                </div>
                            </div>
                        </article>
                    `).join('')}
                </div>
            </section>
        `;
    }).join('');

    if (typeof window.hydrateMediaElements === 'function') {
        window.hydrateMediaElements(grid);
    }
    bindProjectCarouselDrag();
    bindProjectVideoPosters();
    if (window.lucide) lucide.createIcons();
}

window.setProjectsData = function setProjectsData(items) {
    projectsData = Array.isArray(items) ? items : [];
    const activeFilterBtn = document.querySelector('.filter-btn.theme-pill-active');
    const activeFilter = activeFilterBtn ? activeFilterBtn.getAttribute('data-filter') : 'all';
    renderProjects(activeFilter || 'all');
};

function bindProjectCarouselDrag() {
    document.querySelectorAll('.project-carousel').forEach(carousel => {
        if (carousel.dataset.dragBound === 'true') return;
        carousel.dataset.dragBound = 'true';
        let startX = 0;
        let startScroll = 0;
        let dragging = false;
        carousel.addEventListener('pointerdown', event => {
            if (event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest('button, video')) return;
            startX = event.clientX;
            startScroll = carousel.scrollLeft;
            dragging = true;
            carousel.classList.add('is-dragging');
            carousel.setPointerCapture(event.pointerId);
        });
        carousel.addEventListener('pointermove', event => {
            if (!dragging) return;
            if (Math.abs(event.clientX - startX) > 4) event.preventDefault();
            carousel.scrollLeft = startScroll - (event.clientX - startX);
        });
        const stop = () => { dragging = false; carousel.classList.remove('is-dragging'); };
        carousel.addEventListener('pointerup', stop);
        carousel.addEventListener('pointercancel', stop);
        carousel.addEventListener('lostpointercapture', stop);
        carousel.addEventListener('keydown', event => {
            if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
            event.preventDefault();
            carousel.scrollBy({ left: event.key === 'ArrowRight' ? 320 : -320, behavior: 'smooth' });
        });
        if (carousel.classList.contains('is-coverflow')) bindProjectCoverflow(carousel);
    });
}

function bindProjectCoverflow(rail) {
    let framePending = false;
    const update = () => {
        if (framePending) return;
        framePending = true;
        requestAnimationFrame(() => {
            framePending = false;
            const cards = [...rail.querySelectorAll('.project-card')];
            if (!cards.length) return;
            const cardWidth = cards[0].offsetWidth;
            const sideSpace = Math.max(0, (rail.clientWidth - cardWidth) / 2);
            if (Math.abs(parseFloat(rail.style.paddingLeft || '0') - sideSpace) > 1) {
                rail.style.paddingLeft = `${sideSpace}px`;
                rail.style.paddingRight = `${sideSpace}px`;
                requestAnimationFrame(update);
                return;
            }
            const railRect = rail.getBoundingClientRect();
            const center = railRect.left + rail.clientWidth / 2;
            const step = cardWidth + parseFloat(getComputedStyle(rail).gap || '0');
            cards.forEach(card => {
                const rect = card.getBoundingClientRect();
                const offset = (rect.left + rect.width / 2 - center) / step;
                const distance = Math.min(1.35, Math.abs(offset));
                card.style.setProperty('--cover-scale', (1 - Math.min(distance, 1) * .16).toFixed(3));
                card.style.setProperty('--cover-rotate', `${(-Math.sign(offset) * Math.min(distance, 1) * 34).toFixed(1)}deg`);
                card.style.setProperty('--cover-depth', `${((1 - Math.min(distance, 1)) * 34).toFixed(1)}px`);
                card.style.setProperty('--cover-opacity', (1 - Math.min(distance, 1) * .24).toFixed(3));
                card.style.zIndex = String(30 - Math.round(distance * 10));
                card.classList.toggle('is-centered', distance < .14);
            });
        });
    };
    rail.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
}

function initBeforeAfterSlider() {
    document.querySelectorAll('[data-raw-compare]').forEach(compare => {
        const frame = compare.querySelector('.raw-compare-frame');
        if (!frame) return;
        let dragging = false;
        const setPosition = clientX => {
            const bounds = frame.getBoundingClientRect();
            const value = Math.max(0, Math.min(100, ((clientX - bounds.left) / bounds.width) * 100));
            frame.style.setProperty('--compare-position', `${value}%`);
            frame.setAttribute('aria-valuenow', String(Math.round(value)));
        };
        frame.addEventListener('pointerdown', event => {
            event.preventDefault();
            dragging = true;
            frame.setPointerCapture(event.pointerId);
            setPosition(event.clientX);
        });
        frame.addEventListener('pointermove', event => {
            if (dragging) setPosition(event.clientX);
        });
        const stopDragging = () => { dragging = false; };
        frame.addEventListener('pointerup', stopDragging);
        frame.addEventListener('pointercancel', stopDragging);
        frame.addEventListener('keydown', event => {
            if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
            event.preventDefault();
            const current = Number(frame.getAttribute('aria-valuenow')) || 50;
            const next = event.key === 'Home' ? 0 : event.key === 'End' ? 100 : current + (event.key === 'ArrowRight' ? 2 : -2);
            const value = Math.max(0, Math.min(100, next));
            frame.style.setProperty('--compare-position', `${value}%`);
            frame.setAttribute('aria-valuenow', String(value));
        });
    });
}
function filterProjects(category) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        const selected = btn.getAttribute('data-filter') === category;
        btn.classList.toggle('theme-pill-active', selected);
        btn.classList.toggle('font-semibold', selected);
        btn.classList.toggle('text-slate-300', !selected);
        btn.classList.toggle('font-medium', !selected);
    });
    renderProjects(category);
}

renderProjects('all');
initBeforeAfterSlider();

function bindProjectVideoPosters() {
    if (!('IntersectionObserver' in window)) return;
    document.querySelectorAll('.project-carousel').forEach(rail => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                observer.unobserve(entry.target);
                loadProjectVideoSource(entry.target);
            });
        }, { root: rail, rootMargin: '0px 260px 0px 260px' });
        rail.querySelectorAll('.project-video-preview').forEach(video => observer.observe(video));
    });
}

async function loadProjectVideoSource(video) {
    if (video.dataset.sourceRequested === 'true' || !video.dataset.src) return;
    video.dataset.sourceRequested = 'true';
    let resolvedSrc = video.dataset.src;
    if (typeof window.resolveMediaUrl === 'function') {
        resolvedSrc = await window.resolveMediaUrl(resolvedSrc);
    }
    if (!resolvedSrc) return;
    video.addEventListener('loadedmetadata', () => {
        if (video.readyState < 2 && video.duration > 0) {
            try { video.currentTime = Math.min(.04, video.duration); } catch (_) { /* Keep the poster frame optional. */ }
        }
    }, { once: true });
    video.addEventListener('loadeddata', () => {
        video.closest('.project-card-media')?.querySelector('.project-video-placeholder')?.classList.add('is-hidden');
    }, { once: true });
    video.src = resolvedSrc;
    video.preload = 'metadata';
    video.load();
}
async function playProjectVideo(button) {
    const card = button.closest('.project-card');
    const video = card?.querySelector('.project-video-preview');
    if (!video) return;
    await loadProjectVideoSource(video);
    video.controls = true;
    video.classList.add('is-playing');
    card.querySelector('.project-video-placeholder')?.classList.add('is-hidden');
    button.classList.add('is-hidden');
    video.play().catch(() => showToast('Video belum dapat diputar. Coba lagi sebentar.'));
}

function scrollProjectRail(button) {
    const rail = document.getElementById(button.dataset.target);
    if (!rail) return;
    const card = rail.querySelector('.project-card');
    const gap = parseFloat(getComputedStyle(rail).gap || '0');
    const step = rail.classList.contains('is-coverflow') && card
        ? card.offsetWidth + gap
        : Math.max(280, rail.clientWidth * 0.78);
    rail.scrollBy({ left: Number(button.dataset.direction) * step, behavior: 'smooth' });
}
// 7. Modal Detail Proyek, Toast Notifikasi, Form & Salin Kode Sumber
async function openProjectModal(projectId) {
    const proj = projectsData.find(p => String(p.id) === String(projectId));
    if (!proj) return;
    const modal = document.getElementById('project-modal');
    document.getElementById('modal-banner').className = 'project-modal-banner';
    document.getElementById('modal-category-badge').textContent = `${proj.categoryLabel} · ${proj.duration}`;
    document.getElementById('modal-title').textContent = proj.title;
    document.getElementById('modal-client').textContent = proj.client;
    document.getElementById('modal-desc').textContent = proj.desc;
    document.getElementById('modal-role').textContent = proj.role;
    document.getElementById('modal-tools').textContent = proj.tools;
    const media = document.getElementById('modal-media');
    const resolvedSrc = typeof window.resolveMediaUrl === 'function'
        ? await window.resolveMediaUrl(proj.src)
        : proj.src;
    media.innerHTML = proj.mediaType === 'video'
        ? `<video src="${escapeProjectHtml(resolvedSrc)}" controls playsinline preload="metadata" aria-label="${escapeProjectHtml(proj.title)}"></video>`
        : `<img src="${escapeProjectHtml(resolvedSrc)}" alt="${escapeProjectHtml(proj.title)}" loading="lazy">`;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    modal.querySelectorAll('video').forEach(video => video.pause());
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

window.portfolioContactConfig = {
    email: 'okjnd439@gmail.com',
    whatsappNumber: '6285133202006'
};

function handleContactSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget || e.target;
    const name = document.getElementById('sender-name').value.trim();
    const email = document.getElementById('sender-email').value.trim();
    const type = document.getElementById('project-type').value;
    const message = document.getElementById('project-message').value.trim();
    const method = e.submitter?.dataset.contactMethod || 'whatsapp';
    const body = `Halo, saya ${name}.\nEmail: ${email}\nKategori layanan: ${type}\n\nDeskripsi proyek:\n${message}`;
    const targetEmail = (window.portfolioContactConfig && window.portfolioContactConfig.email) || 'okjnd439@gmail.com';
    const targetWa = ((window.portfolioContactConfig && window.portfolioContactConfig.whatsappNumber) || '6285133202006').replace(/[^0-9]/g, '');

    if (method === 'email') {
        const subject = `Permintaan proyek: ${type}`;
        window.location.href = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        showToast('Draf email sudah dibuka. Periksa lalu kirim dari aplikasi email.');
        return;
    }

    const whatsappUrl = `https://wa.me/${targetWa}?text=${encodeURIComponent(body)}`;
    const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (!opened) window.location.href = whatsappUrl;
    showToast('WhatsApp dibuka dengan pesan proyek yang sudah disiapkan.');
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
            openProjectModal(actionTarget.dataset.projectId);
            break;
        case 'play-project-video':
            playProjectVideo(actionTarget);
            break;
        case 'scroll-project-rail':
            scrollProjectRail(actionTarget);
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
    const lock = document.createElement('section');
    lock.className = 'phone-lock-screen';
    lock.setAttribute('aria-label', 'Layar kunci');
    lock.innerHTML = '<div class="phone-lock-status"><span>● ● ●</span><span>Wi-Fi　▰</span></div><div class="phone-lock-mark">▣</div><div class="phone-lock-date"></div><div class="phone-lock-time"></div><div class="phone-lock-bottom"><span class="phone-lock-shortcut" aria-hidden="true">▮</span><span class="phone-lock-shortcut" aria-hidden="true">◉</span></div><div class="phone-lock-hint">Geser ke atas untuk membuka</div><div class="phone-lock-home-indicator"></div>';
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
        window.dispatchEvent(new Event('portfolio:entered'));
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
// Hide the initial loader when the page is ready; always recover from a stalled remote resource.
(function initPageLoader() {
    const loader = document.getElementById('page-loader');
    const viewport = document.getElementById('macbook-viewport');
    if (!loader) {
        if (viewport) viewport.classList.remove('is-loading');
        return;
    }
    let hidden = false;
    const startedAt = performance.now();
    const hideLoader = () => {
        if (hidden) return;
        hidden = true;
        if (viewport) viewport.classList.remove('is-loading');
        loader.classList.add('is-hidden');
        setTimeout(() => loader.remove(), 500);
    };
    const fallback = setTimeout(hideLoader, 15000);
    const onReady = () => {
        clearTimeout(fallback);
        const remaining = Math.max(0, 3000 - (performance.now() - startedAt));
        setTimeout(hideLoader, remaining);
    };
    if (document.readyState === 'complete') onReady();
    else window.addEventListener('load', onReady, { once: true });
})();
// Pause decorative wallpaper motion briefly while the user scrolls to keep scrolling responsive.
(function initScrollPerformance() {
    const viewport = document.getElementById('macbook-viewport');
    if (!viewport) return;
    let settleTimer;
    const markScrolling = () => {
        viewport.classList.add('is-scrolling');
        clearTimeout(settleTimer);
        settleTimer = setTimeout(() => viewport.classList.remove('is-scrolling'), 180);
    };
    viewport.addEventListener('scroll', markScrolling, { passive: true, capture: true });
    viewport.addEventListener('wheel', markScrolling, { passive: true });
    viewport.addEventListener('touchmove', markScrolling, { passive: true });
})();

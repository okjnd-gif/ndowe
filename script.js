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
            }, 180);
        }, 3200);
    };
    startRotation();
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

// 2. 5 Varian Wallpaper MacBook Air M4 & Warna Aksen Terpadu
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
        name: 'Sky Blue',
        type: 'image',
        imageUrl: 'asset/wallpaper/m4-skyblue.webp?v=2',
        wpDeep: '#020b12',
        wpMid: '#0a293a',
        bladeDark: '#061f2e',
        bladeMid: '#346582',
        bladeLight: '#8ccce4',
        bladeHighlight: '#dbefed',
        accentPrimary: '#63c5ea',
        accentSecondary: '#346582',
        accentGlow: 'rgba(99, 197, 234, 0.36)',
        accentSoftBg: 'rgba(99, 197, 234, 0.16)',
        accentBorder: 'rgba(140, 204, 228, 0.38)'
    },
    starlight: {
        name: 'Starlight Gold',
        type: 'image',
        imageUrl: 'asset/wallpaper/m4-starlight.webp?v=2',
        wpDeep: '#120901',
        wpMid: '#472d08',
        bladeDark: '#2a1a04',
        bladeMid: '#89611b',
        bladeLight: '#f9c841',
        bladeHighlight: '#fef3c7',
        accentPrimary: '#f9c841',
        accentSecondary: '#c57f14',
        accentGlow: 'rgba(249, 200, 65, 0.38)',
        accentSoftBg: 'rgba(249, 200, 65, 0.16)',
        accentBorder: 'rgba(253, 224, 71, 0.4)'
    },
    teal: {
        name: 'Aqua Teal',
        type: 'image',
        imageUrl: 'asset/wallpaper/m4-teal.webp?v=2',
        wpDeep: '#011114',
        wpMid: '#073c42',
        bladeDark: '#042529',
        bladeMid: '#107d88',
        bladeLight: '#49dfd8',
        bladeHighlight: '#a1efee',
        accentPrimary: '#2fe0dc',
        accentSecondary: '#107d88',
        accentGlow: 'rgba(47, 224, 220, 0.36)',
        accentSoftBg: 'rgba(47, 224, 220, 0.16)',
        accentBorder: 'rgba(161, 239, 238, 0.38)'
    },
    cobalt: {
        name: 'Cobalt Blue',
        type: 'image',
        imageUrl: 'asset/wallpaper/m4-cobalt.webp?v=2',
        wpDeep: '#020618',
        wpMid: '#0a205c',
        bladeDark: '#061440',
        bladeMid: '#11428b',
        bladeLight: '#52b4fb',
        bladeHighlight: '#e0f2fe',
        accentPrimary: '#52b4fb',
        accentSecondary: '#1d4ed8',
        accentGlow: 'rgba(82, 180, 251, 0.38)',
        accentSoftBg: 'rgba(82, 180, 251, 0.16)',
        accentBorder: 'rgba(147, 197, 253, 0.4)'
    },
    indigo: {
        name: 'Electric Indigo',
        type: 'image',
        imageUrl: 'asset/wallpaper/m4-indigo.webp?v=1',
        wpDeep: '#03020c',
        wpMid: '#141042',
        bladeDark: '#0c0930',
        bladeMid: '#4030dc',
        bladeLight: '#3870ef',
        bladeHighlight: '#7ce0ff',
        accentPrimary: '#5b8cff',
        accentSecondary: '#4030dc',
        accentGlow: 'rgba(91, 140, 255, 0.42)',
        accentSoftBg: 'rgba(99, 102, 241, 0.2)',
        accentBorder: 'rgba(124, 224, 255, 0.44)'
    }
};

function buildWallpaperMenu() {
    const list = document.getElementById('wallpaper-model-list');
    if (!list) return;
    list.innerHTML = Object.entries(backgroundThemes).map(([key, item]) => {
        const bgStyle = `background-image: url('${item.imageUrl}'); background-size: cover; background-position: center;`;
        return `
            <button type="button" data-action="set-background-theme" data-background-key="${key}" data-bg-btn="${key}" class="wp-model-card group relative rounded-xl overflow-hidden border border-white/15 hover:border-white/50 text-left transition-all">
                <div class="h-14 w-full relative overflow-hidden" style="${bgStyle}"></div>
                <div class="px-2 py-1.5 bg-slate-950/90 text-[10px] font-medium text-white truncate flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full shrink-0" style="background-color: ${item.accentPrimary};"></span>
                    <span class="truncate">${item.name}</span>
                </div>
            </button>
        `;
    }).join('');
}
buildWallpaperMenu();

const topbarMenus = {
    file: { wrapperId: 'macos-file-menu-wrapper', dropdownId: 'macos-file-dropdown', buttonId: 'macos-file-menu-btn' },
    color: { wrapperId: 'macos-color-menu-wrapper', dropdownId: 'macos-color-dropdown', buttonId: 'macos-color-menu-btn' },
    wallpaper: { wrapperId: 'macos-wallpaper-menu-wrapper', dropdownId: 'macos-wallpaper-dropdown', buttonId: 'macos-wallpaper-menu-btn' },
    render: { wrapperId: 'macos-render-menu-wrapper', dropdownId: 'macos-render-dropdown', buttonId: 'macos-render-menu-btn' },
};

function closeAllTopbarMenus(exceptKey = null) {
    Object.entries(topbarMenus).forEach(([key, cfg]) => {
        if (key === exceptKey) return;
        const dropdown = document.getElementById(cfg.dropdownId);
        const btn = document.getElementById(cfg.buttonId);
        if (dropdown) dropdown.classList.add('hidden');
        if (btn) {
            btn.classList.remove('bg-white/20');
            btn.setAttribute('aria-expanded', 'false');
        }
    });
}

function toggleTopbarMenu(menuKey, e) {
    if (e) e.stopPropagation();
    const cfg = topbarMenus[menuKey];
    if (!cfg) return;
    closeAllTopbarMenus(menuKey);
    const dropdown = document.getElementById(cfg.dropdownId);
    const btn = document.getElementById(cfg.buttonId);
    if (!dropdown) return;
    const willOpen = dropdown.classList.contains('hidden');
    dropdown.classList.toggle('hidden', !willOpen);
    if (btn) {
        btn.classList.toggle('bg-white/20', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    }
}

document.addEventListener('click', (e) => {
    const insideAnyMenu = Object.values(topbarMenus).some((cfg) => {
        const wrapper = document.getElementById(cfg.wrapperId);
        return wrapper && wrapper.contains(e.target);
    });
    if (!insideAnyMenu) {
        closeAllTopbarMenus();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeAllTopbarMenus();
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
        wallpaperStage.dataset.wallpaperTheme = bgKey;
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
        btn.classList.toggle('ring-white/80', isMatch);
    });

    const activeLabel = document.getElementById('active-finish-label');
    if (activeLabel) {
        activeLabel.innerHTML = `
            <span class="w-1.5 h-1.5 rounded-full" style="background-color: ${theme.accentPrimary};"></span>
            <span>${theme.name}</span>
        `;
    }

    try {
        localStorage.setItem('ndowe_wallpaper_theme_v1', bgKey);
    } catch (_) { /* ignore */ }

    closeAllTopbarMenus();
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

    try {
        localStorage.setItem('ndowe_body_theme_v1', mode);
    } catch (_) { /* ignore */ }

    closeAllTopbarMenus();
}

function setBackgroundAnimation(mode, notify = false) {
    const isEnabled = mode !== 'off';
    const normalized = isEnabled ? 'on' : 'off';

    document.body.classList.toggle('bg-animation-off', !isEnabled);

    document.querySelectorAll('[data-bg-anim-btn]').forEach((btn) => {
        btn.classList.toggle('bg-white/10', btn.getAttribute('data-bg-anim-btn') === normalized);
    });
    document.querySelectorAll('[data-bg-anim-check]').forEach((icon) => {
        icon.classList.toggle('hidden', icon.getAttribute('data-bg-anim-check') !== normalized);
    });

    const statusDot = document.getElementById('render-status-dot');
    if (statusDot) {
        statusDot.classList.toggle('bg-emerald-400', isEnabled);
        statusDot.classList.toggle('bg-slate-400', !isEnabled);
        statusDot.title = isEnabled ? 'Animasi Background: ON' : 'Animasi Background: OFF';
    }

    try {
        localStorage.setItem('ndowe_bg_animation_v1', normalized);
    } catch (_) { /* ignore */ }

    closeAllTopbarMenus();
    if (notify) {
        showToast(isEnabled ? 'Animasi background: ON' : 'Animasi background: OFF');
    }
}

// Inisialisasi tema & animasi tersimpan atau default: Bodi Laptop Light, Sky Blue, Animasi ON
let initialBodyTheme = 'light';
let initialWallpaperTheme = 'skyblue';
let initialBgAnimation = 'on';
try {
    const savedBody = localStorage.getItem('ndowe_body_theme_v1');
    const savedWp = localStorage.getItem('ndowe_wallpaper_theme_v1');
    const savedBgAnim = localStorage.getItem('ndowe_bg_animation_v1');
    if (savedBody && laptopBodyThemes[savedBody]) initialBodyTheme = savedBody;
    if (savedWp && backgroundThemes[savedWp]) initialWallpaperTheme = savedWp;
    if (savedBgAnim === 'on' || savedBgAnim === 'off') initialBgAnimation = savedBgAnim;
} catch (_) { /* ignore */ }
setLaptopBodyTheme(initialBodyTheme);
setBackgroundTheme(initialWallpaperTheme);
setBackgroundAnimation(initialBgAnimation, false);

// 4. Pengalih Tampilan MacBook & Layar Penuh
let isFullscreen = false;
function setDisplayMode(mode) {
    isFullscreen = (mode === 'fullscreen');
    document.body.classList.toggle('is-fullscreen-mode', isFullscreen);
}

function toggleDisplayMode() {
    setDisplayMode(isFullscreen ? 'macbook' : 'fullscreen');
}

// 5. Perpindahan 6 Tab Layer (Animasi Geser macOS Desktop Spaces)
const tabOrder = ['home', 'about', 'skill', 'project', 'colorgrade', 'contact'];
let currentTab = 'home';
let isTabTransitioning = false;

let tabTransitionTimer = null;
let lastExitingLayer = null;

const tabTypewriterSelectors = {
    about: '#about-kicker, #about-title, #about-name, #about-role, #about-story-title, #about-story-paragraphs p, #about-experience-title',
    skill: '#skill-kicker, #skill-title, #skill-subtitle, #skill-groups-grid h3, #skill-groups-grid p, #skill-support-label',
    project: '#project-kicker, #project-title, #projects-grid .project-rail-title-wrap h3',
    colorgrade: '#colorgrade-kicker, #colorgrade-title, #colorgrade-subtitle, #raw-case-grid .before-after-heading h3, #raw-case-grid .before-after-heading p',
    contact: '#contact-kicker, #contact-title, #contact-badge, #contact-intro-title, #contact-intro-desc',
};

const activeTypewriterRuns = new Map();

function cancelTabTypewriter(tabKey) {
    const timers = activeTypewriterRuns.get(tabKey);
    if (timers) {
        timers.forEach((id) => clearTimeout(id));
        activeTypewriterRuns.delete(tabKey);
    }
    const layer = document.getElementById(`layer-${tabKey}`);
    if (!layer) return;
    layer.querySelectorAll('[data-typewriter-active="1"]').forEach((el) => {
        if (typeof el._typewriterFullText === 'string') {
            el.textContent = el._typewriterFullText;
        }
        el.classList.remove('is-typing');
        el.style.minHeight = '';
        delete el.dataset.typewriterActive;
    });
}

function cancelAllTabTypewriters() {
    Object.keys(tabTypewriterSelectors).forEach((key) => cancelTabTypewriter(key));
}
window.cancelAllTabTypewriters = cancelAllTabTypewriters;

function startTabTypewriter(tabKey) {
    cancelTabTypewriter(tabKey);
    const selector = tabTypewriterSelectors[tabKey];
    if (!selector) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const layer = document.getElementById(`layer-${tabKey}`);
    if (!layer) return;
    const targets = Array.from(layer.querySelectorAll(selector)).filter((el) => {
        const text = (el.textContent || '').trim();
        return text.length > 0;
    });
    if (!targets.length) return;

    const timers = [];
    activeTypewriterRuns.set(tabKey, timers);

    targets.forEach((el, index) => {
        const fullText = (el.textContent || '').replace(/\s+/g, ' ').trim();
        const rect = el.getBoundingClientRect();
        if (rect.height > 0) {
            el.style.minHeight = `${Math.ceil(rect.height)}px`;
        }
        el._typewriterFullText = fullText;
        el.dataset.typewriterActive = '1';
        el.textContent = '';

        const len = fullText.length;
        const stepSize = len > 110 ? 4 : (len > 45 ? 2 : 1);
        const totalSteps = Math.max(1, Math.ceil(len / stepSize));
        const stepInterval = Math.max(11, Math.min(24, Math.round(520 / totalSteps)));
        const startDelay = Math.min(index * 55, 260);
        let pos = 0;

        const finishEl = () => {
            el.textContent = fullText;
            el.classList.remove('is-typing');
            el.style.minHeight = '';
            delete el.dataset.typewriterActive;
        };

        const tick = () => {
            if (el.dataset.typewriterActive !== '1') return;
            pos = Math.min(len, pos + stepSize);
            el.textContent = fullText.slice(0, pos);
            if (pos >= len) {
                finishEl();
                return;
            }
            const nextId = setTimeout(tick, stepInterval);
            timers.push(nextId);
        };

        const startId = setTimeout(() => {
            if (el.dataset.typewriterActive !== '1') return;
            el.classList.add('is-typing');
            tick();
        }, startDelay);
        timers.push(startId);
    });
}

function syncFileMenuActiveTab(targetTab) {
    document.querySelectorAll('[data-file-tab-btn]').forEach((btn) => {
        btn.classList.toggle('bg-white/10', btn.getAttribute('data-file-tab-btn') === targetTab);
    });
    document.querySelectorAll('[data-file-tab-check]').forEach((icon) => {
        icon.classList.toggle('hidden', icon.getAttribute('data-file-tab-check') !== targetTab);
    });
}
syncFileMenuActiveTab('home');

function switchTab(targetTab) {
    closeAllTopbarMenus();
    if (targetTab === currentTab) return;

    const oldIndex = tabOrder.indexOf(currentTab);
    const newIndex = tabOrder.indexOf(targetTab);
    if (newIndex === -1) return;

    const direction = newIndex > oldIndex ? 'next' : 'prev';
    const oldLayer = document.getElementById(`layer-${currentTab}`);
    const newLayer = document.getElementById(`layer-${targetTab}`);
    if (!oldLayer || !newLayer) return;

    if (tabTransitionTimer) {
        clearTimeout(tabTransitionTimer);
        tabTransitionTimer = null;
    }
    if (lastExitingLayer && lastExitingLayer !== newLayer && lastExitingLayer !== oldLayer) {
        lastExitingLayer.classList.remove('exiting-left', 'exiting-right', 'is-entering');
    }

    cancelTabTypewriter(currentTab);

    isTabTransitioning = true;

    const viewport = document.getElementById('macbook-viewport');
    if (viewport) {
        viewport.classList.add('is-tab-transitioning');
        viewport.setAttribute('data-active-tab', targetTab);
    }

    newLayer.style.transition = 'none';
    newLayer.classList.remove('active', 'exiting-left', 'exiting-right', 'enter-from-left', 'enter-from-right', 'is-entering');
    newLayer.classList.add('is-entering', direction === 'next' ? 'enter-from-right' : 'enter-from-left');
    newLayer.scrollTop = 0;
    void newLayer.offsetWidth;
    newLayer.style.transition = '';

    oldLayer.classList.remove('active', 'enter-from-left', 'enter-from-right', 'is-entering');
    oldLayer.classList.add(direction === 'next' ? 'exiting-left' : 'exiting-right');
    lastExitingLayer = oldLayer;

    newLayer.classList.remove('enter-from-left', 'enter-from-right');
    newLayer.classList.add('active');
    startTabTypewriter(targetTab);

    tabTransitionTimer = setTimeout(() => {
        oldLayer.classList.remove('exiting-left', 'exiting-right');
        newLayer.classList.remove('is-entering');
        if (viewport) viewport.classList.remove('is-tab-transitioning');
        lastExitingLayer = null;
        isTabTransitioning = false;
        tabTransitionTimer = null;
    }, 250);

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
            ? 'space-dot w-5 h-1.5 rounded-full bg-white transition-all duration-150'
            : 'space-dot w-1.5 h-1.5 rounded-full bg-white/40 hover:bg-white/75 transition-all duration-150';
    });

    syncFileMenuActiveTab(targetTab);

    currentTab = targetTab;
}

function stepTab(step) {
    const currentIndex = tabOrder.indexOf(currentTab);
    const nextIndex = currentIndex + step;
    if (nextIndex >= 0 && nextIndex < tabOrder.length) {
        switchTab(tabOrder[nextIndex]);
    }
}

// Kontrol Geser Mouse Drag, Scroll Horizontal / Shift+Wheel & Touch Swipe untuk Berpindah Tab Layar
(function initMacBookScrollAndSwipe() {
    const viewport = document.getElementById('macbook-viewport');
    if (!viewport) return;

    const interactiveIgnoreSelector = 'button, a, input, textarea, select, label, option, video, audio, [role=tab], [role=slider], [contenteditable], #project-modal, .macos-menu-dropdown, .project-carousel, .before-after-showcase, .raw-compare';

    const isOverlayOpen = () => {
        const modal = document.getElementById('project-modal');
        const pinModal = document.getElementById('pin-modal');
        const editorModal = document.getElementById('portfolio-editor-modal');
        return Boolean(
            (modal && !modal.classList.contains('hidden')) ||
            (pinModal && !pinModal.classList.contains('hidden')) ||
            (editorModal && !editorModal.classList.contains('hidden'))
        );
    };

    // 1. Geser Layar Menggunakan Mouse Drag (Klik kiri & geser kiri/kanan)
    let mouseDragging = false;
    let mouseMoved = false;
    let mouseStartX = 0;
    let mouseStartY = 0;
    let mouseLastX = 0;
    let mouseLastY = 0;
    let activeDragLayer = null;

    const resetMouseDrag = () => {
        if (!mouseDragging) return;
        mouseDragging = false;
        viewport.classList.remove('is-mouse-swiping');
        if (activeDragLayer) {
            activeDragLayer.style.transition = '';
            activeDragLayer.style.transform = '';
            activeDragLayer = null;
        }
        mouseMoved = false;
    };

    viewport.addEventListener('dragstart', (e) => {
        const target = e.target instanceof Element ? e.target : null;
        if (target && target.closest(interactiveIgnoreSelector)) return;
        e.preventDefault();
    });

    viewport.addEventListener('mousedown', (e) => {
        if (e.button !== 0 || isTabTransitioning || isOverlayOpen()) return;
        const target = e.target instanceof Element ? e.target : null;
        if (target && target.closest(interactiveIgnoreSelector)) return;
        mouseDragging = true;
        mouseMoved = false;
        mouseStartX = mouseLastX = e.clientX;
        mouseStartY = mouseLastY = e.clientY;
        activeDragLayer = document.getElementById(`layer-${currentTab}`);
    });

    window.addEventListener('mousemove', (e) => {
        if (!mouseDragging) return;
        mouseLastX = e.clientX;
        mouseLastY = e.clientY;
        const dx = mouseLastX - mouseStartX;
        const dy = mouseLastY - mouseStartY;

        if (!mouseMoved) {
            if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) {
                resetMouseDrag();
                return;
            }
            if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.25) {
                mouseMoved = true;
                viewport.classList.add('is-mouse-swiping');
                if (window.getSelection) {
                    const sel = window.getSelection();
                    if (sel && sel.rangeCount) sel.removeAllRanges();
                }
            }
        }

        if (mouseMoved && activeDragLayer) {
            const clamped = Math.max(-120, Math.min(120, dx * 0.35));
            activeDragLayer.style.transition = 'none';
            activeDragLayer.style.transform = `translate3d(${clamped}px, 0, 0)`;
        }
    });

    window.addEventListener('mouseup', () => {
        if (!mouseDragging) return;
        const dx = mouseLastX - mouseStartX;
        const dy = mouseLastY - mouseStartY;
        const wasSwipe = mouseMoved && Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.35;
        resetMouseDrag();
        if (wasSwipe && !isTabTransitioning && !isOverlayOpen()) {
            stepTab(dx < 0 ? 1 : -1);
        }
    });

    window.addEventListener('blur', resetMouseDrag);

    // 2. Dukungan Horizontal Trackpad / Shift + Mouse Wheel
    let wheelCooldownUntil = 0;
    viewport.addEventListener('wheel', (e) => {
        if (isTabTransitioning || isOverlayOpen()) return;
        const now = performance.now();
        if (now < wheelCooldownUntil) return;
        const target = e.target instanceof Element ? e.target : null;
        if (target && target.closest('.project-carousel, .before-after-showcase, .raw-compare')) return;

        const horizontalDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.4
            ? e.deltaX
            : (e.shiftKey && Math.abs(e.deltaY) > 18 ? e.deltaY : 0);

        if (Math.abs(horizontalDelta) > 28) {
            e.preventDefault();
            wheelCooldownUntil = now + 320;
            stepTab(horizontalDelta > 0 ? 1 : -1);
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
        if (target && target.closest(interactiveIgnoreSelector)) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (isOverlayOpen()) return;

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

async function handleContactSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget || e.target;
    const name = document.getElementById('sender-name').value.trim();
    const email = document.getElementById('sender-email').value.trim();
    const type = document.getElementById('project-type').value;
    const message = document.getElementById('project-message').value.trim();
    const submitter = e.submitter;
    const method = submitter?.dataset.contactMethod || 'whatsapp';
    const body = `Halo, saya ${name}.\nEmail: ${email}\nKategori layanan: ${type}\n\nDeskripsi proyek:\n${message}`;
    const targetEmail = (window.portfolioContactConfig && window.portfolioContactConfig.email) || 'okjnd439@gmail.com';
    const targetWa = ((window.portfolioContactConfig && window.portfolioContactConfig.whatsappNumber) || '6285133202006').replace(/[^0-9]/g, '');

    if (method === 'email') {
        const subject = `Permintaan Proyek: ${type} — ${name}`;
        const labelEl = document.getElementById('contact-email-btn-label');
        const originalLabel = labelEl ? labelEl.textContent : 'Kirim via Email';
        if (submitter) submitter.disabled = true;
        if (labelEl) labelEl.textContent = 'Mengirim...';

        try {
            const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name,
                    email,
                    _replyto: email,
                    _subject: subject,
                    kategori_layanan: type,
                    pesan: message,
                    _template: 'table',
                    _captcha: 'false'
                })
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || data.success === 'false' || data.success === false) {
                throw new Error(data.message || 'Gagal mengirim email.');
            }

            const host = window.location.hostname;
            if (host && host !== '127.0.0.1' && host !== 'localhost') {
                fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, serviceType: type, message })
                }).catch(() => {});
            }

            if (form) form.reset();
            showToast(`Notifikasi pesan terkirim ke Gmail (${targetEmail})!`);
        } catch (err) {
            const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(targetEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            const opened = window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer');
            if (!opened) {
                window.location.href = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            }
            showToast(`Membuka Gmail ke ${targetEmail} untuk mengirim pesan.`);
        } finally {
            if (submitter) submitter.disabled = false;
            if (labelEl) labelEl.textContent = originalLabel;
        }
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
        case 'toggle-topbar-menu':
            toggleTopbarMenu(actionTarget.dataset.menuKey, event);
            break;
        case 'set-laptop-body-theme':
            setLaptopBodyTheme(actionTarget.dataset.bodyMode);
            break;
        case 'set-background-theme':
            setBackgroundTheme(actionTarget.dataset.backgroundKey);
            break;
        case 'set-bg-animation':
            setBackgroundAnimation(actionTarget.dataset.bgAnim, true);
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
        setTimeout(() => loader.remove(), 420);
    };
    const fallback = setTimeout(hideLoader, 8000);
    const waitForVisualAssets = async () => {
        const wallpaperImg = document.getElementById('m4-custom-wallpaper-img');
        const heroImg = document.getElementById('home-hero-img');
        const decodeSafe = (img) => {
            if (!img || typeof img.decode !== 'function') return Promise.resolve();
            if (img.complete && img.naturalWidth > 0) return img.decode().catch(() => {});
            return new Promise((resolve) => {
                const done = () => img.decode().catch(() => {}).finally(resolve);
                img.addEventListener('load', done, { once: true });
                img.addEventListener('error', resolve, { once: true });
            });
        };
        const fontWait = document.fonts && document.fonts.ready ? document.fonts.ready.catch(() => {}) : Promise.resolve();
        await Promise.all([decodeSafe(wallpaperImg), decodeSafe(heroImg), fontWait]);
    };
    const onReady = () => {
        waitForVisualAssets().finally(() => {
            clearTimeout(fallback);
            const remaining = Math.max(0, 2400 - (performance.now() - startedAt));
            setTimeout(hideLoader, remaining);
        });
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

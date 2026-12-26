/* SCREEN SWITCHING */
function showPlayScreen() {
    const logoScreen = document.getElementById('riddleMeUpLogoScreen');
    const loadingLayer = document.getElementById('riddleMeUpLoadingLayer');
    const bgImg = document.getElementById('riddleMeUpBgImg');
    const playLayer = document.getElementById('riddleMeUpPlayLayer');

    if (logoScreen) logoScreen.classList.remove('is-active');
    if (loadingLayer) loadingLayer.classList.remove('is-active');
    if (bgImg) bgImg.classList.add('is-active');
    if (playLayer) playLayer.classList.add('is-active');
}

/* SEQUENCE: WEBP -> LOADING -> PLAY */
function startRiddleMeUpSequence() {
    const logoScreen = document.getElementById('riddleMeUpLogoScreen');
    const bgImg = document.getElementById('riddleMeUpBgImg');
    const loadingLayer = document.getElementById('riddleMeUpLoadingLayer');
    const progressFill = document.getElementById('riddleMeUpProgressFill');

    if (!logoScreen || !bgImg || !loadingLayer || !progressFill) {
        return;
    }

    const logoVisibleMs = 1750;
    const fadeDurationMs = 450;
    const loadingDurationMs = 2000;

    setTimeout(() => {
        logoScreen.classList.remove('is-active');
        bgImg.classList.add('is-active');
        loadingLayer.classList.add('is-active');

        setTimeout(() => {
            const startTime = performance.now();

            function animateLoadingBar(now) {
                const elapsed = now - startTime;
                const progress = Math.min((elapsed / loadingDurationMs) * 100, 100);
                progressFill.style.width = `${progress}%`;

                if (progress < 100) {
                    requestAnimationFrame(animateLoadingBar);
                } else {
                    setTimeout(() => {
                        showPlayScreen();
                    }, 160);
                }
            }

            requestAnimationFrame(animateLoadingBar);
        }, fadeDurationMs * 0.45);
    }, logoVisibleMs);
}

/* INIT */
function initRiddleMeUpMenu() {
    const playBtn = document.getElementById('riddleMeUpPlayBtn');
    const dailyBtn = document.getElementById('riddleMeUpDailyBtn');
    const journeyBtn = document.getElementById('riddleMeUpJourneyBtn');
    const shopBtn = document.getElementById('riddleMeUpShopBtn');
    const settingsBtn = document.getElementById('riddleMeUpSettingsBtn');
    const addCoinsBtn = document.getElementById('riddleMeUpAddCoinsBtn');

    if (playBtn) {
        playBtn.addEventListener('click', () => console.log('riddleMeUp: Play clicked'));
    }
    if (dailyBtn) {
        dailyBtn.addEventListener('click', () => console.log('riddleMeUp: Daily Challenge clicked'));
    }
    if (journeyBtn) {
        journeyBtn.addEventListener('click', () => console.log('riddleMeUp: Riddle Journey clicked'));
    }
    if (shopBtn) {
        shopBtn.addEventListener('click', () => console.log('riddleMeUp: Shop clicked'));
    }
    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => console.log('riddleMeUp: Settings clicked'));
    }
    if (addCoinsBtn) {
        addCoinsBtn.addEventListener('click', () => console.log('riddleMeUp: Add Coins clicked'));
    }

    startRiddleMeUpSequence();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRiddleMeUpMenu);
} else {
    initRiddleMeUpMenu();
}

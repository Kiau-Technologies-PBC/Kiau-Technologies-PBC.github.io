(function () {
    function getMainTarget() {
        return document.querySelector('main, [role="main"], #projects, .section, .mosaic, .tagline-block, .hero, .content, article');
    }

    function ensureSkipLink() {
        if (!document.body || document.querySelector('.skip-link')) {
            return;
        }

        var target = getMainTarget();
        if (!target) {
            return;
        }

        if (!target.id) {
            target.id = 'main-content';
        }
        if (!target.hasAttribute('tabindex')) {
            target.setAttribute('tabindex', '-1');
        }

        var skipLink = document.createElement('a');
        skipLink.className = 'skip-link';
        skipLink.href = '#' + target.id;
        skipLink.textContent = 'Skip to main content';
        document.body.insertBefore(skipLink, document.body.firstChild);
    }

    function normalizeHomeLinks() {
        var links = document.querySelectorAll('a[href="#"]');
        links.forEach(function (link) {
            var className = link.className || '';
            var text = (link.textContent || '').trim().toLowerCase();
            var looksLikeHome = /nav-logo|hdr-logo|nav-wordmark/.test(className) || text === 'kiau technologies';

            if (looksLikeHome) {
                link.setAttribute('href', 'index.html');
                if (!link.getAttribute('aria-label')) {
                    link.setAttribute('aria-label', 'Go to home page');
                }
            }
        });
    }

    function improveActionLinks() {
        var actionLinks = document.querySelectorAll('a[href="#"][onclick]');
        actionLinks.forEach(function (link) {
            if (!link.hasAttribute('role')) {
                link.setAttribute('role', 'button');
            }
            if (!link.hasAttribute('aria-expanded')) {
                link.setAttribute('aria-expanded', 'false');
            }
            link.addEventListener('click', function () {
                window.requestAnimationFrame(function () {
                    var expanded = /see less/i.test(link.textContent || '');
                    link.setAttribute('aria-expanded', expanded ? 'true' : 'false');
                });
            });
            link.addEventListener('keydown', function (event) {
                if (event.key === ' ' || event.key === 'Spacebar') {
                    event.preventDefault();
                    link.click();
                }
            });
        });
    }

    function labelNavs() {
        var navs = document.querySelectorAll('nav');
        navs.forEach(function (nav, index) {
            if (!nav.getAttribute('aria-label')) {
                nav.setAttribute('aria-label', index === 0 ? 'Primary navigation' : 'Navigation');
            }
        });
    }

    var BANNER_KEY = 'kiauUpdateBannerDismissed';

    function showUpdateBanner() {
        if (!document.body || document.querySelector('.site-update-banner')) {
            return;
        }
        try {
            if (localStorage.getItem(BANNER_KEY) === '1') {
                return;
            }
        } catch (e) { /* storage blocked: show the banner anyway */ }

        var banner = document.createElement('div');
        banner.className = 'site-update-banner';
        banner.setAttribute('role', 'region');
        banner.setAttribute('aria-label', 'Site announcement');

        var text = document.createElement('p');
        text.appendChild(document.createTextNode('Our website will be updated soon. Thanks for your patience while we work on it. Questions? Reach us at '));
        var email = document.createElement('a');
        email.href = 'mailto:hello@kiau.tech';
        email.textContent = 'hello@kiau.tech';
        text.appendChild(email);
        text.appendChild(document.createTextNode('.'));

        var close = document.createElement('button');
        close.type = 'button';
        close.setAttribute('aria-label', 'Dismiss announcement');
        close.textContent = '\u00d7';
        close.addEventListener('click', function () {
            banner.remove();
            try { localStorage.setItem(BANNER_KEY, '1'); } catch (e) { /* ignore */ }
        });

        banner.appendChild(text);
        banner.appendChild(close);
        document.body.appendChild(banner);
    }

    function init() {
        showUpdateBanner();
        ensureSkipLink();
        normalizeHomeLinks();
        improveActionLinks();
        labelNavs();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();

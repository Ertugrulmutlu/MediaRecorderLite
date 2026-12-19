(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

  // Enable progressive reveal styles only when JS runs and motion is allowed
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-enabled');
  }

  // 1. Mobile navigation drawer
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');

  if (navToggle && siteNav) {
    const closeNav = () => {
      navToggle.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('is-open');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      siteNav.classList.toggle('is-open', !isOpen);
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 820 && siteNav.classList.contains('is-open')) {
        closeNav();
      }
    });
  }

  // 2. Hero 3D stage mode switcher + cursor-responsive parallax tilt
  const heroStage = document.getElementById('hero-stage');
  const heroOrbit = document.getElementById('hero-orbit');
  const stageButtons = document.querySelectorAll('[data-stage-mode]');

  if (heroStage && stageButtons.length) {
    const setMode = (mode) => {
      heroStage.setAttribute('data-mode', mode);
      stageButtons.forEach((btn) => {
        const active = btn.getAttribute('data-stage-mode') === mode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    };

    stageButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        setMode(btn.getAttribute('data-stage-mode'));
      });
    });
  }

  if (heroStage && heroOrbit && hasFinePointer && !prefersReducedMotion) {
    let targetX = 6;
    let targetY = -11;
    let currentX = 6;
    let currentY = -11;
    let rafId = 0;

    const restTilt = () => {
      const mode = heroStage.getAttribute('data-mode');
      if (mode === 'layered') return { x: 6, y: -11 };
      return { x: 3, y: -5 };
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      heroOrbit.style.setProperty('--tilt-x', `${currentX.toFixed(2)}deg`);
      heroOrbit.style.setProperty('--tilt-y', `${currentY.toFixed(2)}deg`);

      if (Math.abs(targetX - currentX) > 0.03 || Math.abs(targetY - currentY) > 0.03) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    heroStage.addEventListener('pointermove', (event) => {
      const rect = heroStage.getBoundingClientRect();
      const normX = (event.clientX - rect.left) / rect.width - 0.5;
      const normY = (event.clientY - rect.top) / rect.height - 0.5;
      targetY = normX * 16;
      targetX = -normY * 12;
      scheduleTick();
    });

    heroStage.addEventListener('pointerleave', () => {
      const rest = restTilt();
      targetX = rest.x;
      targetY = rest.y;
      scheduleTick();
    });
  }

  // 3. Interactive workflow storyboard tabs (click + keyboard navigation)
  const wfTabs = Array.from(document.querySelectorAll('[data-wf-step]'));
  const wfPanel = document.getElementById('wf-panel');

  if (wfTabs.length && wfPanel) {
    const activateTab = (index, moveFocus = false) => {
      const tab = wfTabs[index];
      if (!tab) return;
      wfTabs.forEach((btn, i) => {
        const selected = i === index;
        btn.classList.toggle('is-active', selected);
        btn.setAttribute('aria-selected', String(selected));
        btn.setAttribute('tabindex', selected ? '0' : '-1');
      });
      wfPanel.setAttribute('data-active-step', String(index));
      wfPanel.setAttribute('aria-labelledby', tab.id);
      if (moveFocus) tab.focus();
    };

    wfTabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateTab(index));
      tab.addEventListener('keydown', (event) => {
        let nextIndex = null;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
          nextIndex = (index + 1) % wfTabs.length;
        } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
          nextIndex = (index - 1 + wfTabs.length) % wfTabs.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = wfTabs.length - 1;
        }
        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(nextIndex, true);
        }
      });
    });

    // Initialize roving tabindex
    activateTab(0, false);
  }

  // 4. Interactive dark vs. light screenshot comparison slider
  const compareFrame = document.getElementById('compare-frame');
  const compareRange = document.getElementById('compare-range');

  if (compareFrame && compareRange) {
    const updateSplit = () => {
      compareFrame.style.setProperty('--split', `${compareRange.value}%`);
    };
    compareRange.addEventListener('input', updateSplit);
    updateSplit();
  }

  // 5. Scroll-driven reveals & package-size bar animation
  const sizePanel = document.getElementById('size-panel');
  const revealItems = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
    if (sizePanel) sizePanel.classList.add('is-animated');
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            if (entry.target === sizePanel) {
              entry.target.classList.add('is-animated');
            }
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    revealItems.forEach((el) => observer.observe(el));
    if (sizePanel) observer.observe(sizePanel);

    // Ensure bars and reveals settle gracefully even on instant full-page renders
    window.setTimeout(() => {
      revealItems.forEach((el) => el.classList.add('is-visible'));
      if (sizePanel) sizePanel.classList.add('is-animated');
    }, 1200);
  }
})();

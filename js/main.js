/* ==========================================================================
   SPROUTS AND LANDS — Enhanced Interactive Logic & Playable Mini-Games
   ========================================================================== */

(() => {
  'use strict';

  const DATA = window.SPROUTS_DATA;
  const STORAGE_KEY = 'sprouts_and_lands_bookings_v1';
  const SPORE_KEY = 'sprouts_cozy_spores_v1';
  const WISH_KEY = 'sprouts_launch_wishes_v1';
  const RELEASE_ISO = '2027-02-24T15:30:00+05:30';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(message) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 3000);
  }

  /* ------------------------------------------------------------------------
     Shared Spore Wallet & Easter Eggs
     ------------------------------------------------------------------------ */
  let totalSpores = Number(localStorage.getItem(SPORE_KEY) || 0) || 0;

  function addSpores(amount) {
    totalSpores = Math.max(0, totalSpores + amount);
    localStorage.setItem(SPORE_KEY, String(totalSpores));
    syncSporeDisplays();
  }

  function syncSporeDisplays() {
    const globalEl = $('#globalSporeCount');
    const gardenEl = $('#sporeCount');
    if (globalEl) globalEl.textContent = String(totalSpores);
    if (gardenEl) gardenEl.textContent = String(totalSpores);
  }

  function initEasterEggs() {
    let logoClicks = 0;
    let secretClaimed = false;

    const triggerLogoSecret = () => {
      logoClicks += 1;
      if (logoClicks >= 5 && !secretClaimed) {
        secretClaimed = true;
        addSpores(25);
        showToast('Secret Unlocked! Mosslight Blessing: +25 Spores!');
      } else if (logoClicks >= 2 && logoClicks < 5 && !secretClaimed) {
        showToast(`Keep tapping the logo... (${5 - logoClicks} left)`);
      }
    };

    $('#navLogoBrand')?.addEventListener('click', triggerLogoSecret);
    $('#heroLogoImg')?.addEventListener('click', triggerLogoSecret);

    const wishBtn = $('#wishStarBtn');
    const wishCountEl = $('#wishCount');
    let wishes = Number(localStorage.getItem(WISH_KEY) || 0) || 0;
    if (wishCountEl) wishCountEl.textContent = String(wishes);

    wishBtn?.addEventListener('click', () => {
      wishes += 1;
      localStorage.setItem(WISH_KEY, String(wishes));
      if (wishCountEl) wishCountEl.textContent = String(wishes);
      if (wishes % 5 === 0) {
        addSpores(5);
        showToast(`Wish #${wishes} sent! +5 Star Spores!`);
      } else {
        showToast(`Launch wish #${wishes} sent to the meadows!`);
      }
    });
  }

  /* ------------------------------------------------------------------------
     1. Navigation & Subtle Scroll Reveal
     ------------------------------------------------------------------------ */
  function scrollToTopSmooth(e) {
    if (e) e.preventDefault();
    const menu = $('#navMenu');
    const toggle = $('#navToggle');
    if (menu) menu.classList.remove('is-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, left: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  function initNavigation() {
    const toggle = $('#navToggle');
    const menu = $('#navMenu');
    const links = $$('.nav-link');

    $$('.back-to-top, a[href="#top"]').forEach((el) => {
      el.addEventListener('click', scrollToTopSmooth);
    });

    if (toggle && menu) {
      toggle.addEventListener('click', () => {
        const isOpen = menu.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(isOpen));
      });

      $$('a', menu).forEach((link) => {
        link.addEventListener('click', () => {
          menu.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });

      document.addEventListener('click', (e) => {
        if (!menu.contains(e.target) && !toggle.contains(e.target)) {
          menu.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    }

    const sectionIds = ['about', 'characters', 'features', 'arcade', 'environments', 'gallery', 'prebook', 'release'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const navObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            links.forEach((a) => {
              a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
            });
          });
        },
        { rootMargin: '-32% 0px -56% 0px' }
      );
      sections.forEach((sec) => navObs.observe(sec));

      const revealSections = $$('.reveal-section');
      revealSections.forEach((sec) => sec.classList.add('is-pending-reveal'));
      const revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.remove('is-pending-reveal');
              entry.target.classList.add('is-revealed');
              revealObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05 }
      );
      revealSections.forEach((sec) => revealObs.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     2. Hero Scene Switcher & Fireflies
     ------------------------------------------------------------------------ */
  let setHeroSceneExternal = null;

  function initHero() {
    const imgs = $$('.hero-bg-img');
    const pills = $$('.scene-pill');
    const fireflyLayer = $('#fireflyLayer');
    let activeIdx = 0;
    let autoTimer = null;

    function setScene(idx) {
      activeIdx = idx;
      imgs.forEach((img, i) => img.classList.toggle('is-active', i === idx));
      pills.forEach((btn, i) => btn.classList.toggle('is-active', i === idx));
    }

    setHeroSceneExternal = (idx) => {
      setScene(idx);
      clearInterval(autoTimer);
    };

    pills.forEach((btn) => {
      btn.addEventListener('click', () => {
        setScene(Number(btn.dataset.scene || 0));
        clearInterval(autoTimer);
      });
    });

    autoTimer = setInterval(() => {
      setScene((activeIdx + 1) % imgs.length);
    }, 6500);

    if (fireflyLayer) {
      for (let i = 0; i < 12; i += 1) {
        const dot = document.createElement('span');
        dot.className = 'firefly';
        dot.style.left = `${(i * 8.1 + 5) % 94}%`;
        dot.style.top = `${20 + ((i * 19) % 66)}%`;
        dot.style.animationDuration = `${4 + (i % 4) * 0.9}s`;
        dot.style.animationDelay = `${(i % 5) * 0.7}s`;
        fireflyLayer.appendChild(dot);
      }
    }
  }

  /* ------------------------------------------------------------------------
     3. About Section: Promo Drawer + Mini-Garden
     ------------------------------------------------------------------------ */
  function initAboutSection(openLightbox) {
    const promoGrid = $('#promoGrid');
    if (promoGrid) {
      promoGrid.innerHTML = DATA.promoFrames
        .map(
          (frame, idx) => `
          <article class="promo-thumb-card">
            <button type="button" class="promo-thumb-img-btn" data-promo-idx="${idx}" aria-label="View ${frame.title}">
              <img src="${frame.src}" alt="${frame.title}" class="promo-thumb-img" loading="lazy" />
            </button>
            <div class="promo-thumb-footer">
              <span class="promo-thumb-label">${frame.title}</span>
              <button type="button" class="promo-hero-btn" data-hero-idx="${idx}">Use in Hero</button>
            </div>
          </article>
        `
        )
        .join('');

      $$('[data-promo-idx]', promoGrid).forEach((btn) => {
        btn.addEventListener('click', () => openLightbox(DATA.promoFrames, Number(btn.dataset.promoIdx)));
      });

      $$('[data-hero-idx]', promoGrid).forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.heroIdx);
          if (setHeroSceneExternal) setHeroSceneExternal(idx);
          showToast(`Hero scene set to "${DATA.promoFrames[idx].title}"!`);
          document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
        });
      });
    }

    const btnPlant = $('#btnPlant');
    const btnWater = $('#btnWater');
    const btnHarvest = $('#btnHarvest');
    const waterDropsEl = $('#waterDrops');
    const gardenVisual = $('#gardenVisual');
    const gardenStageImg = $('#gardenStageImg');
    const gardenProgressFill = $('#gardenProgressFill');
    const gardenStageLabel = $('#gardenStageLabel');
    const gardenStatus = $('#gardenStatus');

    let stage = 0;

    function popVisual() {
      if (!gardenVisual) return;
      gardenVisual.classList.remove('is-pop');
      void gardenVisual.offsetWidth;
      gardenVisual.classList.add('is-pop');
    }

    function renderGarden() {
      if (!btnPlant || !btnWater || !btnHarvest) return;
      if (stage === 0) {
        gardenStageImg.src = 'assets/icons/seed-bag.png';
        gardenStageImg.alt = 'Seed pouch ready to plant';
        gardenProgressFill.style.width = '0%';
        gardenStageLabel.textContent = 'Stage 0/3: Empty Plot';
        gardenStatus.innerHTML = 'Tap <strong>Plant</strong> to start!';
        waterDropsEl.textContent = '0';
        btnPlant.disabled = false;
        btnWater.disabled = true;
        btnHarvest.disabled = true;
      } else if (stage === 1) {
        gardenStageImg.src = 'assets/icons/sun-seed.png';
        gardenStageImg.alt = 'Planted Sun Sprout seed';
        gardenProgressFill.style.width = '34%';
        gardenStageLabel.textContent = 'Stage 1/3: Planted';
        gardenStatus.innerHTML = 'Now tap <strong>Water</strong> twice!';
        waterDropsEl.textContent = '0';
        btnPlant.disabled = true;
        btnWater.disabled = false;
        btnHarvest.disabled = true;
      } else if (stage === 2) {
        gardenStageImg.src = 'assets/icons/sprout.png';
        gardenStageImg.alt = 'Growing green sprout';
        gardenProgressFill.style.width = '68%';
        gardenStageLabel.textContent = 'Stage 2/3: Seedling';
        gardenStatus.innerHTML = 'One more drop to blossom!';
        waterDropsEl.textContent = '1';
        btnPlant.disabled = true;
        btnWater.disabled = false;
        btnHarvest.disabled = true;
      } else {
        gardenStageImg.src = 'assets/icons/rainbow-sprout.png';
        gardenStageImg.alt = 'Full glowing Rainbow Sprout';
        gardenProgressFill.style.width = '100%';
        gardenStageLabel.textContent = 'Stage 3/3: Radiant Blossom!';
        gardenStatus.innerHTML = 'Tap <strong>Harvest</strong> for +10 Spores!';
        waterDropsEl.textContent = '2';
        btnPlant.disabled = true;
        btnWater.disabled = true;
        btnHarvest.disabled = false;
      }
      syncSporeDisplays();
    }

    btnPlant?.addEventListener('click', () => {
      stage = 1;
      popVisual();
      renderGarden();
    });

    btnWater?.addEventListener('click', () => {
      if (stage === 1 || stage === 2) {
        stage += 1;
        popVisual();
        renderGarden();
      }
    });

    btnHarvest?.addEventListener('click', () => {
      if (stage === 3) {
        addSpores(10);
        stage = 0;
        popVisual();
        renderGarden();
        showToast('+10 Cozy Spores collected!');
      }
    });

    renderGarden();
  }

  /* ------------------------------------------------------------------------
     4. Interactive Character Showcase
     ------------------------------------------------------------------------ */
  function initCharacterShowcase() {
    const selectorEl = $('#charSelector');
    const actorEl = $('#meadowActor');
    const actorSprite = $('#actorSprite');
    const speechEl = $('#charSpeechBubble');
    const sparkleBurst = $('#sparkleBurst');
    const paradeTrack = $('#paradeTrack');
    const viewport = $('#meadowViewport');

    const nameEl = $('#charNameHeading');
    const roleEl = $('#charRoleText');
    const colorBadgeEl = $('#charColorBadge');
    const descEl = $('#charDescription');
    const traitsEl = $('#charTraits');
    const poseStripGrid = $('#poseStripGrid');

    const poseBtns = $$('.pose-btn');
    const walkBtn = $('#btnToggleWalk');
    const walkBtnLabel = $('#walkBtnLabel');
    const paradeBtn = $('#btnParadeMode');
    const skyBtns = $$('.sky-chip');

    let selectedId = DATA.characters[0].id;
    let activePose = 'front';
    let isWalking = false;
    let isParade = false;
    let quoteIndex = 0;
    let walkInterval = null;
    let walkPos = 50;
    let walkDir = 1;
    let walkFrameToggle = false;

    const getActiveChar = () => DATA.characters.find((c) => c.id === selectedId) || DATA.characters[0];

    function triggerSparkles() {
      if (!sparkleBurst) return;
      sparkleBurst.innerHTML = '';
      const glyphs = ['✦', '✿', '♥', '★'];
      [[-36, -44], [36, -48], [-20, -60], [24, -58]].forEach(([bx, by], i) => {
        const span = document.createElement('span');
        span.className = 'burst-particle';
        span.textContent = glyphs[i % glyphs.length];
        span.style.setProperty('--bx', `${bx}px`);
        span.style.setProperty('--by', `${by}px`);
        span.style.color = i % 2 === 0 ? '#F7EBAA' : '#D99A9A';
        sparkleBurst.appendChild(span);
      });
    }

    function renderSelector() {
      if (!selectorEl) return;
      selectorEl.innerHTML = DATA.characters
        .map(
          (ch) => `
          <button type="button" class="char-select-card ${ch.id === selectedId ? 'is-active' : ''}" data-char-id="${ch.id}" role="tab" aria-selected="${ch.id === selectedId}">
            <img src="${ch.poses.front}" alt="${ch.name} (${ch.colorLabel})" class="char-card-sprite" />
            <span class="char-card-name">${ch.name}</span>
            <span class="char-card-color" style="background:${ch.badgeBg}; border-color:${ch.badgeBorder};">${ch.colorLabel}</span>
          </button>
        `
        )
        .join('');

      $$('.char-select-card', selectorEl).forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedId = btn.dataset.charId;
          quoteIndex = 0;
          if (isParade) toggleParade(false);
          renderAll();
          hopAndSpeak();
        });
      });
    }

    function renderDetails() {
      const ch = getActiveChar();
      nameEl.textContent = ch.name;
      roleEl.textContent = ch.role;
      colorBadgeEl.textContent = `${ch.colorLabel} Companion`;
      colorBadgeEl.style.background = ch.badgeBg;
      colorBadgeEl.style.borderColor = ch.badgeBorder;
      descEl.textContent = ch.description;
      traitsEl.innerHTML = ch.traits.map((t) => `<span class="trait-chip">${t}</span>`).join('');

      poseStripGrid.innerHTML = [
        { key: 'front', label: 'Front' },
        { key: 'side', label: 'Side' },
        { key: 'walk', label: 'Walk' }
      ]
        .map(
          (p) => `
          <button type="button" class="pose-thumb-btn ${activePose === p.key ? 'is-active' : ''}" data-pose-thumb="${p.key}">
            <img src="${ch.poses[p.key]}" alt="${ch.name} ${p.label}" class="pose-thumb-img" />
            <span class="pose-thumb-label">${p.label}</span>
          </button>
        `
        )
        .join('');

      $$('.pose-thumb-btn', poseStripGrid).forEach((btn) => {
        btn.addEventListener('click', () => setPose(btn.dataset.poseThumb));
      });
    }

    function renderActor() {
      const ch = getActiveChar();
      actorSprite.src = ch.poses[activePose];
      actorSprite.alt = `${ch.name} ${activePose} pose`;
      poseBtns.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.pose === activePose));
    }

    function setPose(pose) {
      if (isWalking) stopWalking();
      if (isParade) toggleParade(false);
      activePose = pose;
      renderActor();
      renderDetails();
    }

    function hopAndSpeak() {
      const ch = getActiveChar();
      quoteIndex = (quoteIndex + 1) % ch.quotes.length;
      speechEl.textContent = `${ch.name}: "${ch.quotes[quoteIndex]}"`;
      actorEl.classList.remove('is-hopping');
      void actorEl.offsetWidth;
      actorEl.classList.add('is-hopping');
      triggerSparkles();
    }

    function startWalking() {
      if (isParade) toggleParade(false);
      isWalking = true;
      walkBtn.setAttribute('aria-pressed', 'true');
      walkBtnLabel.textContent = 'Pause Walk';
      actorEl.classList.add('is-walking');
      const ch = getActiveChar();
      speechEl.textContent = `${ch.name} is patrolling! Click to cheer!`;

      clearInterval(walkInterval);
      walkInterval = setInterval(() => {
        walkPos += walkDir * 2.4;
        if (walkPos >= 78) {
          walkPos = 78;
          walkDir = -1;
        } else if (walkPos <= 22) {
          walkPos = 22;
          walkDir = 1;
        }
        actorEl.style.left = `${walkPos}%`;
        actorEl.classList.toggle('is-facing-left', walkDir < 0);

        walkFrameToggle = !walkFrameToggle;
        const curr = getActiveChar();
        actorSprite.src = walkFrameToggle ? curr.poses.walk : curr.poses.side;
      }, 220);
    }

    function stopWalking() {
      isWalking = false;
      clearInterval(walkInterval);
      walkBtn.setAttribute('aria-pressed', 'false');
      walkBtnLabel.textContent = 'Animate Walk';
      actorEl.classList.remove('is-walking', 'is-facing-left');
      actorEl.style.left = '50%';
      walkPos = 50;
      renderActor();
    }

    function toggleParade(forceState) {
      isParade = typeof forceState === 'boolean' ? forceState : !isParade;
      if (isParade) {
        stopWalking();
        actorEl.hidden = true;
        paradeTrack.hidden = false;
        paradeBtn.setAttribute('aria-pressed', 'true');
        paradeBtn.textContent = 'Single View';
        speechEl.textContent = 'All 5 companions marching together!';
        paradeTrack.innerHTML = DATA.characters
          .map(
            (ch) => `
            <div class="parade-item">
              <img src="${ch.poses.walk}" alt="${ch.name} walking" class="parade-sprite" />
              <span class="parade-name">${ch.name}</span>
            </div>
          `
          )
          .join('');
      } else {
        actorEl.hidden = false;
        paradeTrack.hidden = true;
        paradeBtn.setAttribute('aria-pressed', 'false');
        paradeBtn.textContent = 'Parade All 5';
        const ch = getActiveChar();
        speechEl.textContent = `${ch.name}: "${ch.quotes[0]}"`;
      }
    }

    function renderAll() {
      renderSelector();
      renderActor();
      renderDetails();
      if (!isWalking && !isParade) {
        const ch = getActiveChar();
        speechEl.textContent = `${ch.name}: "${ch.quotes[0]}"`;
      }
    }

    poseBtns.forEach((btn) => btn.addEventListener('click', () => setPose(btn.dataset.pose)));
    walkBtn?.addEventListener('click', () => (isWalking ? stopWalking() : startWalking()));
    paradeBtn?.addEventListener('click', () => toggleParade());

    actorEl?.addEventListener('click', hopAndSpeak);
    actorEl?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        hopAndSpeak();
      }
    });

    skyBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const sky = btn.dataset.sky;
        viewport.dataset.sky = sky;
        skyBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.sky === sky));
      });
    });

    renderAll();
  }

  /* ------------------------------------------------------------------------
     5. Toolbelt & UI Craft (Color Palette Removed)
     ------------------------------------------------------------------------ */
  function initCraftShowcase(openLightbox) {
    const toolbeltGrid = $('#toolbeltGrid');
    const caption = $('#toolbeltCaption');
    const tabs = $$('.craft-tab');
    const panes = $$('.craft-pane');

    if (toolbeltGrid) {
      toolbeltGrid.innerHTML = DATA.toolbeltIcons
        .map(
          (icon, idx) => `
          <button type="button" class="toolbelt-item ${idx === 0 ? 'is-active' : ''}" data-icon-idx="${idx}" title="${icon.name}">
            <img src="${icon.src}" alt="${icon.name}" class="toolbelt-icon-img" loading="lazy" />
          </button>
        `
        )
        .join('');

      const items = $$('.toolbelt-item', toolbeltGrid);
      const selectIcon = (idx) => {
        const icon = DATA.toolbeltIcons[idx];
        items.forEach((el, i) => el.classList.toggle('is-active', i === idx));
        caption.innerHTML = `<strong>${icon.name}:</strong> ${icon.info}`;
      };

      items.forEach((btn) => {
        const idx = Number(btn.dataset.iconIdx);
        btn.addEventListener('click', () => selectIcon(idx));
        btn.addEventListener('mouseenter', () => selectIcon(idx));
      });
      selectIcon(0);
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.craft;
        tabs.forEach((t) => {
          const active = t.dataset.craft === target;
          t.classList.toggle('is-active', active);
          t.classList.toggle('btn-gold', active);
          t.classList.toggle('btn-parchment', !active);
        });
        panes.forEach((p) => {
          const match = p.id === `craft-${target}`;
          p.hidden = !match;
          p.classList.toggle('is-active', match);
        });
      });
    });

    $$('.open-asset-lightbox').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLightbox([{ src: btn.dataset.src, title: btn.dataset.title, desc: 'Official UI Craft Asset.' }], 0);
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Meadow Arcade — 3 Playable Mini-Games
     ------------------------------------------------------------------------ */
  function initArcade() {
    const arcadeTabs = $$('.arcade-tab');
    const arcadePanes = $$('.arcade-pane');
    let activeGame = 'hopper';

    let pauseHopper = () => {};
    let stopCatcher = () => {};

    arcadeTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.game;
        activeGame = target;
        arcadeTabs.forEach((t) => {
          const active = t.dataset.game === target;
          t.classList.toggle('is-active', active);
          t.classList.toggle('btn-gold', active);
          t.classList.toggle('btn-parchment', !active);
          t.setAttribute('aria-selected', String(active));
        });
        arcadePanes.forEach((p) => {
          const match = p.id === `game-${target}`;
          p.hidden = !match;
          p.classList.toggle('is-active', match);
        });
        if (target !== 'hopper') pauseHopper();
        if (target !== 'catcher') stopCatcher(true);
      });
    });

    /* --- Mini-Game 1: Meadow Hopper (HTML5 Canvas) --- */
    (() => {
      const canvas = $('#hopperCanvas');
      const overlay = $('#hopperOverlay');
      const overlayMsg = $('#hopperOverlayMsg');
      const overlayBtn = $('#hopperOverlayBtn');
      const startBtn = $('#hopperStartBtn');
      const scoreEl = $('#hopperScore');
      const bestEl = $('#hopperBest');
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      const BEST_KEY = 'sprouts_hopper_best_v1';
      let best = Number(localStorage.getItem(BEST_KEY) || 0) || 0;
      bestEl.textContent = String(best);

      const lilyImg = new Image();
      lilyImg.src = 'assets/characters/lily-walk.png';
      const sproutImg = new Image();
      sproutImg.src = 'assets/icons/sprout.png';

      const groundY = 176;
      let running = false;
      let rafId = null;
      let score = 0;
      let speed = 4.2;
      let frame = 0;

      const player = { x: 74, y: groundY - 52, w: 46, h: 52, vy: 0, jumps: 0 };
      let obstacles = [];
      let pickups = [];

      function resetGame() {
        score = 0;
        speed = 4.2;
        frame = 0;
        player.y = groundY - player.h;
        player.vy = 0;
        player.jumps = 0;
        obstacles = [];
        pickups = [];
        scoreEl.textContent = '0';
      }

      function jump() {
        if (!running) return;
        if (player.jumps < 2) {
          player.vy = -10.4;
          player.jumps += 1;
        }
      }

      function endRun() {
        running = false;
        cancelAnimationFrame(rafId);
        const earned = Math.floor(score / 15);
        if (earned > 0) addSpores(earned);
        if (score > best) {
          best = score;
          localStorage.setItem(BEST_KEY, String(best));
          bestEl.textContent = String(best);
        }
        overlayMsg.textContent = `Run Complete! Score: ${score}${earned > 0 ? ` (+${earned} Spores)` : ''}`;
        overlayBtn.textContent = 'Play Again';
        overlay.hidden = false;
      }

      pauseHopper = () => {
        if (running) {
          running = false;
          cancelAnimationFrame(rafId);
          overlayMsg.textContent = 'Paused — Resume Meadow Hopper!';
          overlayBtn.textContent = 'Play Again';
          overlay.hidden = false;
        }
      };

      function startRun() {
        resetGame();
        running = true;
        overlay.hidden = true;
        loop();
      }

      function loop() {
        if (!running) return;
        frame += 1;
        speed = Math.min(8.2, 4.2 + score * 0.006);

        // Physics
        player.vy += 0.54;
        player.y += player.vy;
        if (player.y >= groundY - player.h) {
          player.y = groundY - player.h;
          player.vy = 0;
          player.jumps = 0;
        }

        if (frame % 75 === 0) {
          obstacles.push({ x: canvas.width + 20, w: 28, h: 28 });
        }
        if (frame % 54 === 24) {
          pickups.push({ x: canvas.width + 20, y: groundY - (48 + (frame % 58)), size: 28 });
        }

        // Update & collide
        obstacles.forEach((ob) => { ob.x -= speed; });
        obstacles = obstacles.filter((ob) => ob.x + ob.w > -20);

        pickups.forEach((pk) => { pk.x -= speed; });
        pickups = pickups.filter((pk) => {
          const hit =
            player.x + 8 < pk.x + pk.size &&
            player.x + player.w - 8 > pk.x &&
            player.y + 6 < pk.y + pk.size &&
            player.y + player.h > pk.y;
          if (hit) {
            score += 15;
            return false;
          }
          return pk.x + pk.size > -20;
        });

        for (const ob of obstacles) {
          const hit =
            player.x + 12 < ob.x + ob.w - 4 &&
            player.x + player.w - 12 > ob.x + 4 &&
            player.y + player.h - 6 > groundY - ob.h + 4;
          if (hit) {
            draw();
            endRun();
            return;
          }
        }

        if (frame % 6 === 0) {
          score += 1;
          scoreEl.textContent = String(score);
        }

        draw();
        rafId = requestAnimationFrame(loop);
      }

      function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Soft clouds
        ctx.fillStyle = 'rgba(255,255,255,0.72)';
        const cloudOffset = (frame * 0.7) % (canvas.width + 120);
        ctx.fillRect(canvas.width - cloudOffset, 30, 66, 18);
        ctx.fillRect(canvas.width - ((cloudOffset + 320) % (canvas.width + 120)), 54, 50, 14);

        // Grass ground
        ctx.fillStyle = '#78A158';
        ctx.fillRect(0, groundY, canvas.width, canvas.height - groundY);
        ctx.fillStyle = '#566560';
        ctx.fillRect(0, groundY, canvas.width, 4);

        // Pickups (sprouts)
        pickups.forEach((pk) => {
          if (sproutImg.complete) ctx.drawImage(sproutImg, pk.x, pk.y, pk.size, pk.size);
          else {
            ctx.fillStyle = '#A4C263';
            ctx.fillRect(pk.x, pk.y, pk.size, pk.size);
          }
        });

        // Obstacles (pixel boulders)
        obstacles.forEach((ob) => {
          ctx.fillStyle = '#645552';
          ctx.fillRect(ob.x, groundY - ob.h, ob.w, ob.h);
          ctx.fillStyle = '#8C7369';
          ctx.fillRect(ob.x + 4, groundY - ob.h + 4, ob.w - 8, ob.h - 10);
        });

        // Player (Lily)
        if (lilyImg.complete) {
          ctx.drawImage(lilyImg, player.x, player.y, player.w, player.h);
        } else {
          ctx.fillStyle = '#D99A9A';
          ctx.fillRect(player.x, player.y, player.w, player.h);
        }
      }

      draw();
      startBtn?.addEventListener('click', startRun);
      overlayBtn?.addEventListener('click', startRun);
      canvas.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (running) jump();
      });

      document.addEventListener('keydown', (e) => {
        if (activeGame !== 'hopper' || !running) return;
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        if (e.code === 'Space' || e.code === 'ArrowUp') {
          e.preventDefault();
          jump();
        }
      });
    })();

    /* --- Mini-Game 2: Spore Catcher (20s Reflex Arena) --- */
    (() => {
      const arena = $('#catcherArena');
      const idle = $('#catcherIdle');
      const idleMsg = $('#catcherIdleMsg');
      const playBtn = $('#catcherPlayBtn');
      const startBtn = $('#catcherStartBtn');
      const scoreEl = $('#catcherScore');
      const timeEl = $('#catcherTime');
      const bestEl = $('#catcherBest');
      if (!arena) return;

      const BEST_KEY = 'sprouts_catcher_best_v1';
      let best = Number(localStorage.getItem(BEST_KEY) || 0) || 0;
      bestEl.textContent = String(best);

      let score = 0;
      let timeLeft = 20;
      let active = false;
      let tickTimer = null;
      let spawnTimer = null;

      function clearTargets() {
        $$('.catcher-target', arena).forEach((el) => el.remove());
      }

      stopCatcher = (silent = false) => {
        if (!active) return;
        active = false;
        clearInterval(tickTimer);
        clearInterval(spawnTimer);
        clearTargets();
        if (!silent) {
          const earned = Math.max(0, Math.floor(score / 10));
          if (earned > 0) addSpores(earned);
          if (score > best) {
            best = score;
            localStorage.setItem(BEST_KEY, String(best));
            bestEl.textContent = String(best);
          }
          idleMsg.textContent = `Time's Up! Final Score: ${score}${earned > 0 ? ` (+${earned} Spores)` : ''}`;
          playBtn.textContent = 'Play Again';
        }
        idle.hidden = false;
      };

      function spawnTarget() {
        if (!active) return;
        const rect = arena.getBoundingClientRect();
        const maxX = Math.max(40, rect.width - 64);
        const maxY = Math.max(40, rect.height - 64);

        const roll = Math.random();
        const isRock = roll < 0.22;
        const isSun = !isRock && roll < 0.42;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `catcher-target${isRock ? ' is-rock' : ''}`;
        btn.style.left = `${8 + Math.random() * maxX}px`;
        btn.style.top = `${8 + Math.random() * maxY}px`;
        btn.setAttribute('aria-label', isRock ? 'Avoid stone' : isSun ? 'Sun Seed (+25)' : 'Star Spore (+10)');

        if (isRock) {
          btn.innerHTML = '<img src="assets/icons/log.png" alt="" class="catcher-img" />';
        } else if (isSun) {
          btn.innerHTML = '<img src="assets/icons/sun-seed.png" alt="" class="catcher-img" />';
        } else {
          btn.innerHTML = '<img src="assets/icons/spores.png" alt="" class="catcher-img" />';
        }

        btn.addEventListener('pointerdown', (e) => {
          e.stopPropagation();
          if (!active) return;
          if (isRock) {
            score = Math.max(0, score - 15);
            showToast('Ouch! Watch out for logs (-15)');
          } else {
            score += isSun ? 25 : 10;
          }
          scoreEl.textContent = String(score);
          btn.remove();
        });

        arena.appendChild(btn);
        setTimeout(() => {
          if (btn.parentNode) btn.remove();
        }, 1450);
      }

      function startRound() {
        clearInterval(tickTimer);
        clearInterval(spawnTimer);
        clearTargets();
        score = 0;
        timeLeft = 20;
        active = true;
        scoreEl.textContent = '0';
        timeEl.textContent = '20s';
        idle.hidden = true;

        spawnTarget();
        spawnTimer = setInterval(spawnTarget, 620);
        tickTimer = setInterval(() => {
          timeLeft -= 1;
          timeEl.textContent = `${timeLeft}s`;
          if (timeLeft <= 0) stopCatcher(false);
        }, 1000);
      }

      startBtn?.addEventListener('click', startRound);
      playBtn?.addEventListener('click', startRound);
    })();

    /* --- Mini-Game 3: Companion Memory Match (4x3 Card Flip) --- */
    (() => {
      const grid = $('#memoryGrid');
      const scoreEl = $('#memoryScore');
      const movesEl = $('#memoryMoves');
      const pairsEl = $('#memoryPairs');
      const bestEl = $('#memoryBest');
      const restartBtn = $('#memoryRestartBtn');
      const completeBanner = $('#memoryCompleteBanner');
      const completeMsg = $('#memoryCompleteMsg');
      const playAgainBtn = $('#memoryPlayAgainBtn');
      if (!grid) return;

      const BEST_KEY = 'sprouts_memory_best_v1';
      let bestMoves = Number(localStorage.getItem(BEST_KEY) || 0) || 0;
      if (bestMoves) bestEl.textContent = `${bestMoves}m`;

      const deckItems = [
        { key: 'lily', label: 'Lily', src: 'assets/characters/lily-front.png' },
        { key: 'bob', label: 'Bob', src: 'assets/characters/bob-front.png' },
        { key: 'bat', label: 'Bat', src: 'assets/characters/bat-front.png' },
        { key: 'honey', label: 'Honey', src: 'assets/characters/honey-front.png' },
        { key: 'twinkle', label: 'Twinkle', src: 'assets/characters/twinkle-front.png' },
        { key: 'rainbow', label: 'Rainbow', src: 'assets/icons/rainbow-sprout.png' }
      ];

      let flipped = [];
      let matched = 0;
      let moves = 0;
      let score = 0;
      let locked = false;
      let mismatchTimer = null;

      function shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
      }

      function setupBoard() {
        clearTimeout(mismatchTimer);
        mismatchTimer = null;
        flipped = [];
        matched = 0;
        moves = 0;
        score = 0;
        locked = false;
        if (scoreEl) scoreEl.textContent = '0';
        movesEl.textContent = '0';
        pairsEl.textContent = '0/6';
        if (completeBanner) completeBanner.hidden = true;

        const cards = shuffle([...deckItems, ...deckItems]);
        grid.innerHTML = cards
          .map(
            (card, i) => `
            <button type="button" class="memory-card" data-key="${card.key}" data-label="${card.label}" data-idx="${i}" aria-pressed="false" aria-label="Hidden card ${i + 1}">
              <span class="memory-card-inner">
                <span class="memory-face memory-front">?</span>
                <span class="memory-face memory-back">
                  <img src="${card.src}" alt="${card.label}" class="memory-card-img" />
                  <span class="memory-card-name">${card.label}</span>
                </span>
              </span>
            </button>
          `
          )
          .join('');

        $$('.memory-card', grid).forEach((btn) => {
          btn.addEventListener('click', () => handleFlip(btn));
        });
      }

      function handleFlip(btn) {
        if (locked || btn.classList.contains('is-flipped') || btn.classList.contains('is-matched')) return;
        btn.classList.add('is-flipped');
        btn.setAttribute('aria-pressed', 'true');
        btn.setAttribute('aria-label', `${btn.dataset.label} revealed`);
        flipped.push(btn);

        if (flipped.length === 2) {
          moves += 1;
          movesEl.textContent = String(moves);
          const [a, b] = flipped;
          if (a.dataset.key === b.dataset.key) {
            a.classList.add('is-matched');
            b.classList.add('is-matched');
            a.setAttribute('aria-label', `${a.dataset.label} matched`);
            b.setAttribute('aria-label', `${b.dataset.label} matched`);
            flipped = [];
            matched += 1;
            score += 100;
            if (scoreEl) scoreEl.textContent = String(score);
            pairsEl.textContent = `${matched}/6`;

            if (matched === 6) {
              const efficiencyBonus = Math.max(0, (14 - moves) * 20);
              score += efficiencyBonus;
              if (scoreEl) scoreEl.textContent = String(score);
              addSpores(20);
              if (!bestMoves || moves < bestMoves) {
                bestMoves = moves;
                localStorage.setItem(BEST_KEY, String(bestMoves));
                bestEl.textContent = `${bestMoves}m`;
              }
              if (completeMsg) {
                completeMsg.textContent = `All 6 pairs matched! Score: ${score} in ${moves} moves (+20 Spores)`;
              }
              if (completeBanner) completeBanner.hidden = false;
              showToast(`All 6 pairs matched in ${moves} moves! +20 Spores!`);
            }
          } else {
            locked = true;
            score = Math.max(0, score - 10);
            if (scoreEl) scoreEl.textContent = String(score);
            mismatchTimer = setTimeout(() => {
              a.classList.remove('is-flipped');
              b.classList.remove('is-flipped');
              a.setAttribute('aria-pressed', 'false');
              b.setAttribute('aria-pressed', 'false');
              a.setAttribute('aria-label', `Hidden card ${Number(a.dataset.idx) + 1}`);
              b.setAttribute('aria-label', `Hidden card ${Number(b.dataset.idx) + 1}`);
              flipped = [];
              locked = false;
            }, 650);
          }
        }
      }

      restartBtn?.addEventListener('click', setupBoard);
      playAgainBtn?.addEventListener('click', setupBoard);
      setupBoard();
    })();
  }

  /* ------------------------------------------------------------------------
     7. Environments Explorer
     ------------------------------------------------------------------------ */
  function initEnvironments(openLightbox) {
    const tabsEl = $('#envTabs');
    const thumbStrip = $('#envThumbStrip');
    const mainImg = $('#envMainImg');
    const timeBadge = $('#envTimeBadge');
    const titleEl = $('#envTitle');
    const descEl = $('#envDesc');
    const highlightsEl = $('#envHighlights');
    const expandBtn = $('#envExpandBtn');

    let activeIdx = 0;

    function renderEnv(idx) {
      activeIdx = idx;
      const env = DATA.environments[idx];
      mainImg.src = env.src;
      mainImg.alt = `${env.name} — ${env.time}`;
      timeBadge.textContent = env.time;
      titleEl.textContent = env.name;
      descEl.textContent = env.desc;
      highlightsEl.innerHTML = env.highlights.map((h) => `<span class="env-highlight-pill">${h}</span>`).join('');

      $$('.env-tab-btn', tabsEl).forEach((b, i) => {
        b.classList.toggle('is-active', i === idx);
        b.setAttribute('aria-selected', String(i === idx));
      });
      $$('.env-thumb-card', thumbStrip).forEach((c, i) => c.classList.toggle('is-active', i === idx));
    }

    if (tabsEl && thumbStrip) {
      tabsEl.innerHTML = DATA.environments
        .map(
          (env, i) => `
          <button type="button" class="env-tab-btn ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0}" data-env-idx="${i}">
            ${env.name}
          </button>
        `
        )
        .join('');

      thumbStrip.innerHTML = DATA.environments
        .map(
          (env, i) => `
          <button type="button" class="env-thumb-card ${i === 0 ? 'is-active' : ''}" data-env-idx="${i}">
            <img src="${env.src}" alt="${env.name}" loading="lazy" />
            <span class="env-thumb-name">${env.name}</span>
          </button>
        `
        )
        .join('');

      $$('[data-env-idx]', tabsEl).forEach((b) => b.addEventListener('click', () => renderEnv(Number(b.dataset.envIdx))));
      $$('[data-env-idx]', thumbStrip).forEach((b) => b.addEventListener('click', () => renderEnv(Number(b.dataset.envIdx))));

      expandBtn?.addEventListener('click', () => {
        openLightbox(
          DATA.environments.map((e) => ({ src: e.src, title: `${e.name} (${e.time})`, desc: e.desc })),
          activeIdx
        );
      });

      renderEnv(0);
    }
  }

  /* ------------------------------------------------------------------------
     8. Gameplay Gallery & Lightbox
     ------------------------------------------------------------------------ */
  function createLightbox() {
    const modal = $('#lightbox');
    const backdrop = $('#lightboxBackdrop');
    const closeBtn = $('#lightboxClose');
    const prevBtn = $('#lightboxPrev');
    const nextBtn = $('#lightboxNext');
    const imgEl = $('#lightboxImg');
    const titleEl = $('#lightboxTitle');
    const descEl = $('#lightboxDesc');
    const counterEl = $('#lightboxCounter');

    let items = [];
    let current = 0;

    function render() {
      const item = items[current];
      if (!item) return;
      imgEl.src = item.src;
      imgEl.alt = item.title;
      titleEl.textContent = item.title;
      descEl.textContent = item.desc || '';
      counterEl.textContent = `${current + 1} / ${items.length}`;
      const multi = items.length > 1;
      prevBtn.hidden = !multi;
      nextBtn.hidden = !multi;
    }

    function open(list, startIndex = 0) {
      items = list;
      current = startIndex;
      render();
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function close() {
      modal.hidden = true;
      document.body.style.overflow = '';
    }

    function step(delta) {
      if (items.length <= 1) return;
      current = (current + delta + items.length) % items.length;
      render();
    }

    closeBtn?.addEventListener('click', close);
    backdrop?.addEventListener('click', close);
    prevBtn?.addEventListener('click', () => step(-1));
    nextBtn?.addEventListener('click', () => step(1));

    document.addEventListener('keydown', (e) => {
      if (modal.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
    });

    return open;
  }

  function initGameplayGallery(openLightbox) {
    const grid = $('#gameplayGrid');
    if (!grid) return;

    grid.innerHTML = DATA.gameplayShots
      .map(
        (shot, i) => `
        <article class="wood-panel gameplay-card">
          <button type="button" class="gameplay-shot-btn" data-shot-idx="${i}" aria-label="Preview ${shot.title}">
            <img src="${shot.src}" alt="${shot.title}" class="gameplay-shot-img" loading="lazy" />
            <span class="gameplay-zoom-badge">Zoom</span>
          </button>
          <div>
            <h3 class="gameplay-card-title">${shot.title}</h3>
            <p class="gameplay-card-desc">${shot.desc}</p>
          </div>
        </article>
      `
      )
      .join('');

    $$('[data-shot-idx]', grid).forEach((btn) => {
      btn.addEventListener('click', () => openLightbox(DATA.gameplayShots, Number(btn.dataset.shotIdx)));
    });
  }

  /* ------------------------------------------------------------------------
     9. Pre-booking System (Validation + localStorage + ID Retrieval)
     ------------------------------------------------------------------------ */
  function initPrebooking() {
    const tabRegister = $('#tabRegister');
    const tabRetrieve = $('#tabRetrieve');
    const panelRegister = $('#panelRegister');
    const panelRetrieve = $('#panelRetrieve');

    const form = $('#prebookForm');
    const fullNameInput = $('#fullName');
    const emailInput = $('#emailAddress');
    const fullNameError = $('#fullNameError');
    const emailError = $('#emailError');
    const platformError = $('#platformError');

    const confirmation = $('#bookingConfirmation');
    const confirmBookingId = $('#confirmBookingId');
    const confirmName = $('#confirmName');
    const confirmEmail = $('#confirmEmail');
    const confirmPlatform = $('#confirmPlatform');
    const btnCopyId = $('#btnCopyBookingId');
    const btnVerifySaved = $('#btnVerifySavedBooking');
    const btnNewBooking = $('#btnNewBooking');

    const retrieveForm = $('#retrieveForm');
    const lookupInput = $('#lookupBookingId');
    const lookupError = $('#lookupError');
    const retrievedResult = $('#retrievedResult');
    const retId = $('#retId');
    const retName = $('#retName');
    const retEmail = $('#retEmail');
    const retPlatform = $('#retPlatform');
    const retDate = $('#retDate');
    const recentWrap = $('#recentBookingsWrap');
    const recentPills = $('#recentBookingPills');

    let lastCreatedId = '';

    function readBookings() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }

    function writeBookings(list) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    }

    function generateUniqueId(existing) {
      const taken = new Set(existing.map((b) => b.bookingId));
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      let id = '';
      do {
        let suffix = '';
        for (let i = 0; i < 4; i += 1) {
          suffix += chars[Math.floor(Math.random() * chars.length)];
        }
        id = `SAL-2027-${suffix}`;
      } while (taken.has(id));
      return id;
    }

    function switchMode(mode) {
      const isReg = mode === 'register';
      tabRegister.classList.toggle('is-active', isReg);
      tabRegister.setAttribute('aria-selected', String(isReg));
      tabRetrieve.classList.toggle('is-active', !isReg);
      tabRetrieve.setAttribute('aria-selected', String(!isReg));
      panelRegister.hidden = !isReg;
      panelRetrieve.hidden = isReg;
      if (!isReg) renderRecentBookings();
    }

    function renderRecentBookings() {
      const bookings = readBookings();
      if (!bookings.length) {
        recentWrap.hidden = true;
        recentPills.innerHTML = '';
        return;
      }
      recentWrap.hidden = false;
      recentPills.innerHTML = bookings
        .slice(-5)
        .reverse()
        .map((b) => `<button type="button" class="recent-id-pill" data-fill-id="${b.bookingId}">${b.bookingId}</button>`)
        .join('');

      $$('[data-fill-id]', recentPills).forEach((btn) => {
        btn.addEventListener('click', () => {
          lookupInput.value = btn.dataset.fillId;
          performLookup(btn.dataset.fillId);
        });
      });
    }

    function clearErrors() {
      fullNameError.textContent = '';
      emailError.textContent = '';
      platformError.textContent = '';
      fullNameInput.classList.remove('is-invalid');
      emailInput.classList.remove('is-invalid');
    }

    function validateForm() {
      clearErrors();
      let valid = true;

      const name = fullNameInput.value.trim();
      const email = emailInput.value.trim();
      const platformRadio = $('input[name="platform"]:checked', form);

      if (!name) {
        fullNameError.textContent = 'Please enter your full name.';
        fullNameInput.classList.add('is-invalid');
        valid = false;
      } else if (name.length < 2) {
        fullNameError.textContent = 'Full name must be at least 2 characters.';
        fullNameInput.classList.add('is-invalid');
        valid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!email) {
        emailError.textContent = 'Please enter your email address.';
        emailInput.classList.add('is-invalid');
        valid = false;
      } else if (!emailRegex.test(email)) {
        emailError.textContent = 'Please enter a valid email address.';
        emailInput.classList.add('is-invalid');
        valid = false;
      }

      if (!platformRadio) {
        platformError.textContent = 'Please select Steam or Epic Games Store.';
        valid = false;
      }

      return valid ? { name, email, platform: platformRadio.value } : null;
    }

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = validateForm();
      if (!data) return;

      const bookings = readBookings();
      const bookingId = generateUniqueId(bookings);
      const record = {
        bookingId,
        fullName: data.name,
        email: data.email,
        platform: data.platform,
        createdAt: new Date().toISOString()
      };

      bookings.push(record);
      writeBookings(bookings);
      lastCreatedId = bookingId;

      confirmBookingId.textContent = bookingId;
      confirmName.textContent = record.fullName;
      confirmEmail.textContent = record.email;
      confirmPlatform.textContent = record.platform;

      form.hidden = true;
      confirmation.hidden = false;
      showToast(`Pre-booking confirmed! ID: ${bookingId}`);
    });

    btnCopyId?.addEventListener('click', async () => {
      const text = confirmBookingId.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied ${text} to clipboard!`);
      } catch {
        showToast(`Your Booking ID is ${text}`);
      }
    });

    btnVerifySaved?.addEventListener('click', () => {
      switchMode('retrieve');
      lookupInput.value = lastCreatedId;
      performLookup(lastCreatedId);
    });

    btnNewBooking?.addEventListener('click', () => {
      form.reset();
      clearErrors();
      confirmation.hidden = true;
      form.hidden = false;
      fullNameInput.focus();
    });

    function performLookup(rawId) {
      lookupError.textContent = '';
      retrievedResult.hidden = true;
      const query = (rawId || '').trim().toUpperCase();

      if (!query) {
        lookupError.textContent = 'Please enter a Booking ID.';
        return;
      }

      const bookings = readBookings();
      const match = bookings.find((b) => b.bookingId.toUpperCase() === query);

      if (!match) {
        lookupError.textContent = `No booking found for "${query}" in this browser.`;
        return;
      }

      retId.textContent = match.bookingId;
      retName.textContent = match.fullName;
      retEmail.textContent = match.email;
      retPlatform.textContent = match.platform;
      retDate.textContent = new Date(match.createdAt).toLocaleString();
      retrievedResult.hidden = false;
    }

    retrieveForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      performLookup(lookupInput.value);
    });

    tabRegister?.addEventListener('click', () => switchMode('register'));
    tabRetrieve?.addEventListener('click', () => switchMode('retrieve'));
    renderRecentBookings();
  }

  /* ------------------------------------------------------------------------
     10. Release Countdown & Store Buttons
     ------------------------------------------------------------------------ */
  function initReleaseSection() {
    const daysEl = $('#cdDays');
    const hoursEl = $('#cdHours');
    const minsEl = $('#cdMins');
    const secsEl = $('#cdSecs');
    const targetMs = new Date(RELEASE_ISO).getTime();

    function tick() {
      const diff = Math.max(0, targetMs - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);

      if (daysEl) daysEl.textContent = String(d).padStart(2, '0');
      if (hoursEl) hoursEl.textContent = String(h).padStart(2, '0');
      if (minsEl) minsEl.textContent = String(m).padStart(2, '0');
      if (secsEl) secsEl.textContent = String(s).padStart(2, '0');
    }

    tick();
    setInterval(tick, 1000);

    $$('.store-preview-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        showToast(`${btn.dataset.store} opens 24 Feb 2027 (Free)! Pre-book above.`);
        document.getElementById('prebook')?.scrollIntoView({ behavior: 'smooth' });
      });
    });

    $$('.social-placeholder').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        showToast(`${link.dataset.social} channel opens ahead of launch!`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    syncSporeDisplays();
    const openLightbox = createLightbox();
    initNavigation();
    initEasterEggs();
    initHero();
    initAboutSection(openLightbox);
    initCharacterShowcase();
    initCraftShowcase(openLightbox);
    initArcade();
    initEnvironments(openLightbox);
    initGameplayGallery(openLightbox);
    initPrebooking();
    initReleaseSection();
  });
})();

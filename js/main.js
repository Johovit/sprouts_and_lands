/* ==========================================================================
   SPROUTS AND LANDS — Interactive Website Logic (Frontend Only)
   ========================================================================== */

(() => {
  'use strict';

  const DATA = window.SPROUTS_DATA;
  const STORAGE_KEY = 'sprouts_and_lands_bookings_v1';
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
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     1. Navigation & Mobile Menu
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const toggle = $('#navToggle');
    const menu = $('#navMenu');
    const links = $$('.nav-link');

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

    const sections = ['about', 'characters', 'features', 'environments', 'gallery', 'prebook', 'release']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            links.forEach((a) => {
              a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
            });
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     2. Hero Scene Switcher & Ambient Fireflies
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
        const idx = Number(btn.dataset.scene || 0);
        setScene(idx);
        clearInterval(autoTimer);
      });
    });

    autoTimer = setInterval(() => {
      setScene((activeIdx + 1) % imgs.length);
    }, 6500);

    if (fireflyLayer) {
      for (let i = 0; i < 16; i += 1) {
        const dot = document.createElement('span');
        dot.className = 'firefly';
        dot.style.left = `${(i * 6.3 + 4) % 96}%`;
        dot.style.top = `${22 + ((i * 17) % 68)}%`;
        dot.style.animationDuration = `${4.2 + (i % 5) * 0.9}s`;
        dot.style.animationDelay = `${(i % 6) * 0.7}s`;
        fireflyLayer.appendChild(dot);
      }
    }
  }

  /* ------------------------------------------------------------------------
     3. Promo Art Strip + Interactive Mini-Garden
     ------------------------------------------------------------------------ */
  function initAboutSection(openLightbox) {
    const promoGrid = $('#promoGrid');
    if (promoGrid) {
      promoGrid.innerHTML = DATA.promoFrames
        .map(
          (frame, idx) => `
          <article class="promo-thumb-card">
            <button type="button" class="promo-thumb-img-btn" data-promo-idx="${idx}" aria-label="View ${frame.title} in lightbox">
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
        btn.addEventListener('click', () => {
          openLightbox(DATA.promoFrames, Number(btn.dataset.promoIdx));
        });
      });

      $$('[data-hero-idx]', promoGrid).forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.heroIdx);
          if (setHeroSceneExternal) setHeroSceneExternal(idx);
          showToast(`Hero scene updated to "${DATA.promoFrames[idx].title}"!`);
          document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
        });
      });
    }

    // Interactive Mini-Garden Widget
    const btnPlant = $('#btnPlant');
    const btnWater = $('#btnWater');
    const btnHarvest = $('#btnHarvest');
    const waterDropsEl = $('#waterDrops');
    const sporeCountEl = $('#sporeCount');
    const gardenVisual = $('#gardenVisual');
    const gardenStageImg = $('#gardenStageImg');
    const gardenProgressFill = $('#gardenProgressFill');
    const gardenStageLabel = $('#gardenStageLabel');
    const gardenStatus = $('#gardenStatus');

    let stage = 0; // 0: empty, 1: planted, 2: watered once, 3: bloomed!
    let spores = 0;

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
        gardenStatus.innerHTML = 'Tap <strong>Plant Seed</strong> to begin your cozy sprout!';
        waterDropsEl.textContent = '0';
        btnPlant.disabled = false;
        btnWater.disabled = true;
        btnHarvest.disabled = true;
      } else if (stage === 1) {
        gardenStageImg.src = 'assets/icons/sun-seed.png';
        gardenStageImg.alt = 'Planted Sun Sprout seed';
        gardenProgressFill.style.width = '34%';
        gardenStageLabel.textContent = 'Stage 1/3: Seed Planted';
        gardenStatus.innerHTML = 'Great! Now tap <strong>Water</strong> to help it sprout.';
        waterDropsEl.textContent = '0';
        btnPlant.disabled = true;
        btnWater.disabled = false;
        btnHarvest.disabled = true;
      } else if (stage === 2) {
        gardenStageImg.src = 'assets/icons/sprout.png';
        gardenStageImg.alt = 'Growing green sprout';
        gardenProgressFill.style.width = '68%';
        gardenStageLabel.textContent = 'Stage 2/3: Tiny Seedling';
        gardenStatus.innerHTML = 'It sprouted! Water <strong>one more time</strong> to blossom.';
        waterDropsEl.textContent = '1';
        btnPlant.disabled = true;
        btnWater.disabled = false;
        btnHarvest.disabled = true;
      } else {
        gardenStageImg.src = 'assets/icons/rainbow-sprout.png';
        gardenStageImg.alt = 'Full glowing Rainbow Sprout';
        gardenProgressFill.style.width = '100%';
        gardenStageLabel.textContent = 'Stage 3/3: Radiant Blossom!';
        gardenStatus.innerHTML = 'Hooray! Harvest your radiant sprout for <strong>+10 Spores</strong>!';
        waterDropsEl.textContent = '2';
        btnPlant.disabled = true;
        btnWater.disabled = true;
        btnHarvest.disabled = false;
      }
      sporeCountEl.textContent = String(spores);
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
        spores += 10;
        stage = 0;
        popVisual();
        renderGarden();
        showToast('+10 Cozy Spores collected!');
      }
    });

    renderGarden();
  }

  /* ------------------------------------------------------------------------
     4. Interactive Character Showcase (Mandatory Interaction + Animations)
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
      const vectors = [
        [-42, -52],
        [40, -56],
        [-24, -70],
        [28, -68]
      ];
      vectors.forEach(([bx, by], i) => {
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
          <button
            type="button"
            class="char-select-card ${ch.id === selectedId ? 'is-active' : ''}"
            data-char-id="${ch.id}"
            role="tab"
            aria-selected="${ch.id === selectedId}"
          >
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

      const poseLabels = [
        { key: 'front', label: 'Front View' },
        { key: 'side', label: 'Side View' },
        { key: 'walk', label: 'Walking View' }
      ];
      poseStripGrid.innerHTML = poseLabels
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
        btn.addEventListener('click', () => {
          setPose(btn.dataset.poseThumb);
        });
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
      speechEl.textContent = `${ch.name} is patrolling the meadow! Click to cheer!`;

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
        speechEl.textContent = 'All 5 companions are marching through the lands together!';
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

    poseBtns.forEach((btn) => {
      btn.addEventListener('click', () => setPose(btn.dataset.pose));
    });

    walkBtn?.addEventListener('click', () => {
      if (isWalking) stopWalking();
      else startWalking();
    });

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
     5. Craft Showcase & Toolbelt Icons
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
        openLightbox(
          [{ src: btn.dataset.src, title: btn.dataset.title, desc: 'Official Sprouts and Lands visual craft asset.' }],
          0
        );
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Environments Explorer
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
     7. Gameplay Gallery & Lightbox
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
      btn.addEventListener('click', () => {
        openLightbox(DATA.gameplayShots, Number(btn.dataset.shotIdx));
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Pre-booking System (Validation + localStorage + ID Lookup)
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
        emailError.textContent = 'Please enter a valid email address (e.g., name@example.com).';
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
        lookupError.textContent = 'Please enter a Booking ID to search.';
        return;
      }

      const bookings = readBookings();
      const match = bookings.find((b) => b.bookingId.toUpperCase() === query);

      if (!match) {
        lookupError.textContent = `No booking found for "${query}" in this browser's local storage.`;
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
     9. Release Countdown & Store Preview Buttons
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
        const store = btn.dataset.store;
        showToast(`${store} storefront opens on 24 Feb 2027 (Free)! Pre-book above to reserve.`);
        document.getElementById('prebook')?.scrollIntoView({ behavior: 'smooth' });
      });
    });

    $$('.social-placeholder').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        showToast(`${link.dataset.social} community channel coming ahead of launch!`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap All Modules
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    const openLightbox = createLightbox();
    initNavigation();
    initHero();
    initAboutSection(openLightbox);
    initCharacterShowcase();
    initCraftShowcase(openLightbox);
    initEnvironments(openLightbox);
    initGameplayGallery(openLightbox);
    initPrebooking();
    initReleaseSection();
  });
})();

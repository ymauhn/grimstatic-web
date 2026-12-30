(() => {
  'use strict';

  const data = window.AnimalGuide;
  const release = window.AnimalRelease;
  const root = document.documentElement;
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const all = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const use = name => '<svg aria-hidden="true"><use href="#' + name + '"/></svg>';
  const icon = (dir, key, alt = '') => '<img width="96" height="96" loading="lazy" alt="' + alt + '" src="media/' + dir + '/' + key + '.webp">';
  const pressed = (node, active) => node.setAttribute('aria-pressed', active ? 'true' : 'false');
  const setLabel = (node, label) => {
    node.setAttribute('aria-label', label);
    node.title = label;
  };
  const text = (selector, value) => { $(selector).textContent = value; };
  const css = (node, name, value) => node.style.setProperty('--' + name, value);
  const padded = number => String(number).padStart(2, '0');
  const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  const isPT = () => root.lang === 'pt-BR';
  const t = (en, pt) => isPT() ? pt : en;
  const formatNumber = n => n.toLocaleString(root.lang);
  const names = {
    Earth: 'Terra', Water: 'Água', Fire: 'Fogo', Air: 'Ar', Ice: 'Gelo',
    Electric: 'Elétrico', Metal: 'Metal', Magic: 'Magia',
    Baby: 'Bebê', Young: 'Jovem', Adult: 'Adulto',
    Common: 'Comum', Rare: 'Raro', Epic: 'Épico', Legendary: 'Lendário',
    Mythic: 'Mítico', Divine: 'Divino', Absurd: 'Absurdo'
  };
  const translate = key => isPT() ? (names[key] || key) : key;
  const elements = new Map(data.elements.map(item => [item.name, item]));
  const portraits = new Map(data.animals.map(item => [item.name, item]));
  const byElement = key => data.animals.filter(a => !key || a.element === key);
  const elementBadge = key => icon('icons', key) + translate(key);
  const mini = name => '<img width="140" height="140" src="media/mini/' + name + '.webp" alt="" loading="lazy">';
  const setArtwork = (el, path, alt) => {
    if (el.getAttribute('src') !== path) {
      if (path.startsWith('media/play/')) el.srcset = path.replace('.webp', '-s.webp') + ' 672w,' + path + ' 1152w';
      el.src = path;
    }
    el.alt = alt;
  };

  // Typed links and keyboard navigation work without a framework or tracking.
  const mast = $('.mast');
  const menu = $('#menu');
  const navigation = $('#navigation');
  const menuState = open => {
    menu.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('open', open);
  };
  menu.addEventListener('click', e => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menuState(open);
    if (open && (e.detail === 0 || matchMedia('(hover:hover)').matches)) $('a', navigation).focus({preventScroll:true});
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('#menu')) menuState(false);
  });
  document.addEventListener('focusin', e => {
    if (!mast.contains(e.target)) menuState(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      menuState(false);
      menu.focus({preventScroll: true});
    }
  });
  // Support arrow keys in every group. Standard Tab, Shift+Tab, Space and Enter still work.
  document.addEventListener('keydown', e => {
    const node = e.target.closest('[role="group"] button');
    if (!node || e.altKey || e.metaKey || e.ctrlKey) return;
    const group = node.closest('[role="group"]');
    const buttons = all('button:not(:disabled)', group);
    const current = buttons.indexOf(node);
    let next = current;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') next += e.key === 'ArrowLeft' ? -1 : 1;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      const cols = getComputedStyle(group).gridTemplateColumns;
      const stride = cols === 'none' ? 1 : cols.split(' ').length;
      next += (e.key === 'ArrowDown' ? 1 : -1) * (stride >= buttons.length ? 1 : stride);
    } else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = buttons.length - 1;
    else return;
    e.preventDefault();
    buttons[(next + buttons.length) % buttons.length].focus();
  });

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const mobileAlbum = matchMedia('(max-width: 740px)');
  const still = () => root.classList.contains('still');
  const animate = (node, keyframes, options) => {
    if (!still() && node.animate) return node.animate(keyframes, options);
  };
  function updateMotion() {
    pressed($('#motion'), still());
    setLabel($('#motion'), still() ? t('Resume motion', 'Retomar movimento') : t('Pause motion', 'Pausar movimento'));
    if (still()) {
      stopAction();
      resetPose();
      resetTilt();
      if (document.getAnimations) {
        document.getAnimations().forEach(item => {
          if (item.effect?.getComputedTiming().endTime !== Infinity && !item.effect?.target?.closest('#screen')) item.finish();
        });
      }
    } else updateAction();
    requestFrame();
  }
  function toggleMotion(paused) {
    // Keep the visible spread in place when the scroll chapter collapses.
    const section = all('main > section:not([hidden])').find(s => s.getBoundingClientRect().bottom > mast.offsetHeight + 20);
    const oldTop = section?.getBoundingClientRect().top;
    root.classList.toggle('still', paused);
    if (section?.id === 'story' && oldTop < 0) section.scrollIntoView();
    else if (section && oldTop < innerHeight) window.scrollBy(0, section.getBoundingClientRect().top - oldTop);
    updateMotion();
  }
  $('#motion').addEventListener('click', () => toggleMotion(!still()));
  reduce.addEventListener('change', e => toggleMotion(e.matches));

  // A three-card fan on the cover and a foil card that follows a pointer or a swipe.
  const cover = $('.collection');
  function pointerRatio(e, node) {
    const box = node.getBoundingClientRect();
    return [clamp((e.clientX - box.left) / box.width) - .5, clamp((e.clientY - box.top) / box.height) - .5];
  }
  function pose(x, y) {
    css(cover, 'rx', (-y * 8).toFixed(1) + 'deg');
    css(cover, 'ry', (x * 12).toFixed(1) + 'deg');
    css(cover, 'dx', (-x * 34).toFixed(1) + 'px');
    css(cover, 'dy', (-y * 31).toFixed(1) + 'px');
  }
  function resetPose() { pose(0, 0); }
  cover.addEventListener('pointermove', e => { if (!still()) pose(...pointerRatio(e, cover)); });
  cover.addEventListener('pointerleave', resetPose);
  cover.addEventListener('pointercancel', resetPose);
  const scene = $('#scene');
  function tilt(x, y) {
    css(scene, 'angle-x', (-y * 28).toFixed(1) + 'deg');
    css(scene, 'angle-y', (x * 31).toFixed(1) + 'deg');
    css(scene, 'shine-x', (50 + x * 94).toFixed(1) + '%');
    css(scene, 'shine-y', (50 + y * 94).toFixed(1) + '%');
  }
  function resetTilt() {
    scene.classList.remove('tilting');
    tilt(0, 0);
  }
  scene.addEventListener('pointermove', e => {
    if (still() || $('#card').getAttribute('aria-pressed') === 'true') return;
    scene.classList.add('tilting');
    tilt(...pointerRatio(e, scene));
  });
  scene.addEventListener('pointerleave', resetTilt);
  scene.addEventListener('pointercancel', resetTilt);
  scene.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') resetTilt(); });

  // A phone may already expose orientation. Never prompt for permission or retain sensor data.
  // A touch drag and normal scrolling always work even on devices that block orientation.
  let neutral = null;
  let orientationFrame = 0;
  let visibleCard = false;
  let fingerStart;
  let swiped = false;
  function orient(e) {
    if (!visibleCard || !foil || flipped || still() || document.hidden || scene.classList.contains('tilting')) return;
    const {beta, gamma} = e;
    if (!Number.isFinite(beta) || !Number.isFinite(gamma) || orientationFrame) return;
    if (!neutral) neutral = {beta, gamma};
    orientationFrame = requestAnimationFrame(() => {
      orientationFrame = 0;
      if (!neutral || !visibleCard || !foil || flipped || still()) return;
      const x = clamp((gamma - neutral.gamma) / 54, -.45, .45);
      const y = clamp((beta - neutral.beta) / 60, -.42, .42);
      tilt(x, y);
    });
  }
  new IntersectionObserver(([entry]) => {
    visibleCard = entry.isIntersecting;
    if (visibleCard && matchMedia('(pointer: coarse)').matches) {
      window.addEventListener('deviceorientation', orient, {passive:true});
    } else {
      neutral = null;
      window.removeEventListener('deviceorientation', orient);
    }
  }, {threshold:.12}).observe(scene);
  scene.addEventListener('pointerdown', e => {
    swiped = false;
    fingerStart = e.pointerType === 'touch' ? e.clientX : undefined;
  });
  scene.addEventListener('pointermove', e => {
    if (fingerStart !== undefined && Math.abs(e.clientX - fingerStart) > 10) swiped = true;
  });
  scene.addEventListener('pointerup', () => { fingerStart = undefined; });
  scene.addEventListener('click', e => {
    if (swiped && e.detail > 0) {
      swiped = false;
      e.stopPropagation();
    }
  }, true);


  // The scroll chapter is also an ordinary, manually navigable gallery.
  const journey = $('#story');
  const pin = $('.journey-pin');
  const stepFigure = $('.still-frame');
  const action = $('#step-action');
  const story = [
    ['mine', 'pick', ['Mine', 'Minere'],
      ['Break a rock with your pickaxe. Grab the gem inside.', 'Quebre a rocha com a picareta. Pegue a gema que está lá dentro.'],
      ['A miner swings a pickaxe at a rock in Cinder Flats.', 'Um jogador usa a picareta em uma rocha de Cinder Flats.']],
    ['run', 'speed', ['Run', 'Corra'],
      ['The mine is about to close. Race back to the farm with your gems.', 'A mina vai fechar. Corra de volta à fazenda com as gemas.'],
      ['A miner runs down the crystal-lined path from Tidepool Bend.', 'Um jogador corre pela trilha de cristais em Tidepool Bend.']],
    ['feed', 'egg', ['Feed', 'Alimente'],
      ['The first gem sets the egg’s element. This egg started with Water.', 'A primeira gema define o elemento do ovo. Este começou com uma gema de Água.'],
      ['An egg in the pen displays its level and hatch odds.', 'Um ovo no cercado mostra o nível e as chances de cada raridade.']],
    ['hatch', 'clover', ['Hatch', 'Choque o ovo'],
      ['The shell cracks. Who’s inside? It’s a baby Coralback.', 'A casca se abre. Quem está aí? É um bebê Coralback.'],
      ['A blue baby Coralback appears in a flash of light.', 'O bebê Coralback azul aparece em um clarão.']],
    ['grow', 'farm', ['Raise', 'Cuide'],
      ['Your animals earn money on the farm. Some grow taller than the buildings.', 'Seus animais rendem dinheiro na fazenda. Alguns chegam a ser maiores que os prédios.'],
      ['A giant white and red fox towers over the plaza.', 'Uma raposa gigante branca e vermelha se destaca acima da praça.']],
    ['duel', 'deck', ['Duel', 'Duele'],
      ['Choose up to three animals. Take turns playing cards and watch your team evolve.', 'Escolha até três animais. Jogue as cartas por turnos e veja seu time evoluir.'],
      ['Two teams fight in the arena while the player chooses a card.', 'Dois times lutam na arena enquanto o jogador escolhe uma carta.']]
  ];
  let step = 0;
  let actionTimer = 0;
  let inFrame = false;
  let lastScroll = -1;
  const allowsAction = () => inFrame && !document.hidden && !still() && !navigator.connection?.saveData && action.canPlayType('video/mp4');
  function stopAction() {
    clearTimeout(actionTimer);
    action.pause();
    action.classList.remove('playing');
    if (action.hasAttribute('src')) {
      action.removeAttribute('src');
      action.load();
    }
  }
  function updateAction() {
    const file = 'media/play/' + story[step][0] + '.mp4';
    if (action.getAttribute('src') === file && allowsAction()) return;
    stopAction();
    if (!allowsAction()) return;
    // During a quick scroll only load the shot the reader settles on.
    actionTimer = setTimeout(() => {
      if (!allowsAction()) return;
      action.muted = true;
      action.src = file;
      action.play().then(() => {
        if (action.getAttribute('src') === file) action.classList.add('playing');
      }).catch(() => action.classList.remove('playing'));
    }, 150);
  }
  new IntersectionObserver(([entry]) => {
    inFrame = entry.isIntersecting;
    updateAction();
  }, {threshold: .25}).observe(stepFigure);
  document.addEventListener('visibilitychange', updateAction);
  function showStep(index) {
    const [file, , title, copy, alt] = story[index];
    const changed = index !== step;
    step = index;
    text('#step-title', t(...title));
    text('#step-copy', t(...copy));
    text('#step-counter', padded(step + 1) + ' / ' + padded(story.length));
    setArtwork($('#step-image'), 'media/play/' + file + '.webp', t(...alt));
    css($('#steps'), 'value', (100 * step / (story.length - 1)) + '%');
    all('#steps button').forEach((button, i) => pressed(button, step === i));
    if (changed) {
      animate($('#step-info'), [{opacity: .4, transform: 'translateY(9px)'}, {opacity: 1, transform: 'none'}], {duration: 190, easing: 'ease-out'});
      updateAction();
    }
  }
  function scrollRange() {
    return getComputedStyle(pin).position === 'sticky' ? Math.max(0, journey.offsetHeight - pin.offsetHeight) : 0;
  }
  function manualStep(index) {
    const length = scrollRange();
    const start = journey.getBoundingClientRect().top + scrollY - mast.offsetHeight;
    if (length > 0 && (scrollY >= start - 3 && scrollY <= start + length + 3)) {
      window.scrollTo(0, start + length * index / (story.length - 1));
      lastScroll = scrollY;
    }
    $('#step-info').setAttribute('aria-live', 'polite');
    showStep(index);
  }
  function renderStory() {
    $('#steps').replaceChildren(...story.map(([, image, labels], index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.innerHTML = icon('ui', image);
      setLabel(button, (index + 1) + '. ' + t(...labels));
      button.addEventListener('click', () => manualStep(index));
      return button;
    }));
    showStep(step);
  }
  $('#step-next').addEventListener('click', () => manualStep((step + 1) % story.length));
  const sections = all('main > section');
  const anchors = all('a', navigation);
  let tick = false;
  let lastActive;
  const touch = matchMedia('(pointer: coarse)');
  function onScroll() {
    tick = false;
    const bar = mast.offsetHeight;
    const start = bar - journey.getBoundingClientRect().top;
    if (lastScroll !== scrollY) {
      lastScroll = scrollY;
      if (!still() && start >= -1 && start < journey.offsetHeight) {
        const length = scrollRange();
        if (length > 0) {
          const target = Math.round(clamp(start / length) * (story.length - 1));
          if (target !== step) {
            $('#step-info').setAttribute('aria-live', 'off');
            showStep(target);
          }
        }
      }
      // On touch devices the foil travels with the page, without requesting sensor access.
      if (touch.matches && !still() && !scene.classList.contains('tilting') && !flipped) {
        const rect = scene.getBoundingClientRect();
        if (rect.bottom > bar && rect.top < innerHeight) {
          const phase = clamp((innerHeight - rect.top) / (innerHeight + rect.height - bar)) - .5;
          tilt(phase * .76, phase * .85);
        }
      }
    }
    const active = sections.filter(section => !section.hidden && section.getBoundingClientRect().top <= bar + innerHeight * .27).at(-1);
    if (lastActive !== active) {
      lastActive = active;
      for (const link of anchors) {
        if (active && active.id && link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
  }
  function requestFrame() {
    if (tick) return;
    tick = true;
    requestAnimationFrame(onScroll);
  }
  window.addEventListener('scroll', requestFrame, {passive:true});
  window.addEventListener('resize', requestFrame);


  // Display one animal of each element first. Individual element pages retain game order.
  const stages = ['Baby', 'Young', 'Adult', 'Elder'];
  const starterOrder = ['Fire', 'Earth', 'Ice', 'Electric', 'Water', 'Air', 'Metal', 'Magic'].map(byElement);
  const displayOrder = data.animals.map((_, index) => starterOrder.map(group => group[index])).flat().filter(Boolean);
  const slots = () => mobileAlbum.matches ? 6 : 9;
  const animal = $('#animal');
  let selected = portraits.get('Kindlepaw');
  let filter = '';
  let stage = 0;
  let sheet = 0;
  let flipped = false;
  let foil = true;
  const filtered = () => filter ? byElement(filter) : displayOrder;
  const pageCount = () => Math.ceil(filtered().length / slots());
  function updateCard() {
    const {name, element, hp, attack, defense, moves} = selected;
    const label = translate(stages[stage]) + ' ' + name;
    const art = stage === 3 ? 'adult' : stages[stage].toLowerCase();
    const pic = $('#hero-animal');
    css(animal, 'element', elements.get(element).color);
    animal.toggleAttribute('data-foil', foil);
    animal.toggleAttribute('data-elder', stage === 3);
    pressed($('#foil'), foil);
    setLabel($('#foil'), t('Foil finish', 'Foil com brilho'));
    text('#animal-name', name);
    text('#card-name', label);
    text('#reverse-name', name);
    setArtwork(pic, 'media/animals/' + name + '-' + art + '.webp', '');
    // The same hatchling follows the reader into the growth and mutation previews.
    const baby = 'media/animals/' + name + '-baby.webp';
    setArtwork($('#mutation-animal'), baby, name);
    setArtwork($('.sizing'), baby, '');
    text('#preview-animal', name);
    for (const token of all('#animal-token, #move-token')) {
      setArtwork(token, 'media/icons/' + element + '.webp', translate(element));
    }
    const stats = [['hp', t('Health', 'Vida'), hp], ['attack', t('Attack', 'Ataque'), attack], ['defense', t('Defense', 'Defesa'), defense]];
    $('#numbers').innerHTML = stats.map(([key, title, n]) => '<b title="' + title + '">' + icon('ui', key, title) + n + '</b>').join('');
    $('#moves').innerHTML = moves.map(move => '<span>' + move + '</span>').join('');
    all('#stages button').forEach((button, i) => pressed(button, i === stage));
    all('button.slot').forEach(button => pressed(button, button.dataset.name === selected.name));
    const dataLabel = flipped ? moves.join(', ') : t('Base stats. ', 'Atributos base. ') + stats.map(([, title, n]) => title + ' ' + n).join(', ');
    const summary = label + ', ' + translate(element) + '. ' + dataLabel + '.';
    text('#card-summary', summary);
    text('#flip-label', flipped ? t('Back to portrait', 'Ver ilustração') : t('Flip card', 'Virar carta'));
    text('#card-action', $('#flip-label').textContent + '. ');
    $('#card').title = $('#flip-label').textContent;
    pressed($('#card'), flipped);
    $('.front').setAttribute('aria-hidden', String(flipped));
    $('.back').setAttribute('aria-hidden', String(!flipped));
  }
  function updateRoster() {
    const list = filtered();
    const roster = $('#roster');
    const visible = list.slice(sheet * slots(), (sheet + 1) * slots());
    text('#roster-name', filter ? translate(filter) : t('All animals', 'Todos os animais'));
    text('#roster-total', list.length);
    const fragments = document.createDocumentFragment();
    for (let i = 0; i < slots(); i++) {
      const current = visible[i];
      if (!current) {
        const blank = document.createElement('span');
        blank.className = 'slot';
        blank.setAttribute('aria-hidden', 'true');
        fragments.append(blank);
        continue;
      }
      const {name, element} = current;
      const slot = document.createElement('button');
      slot.type = 'button';
      slot.className = 'slot';
      slot.dataset.name = name;
      slot.setAttribute('aria-label', name + ', ' + translate(element));
      css(slot, 'element', elements.get(element).color);
      slot.innerHTML = mini(name) + '<img class="slot-type" width="96" height="96" loading="lazy" alt="" src="media/icons/' + element + '.webp"><b>' + name + '</b>';
      slot.addEventListener('click', e => {
        pickCard(current);
        if (mobileAlbum.matches) {
          if (e.detail === 0) $('#card').focus({preventScroll:true});
          animal.scrollIntoView({block:'nearest', behavior:still() ? 'instant' : 'smooth'});
        }
      });
      fragments.append(slot);
    }
    roster.replaceChildren(fragments);
    const total = pageCount();
    const pages = $('#pages');
    if (pages.childElementCount !== total) {
      pages.replaceChildren(...Array.from({length:total}, (_, i) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = i + 1;
        button.addEventListener('click', () => switchPage(i));
        return button;
      }));
    }
    all('button', pages).forEach((button, i) => {
      setLabel(button, t('Album page ', 'Página do álbum ') + (i + 1));
      if (sheet === i) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    $('#roster-prev').disabled = sheet === 0;
    $('#roster-next').disabled = sheet === total - 1;
    $('.page-turn').classList.toggle('single-page', total === 1);
    all('#filters button').forEach(button => pressed(button, button.dataset.element === filter));
    updateCard();
  }
  function pickCard(next) {
    const changed = selected !== next;
    selected = next;
    if (changed) stage = 0;
    flipped = false;
    resetTilt();
    updateCard();
    if (changed) animate($('.portrait'), [{opacity:.54, transform:'scale(.92)'}, {opacity:1, transform:'scale(1)'}], {duration:230, easing:'ease-out'});
  }
  function switchPage(next) {
    if (sheet === next) return;
    sheet = clamp(next, 0, pageCount() - 1);
    const active = document.activeElement;
    pickCard(filtered()[sheet * slots()]);
    updateRoster();
    animate($('#roster'), [{opacity:.45, transform:'translateX(' + (next > 0 ? 8 : -8) + 'px)'}, {opacity:1,transform:'none'}], {duration:220,easing:'ease-out'});
    if (active.disabled) $('#pages button[aria-current]').focus({preventScroll:true});
  }
  function chooseElement(key, direct) {
    filter = key;
    sheet = 0;
    const matches = filtered();
    const next = direct || (matches.includes(selected) ? selected : matches[0]);
    sheet = Math.max(0, Math.floor(matches.indexOf(next) / slots()));
    pickCard(next);
    updateRoster();
  }
  function openAlbum(element, direct, keyboard) {
    chooseElement(element, direct);
    const detail = direct && mobileAlbum.matches;
    const target = detail ? animal : $('#album');
    if (keyboard) (detail ? $('#card') : $('#filters [aria-pressed="true"]')).focus({preventScroll:true});
    target.scrollIntoView({block:detail ? 'center' : 'start'});
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('[data-pick]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const picked = portraits.get(link.dataset.pick);
    if (!picked) return;
    event.preventDefault();
    openAlbum('', picked, event.detail === 0);
    if (location.hash !== '#album' && location.protocol !== 'file:') history.pushState(null, '', '#album');
  });
  mobileAlbum.addEventListener('change', () => {
    sheet = Math.floor(filtered().indexOf(selected) / slots());
    updateRoster();
  });
  $('#roster-prev').addEventListener('click', () => switchPage(sheet - 1));
  $('#roster-next').addEventListener('click', () => switchPage(sheet + 1));
  $('#foil').addEventListener('click', () => { foil = !foil; updateCard(); });
  function flip() {
    resetTilt();
    flipped = !flipped;
    updateCard();
  }
  $('#card').addEventListener('click', flip);
  $('#flip-card').addEventListener('click', flip);
  function renderAlbum() {
    $('#filters').replaceChildren(...['', ...elements.keys()].map(name => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.element = name;
      button.innerHTML = name ? elementBadge(name) : t('All', 'Todos');
      button.addEventListener('click', () => chooseElement(name));
      return button;
    }));
    $('#stages').replaceChildren(...stages.map((name, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = translate(name);
      button.addEventListener('click', () => {
        stage = i;
        flipped = false;
        updateCard();
      });
      return button;
    }));
    updateRoster();
  }


  // The missing close-ups use a marker on the original overview, never stand-in artwork.
  const mineMarkers = new Map([
    [6, [27.7, 67.8]], [8, [43.2, 52.9]], [9, [50.8, 46.3]],
    [10, [56.9, 41.45]], [11, [62, 36.5]], [12, [68, 32.6]], [14, [78.1, 25.5]]
  ]);
  let currentZone = data.zones[0];
  const zoneTitle = zone => zone.order > data.counts.zones ? t('Portal', 'Portal') : t('Zone ', 'Zona ') + padded(zone.order);
  function visit(zone) {
    currentZone = zone;
    const {element, order, name, hasArt, strength_needed: power} = zone;
    const pin = $('#location-pin');
    pin.hidden = hasArt;
    if (!hasArt) {
      const [x, y] = mineMarkers.get(order);
      css(pin, 'x', x + '%');
      css(pin, 'y', y + '%');
    }
    $('.landscape').classList.toggle('overhead', !hasArt);
    css($('#zone'), 'element', elements.get(element).color);
    const caption = hasArt ? t('Map illustration', 'Ilustração do mapa') : t('Location in the mine', 'Localização na mina');
    text('#place-caption', caption);
    setArtwork($('#place'), 'media/map/' + (hasArt ? order : 'line') + '.webp', name + '. ' + caption + '.');
    text('#place-order', zoneTitle(zone));
    text('#place-name', name);
    text('#place-power', formatNumber(power));
    $('#place-element').innerHTML = elementBadge(element);
    $('#residents').replaceChildren(...byElement(element).map(item => {
      const button = document.createElement('button');
      button.type = 'button';
      button.innerHTML = '<span>' + mini(item.name) + '</span>' + item.name;
      button.dataset.pick = item.name;
      setLabel(button, item.name + t(' in the album', ' no álbum'));
      return button;
    }));
    all('#track button').forEach((node, index) => pressed(node, index === order - 1));
  }
  function renderMap() {
    $('#track').replaceChildren(...data.zones.map(zone => {
      const {name, order, element} = zone;
      const button = document.createElement('button');
      button.type = 'button';
      css(button, 'element', elements.get(element).color);
      const marker = order > data.counts.zones ? '★' : order;
      button.innerHTML = icon('icons', element) + '<b>' + marker + '</b>';
      setLabel(button, (order <= data.counts.zones ? order + ' · ' : '') + name + ' · ' + translate(element));
      button.addEventListener('click', () => visit(zone));
      return button;
    }));
    visit(currentZone);
  }
  $('#place-link').addEventListener('click', e => openAlbum(currentZone.element, null, e.detail === 0));


  // Odds match the kit. Only supplied checkpoints, never interpolated, and no random draw.
  const checkpoints = data.rarity_odds_by_egg_level;
  function oddsText(value) {
    if (value <= 0) return t('Never', 'Nunca');
    if (value > .1) return Math.floor(value * 100) + '%';
    const denominator = Math.ceil(1 / value);
    const result = denominator === 1000000 ? '1M' : formatNumber(denominator);
    return t('1 in ', '1 em ') + result;
  }

  const cradle = $('#incubator');
  const target = $('#target');
  let sample = 0;
  let firstGem = '';
  function paintEgg() {
    const kind = firstGem || 'Fire';
    const level = checkpoints[sample];
    css(cradle, 'element', elements.get(kind).color);
    css(cradle, 'egg-scale', (.81 + .31 * sample / (checkpoints.length - 1)).toFixed(3));
    setArtwork($('#ring'), 'media/circles/' + kind + '.webp', '');
    setArtwork($('#shell'), 'media/eggs/' + kind + '.webp', t('Egg, ', 'Ovo, ') + translate(kind));
    const full = sample === checkpoints.length - 1;
    const badge = '<b>' + t('Level ', 'Nível ') + level.egg_level + '</b>';
    $('#egg-element').innerHTML = (firstGem ? elementBadge(firstGem) : t('Pick a gem', 'Escolha uma gema')) + badge;
    text('#egg-level', level.egg_level);
    const bars = all('#rarity li');
    data.rarities.forEach((entry, i) => {
      const p = level.chances[entry.name];
      css($('i', bars[i]), 'width', p * 100 + '%');
      $('small', bars[i]).textContent = oddsText(p);
    });
    all('#level-steps button').forEach((button, i) => pressed(button, sample === i));
    all('#gems button').forEach(button => button.setAttribute('aria-disabled', String(full)));
    text('#feeding-tip', full ? t('Last sample. Reset to start over.', 'Último exemplo. Reinicie para recomeçar.') :
      firstGem ? t('Feed another gem to level up.', 'Dê outra gema para subir de nível.') :
      t('Drag or tap a gem.', 'Arraste ou toque em uma gema.'));
  }
  function spark() {
    if (still() || !Element.prototype.animate) return;
    animate($('#shell'), [
      {transform:'scale(1)'}, {transform:'scale(1.11, .88) rotate(-6deg)', offset:.26},
      {transform:'scale(.95, 1.06) rotate(5deg)', offset:.6}, {transform:'none'}
    ], {duration:430, easing:'ease-in-out'});
    const sparks = $('#egg-sparks');
    sparks.replaceChildren();
    const radius = Math.min(target.offsetWidth, target.offsetHeight) * .55;
    for (let i = 0; i < 12; i++) {
      const fleck = document.createElement('i');
      sparks.append(fleck);
      const theta = i * Math.PI / 6;
      const x = Math.cos(theta) * radius;
      const y = Math.sin(theta) * radius;
      const frames = [
        {transform:'scale(.2)', opacity:0},
        {transform:'translate(' + x * .68 + 'px,' + y * .68 + 'px) rotate(75deg)', opacity:1, offset:.45},
        {transform:'translate(' + x + 'px,' + y + 'px) rotate(150deg) scale(.3)', opacity:0}
      ];
      const burst = animate(fleck, frames, {duration:520 + i * 20, easing:'ease-out'});
      if (burst) burst.onfinish = () => fleck.remove();
      else fleck.remove();
    }
  }
  function feed(key) {
    if (sample === checkpoints.length - 1) return;
    if (!firstGem) firstGem = key;
    sample++;
    paintEgg();
    spark();
  }
  function gemButton(item) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.gem = item.name;
    css(button, 'element', item.color);
    button.innerHTML = icon('gems', item.name);
    setLabel(button, t('Feed gem, ', 'Dar gema, ') + translate(item.name));
    let drag;
    let moved = false;
    const inside = event => {
      const r = target.getBoundingClientRect();
      return event.clientX >= r.left && event.clientX <= r.right && event.clientY >= r.top && event.clientY <= r.bottom;
    };
    const clear = () => {
      if (drag?.copy) drag.copy.remove();
      drag = undefined;
      cradle.classList.remove('over');
    };
    button.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0 || sample === checkpoints.length - 1) return;
      moved = false;
      drag = {id:e.pointerId, x:e.clientX, y:e.clientY};
      button.setPointerCapture(e.pointerId);
    });
    button.addEventListener('pointermove', e => {
      if (!drag || drag.id !== e.pointerId) return;
      if (!moved && Math.hypot(drag.x - e.clientX, drag.y - e.clientY) < 7) return;
      if (!moved) {
        moved = true;
        drag.copy = $('img', button).cloneNode();
        drag.copy.removeAttribute('loading');
        drag.copy.className = 'carry';
        drag.copy.setAttribute('aria-hidden', 'true');
        document.body.append(drag.copy);
      }
      drag.copy.style.left = e.clientX + 'px';
      drag.copy.style.top = e.clientY + 'px';
      cradle.classList.toggle('over', inside(e));
    });
    button.addEventListener('pointerup', e => {
      if (!drag || drag.id !== e.pointerId) return;
      const success = moved && inside(e);
      clear();
      if (success) feed(item.name);
    });
    button.addEventListener('pointercancel', clear);
    button.addEventListener('lostpointercapture', clear);
    button.addEventListener('dragstart', e => e.preventDefault());
    button.addEventListener('click', e => {
      if (moved && e.detail !== 0) { moved = false; return; }
      feed(item.name);
    });
    return button;
  }
  function setSize() {
    const size = Number($('#size').value);
    const odds = data.sizes.odds.find(row => row.size === size);
    if (!odds) return;
    text('#size-percent', size + '%');
    text('#gem-odds', oddsText(odds.chance));
    css($('#size'), 'grown', (size - data.sizes.min) * 100 / (data.sizes.max - data.sizes.min) + '%');
    css($('.field'), 'height', (size * .17) + '%');
    $('#size').setAttribute('aria-valuetext', size + '%. ' + t('Gem odds ', 'Chance da gema ') + oddsText(odds.chance));
  }
  $('#size').addEventListener('input', setSize);
  $('#reset').addEventListener('click', () => {
    sample = 0;
    firstGem = '';
    paintEgg();
  });
  function renderLab() {
    $('#gems').replaceChildren(...data.elements.map(gemButton));
    $('#level-steps').replaceChildren(...checkpoints.map((item, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = item.egg_level;
      setLabel(button, t('Level ', 'Nível ') + item.egg_level);
      button.addEventListener('click', () => { sample = i; paintEgg(); });
      return button;
    }));
    $('#rarity').replaceChildren(...data.rarities.map(row => {
      const li = document.createElement('li');
      li.innerHTML = '<b>' + translate(row.name) + '</b><span class="rail" aria-hidden="true"><i></i></span><small></small>';
      css(li, 'color', row.color);
      return li;
    }));
    paintEgg();
    setSize();
  }


  // Mutations are previews. Their names, colors and income modifiers come from the game.
  const stageView = $('#aura-visual');
  const stars = $('.satellites');
  const shapes = {
    diamond:'polygon(50% 0,92% 50%,50% 100%,8% 50%)',
    bolt:'polygon(43% 0,91% 0,63% 38%,88% 38%,22% 100%,39% 54%,15% 54%)',
    square:'inset(10% round 13%)',
    bubble:'circle(45%)',
    star:'polygon(50% 0,65% 31%,100% 36%,75% 63%,81% 100%,50% 82%,19% 100%,25% 63%,0 36%,35% 31%)',
    heart:'polygon(0 16%,17% 3%,33% 3%,50% 19%,67% 3%,83% 3%,100% 16%,100% 48%,50% 100%,0 48%)',
    shard:'polygon(13% 31%,84% 0,62% 78%,0 100%)',
    cross:'polygon(33% 0,66% 0,66% 33%,100% 33%,100% 66%,66% 66%,66% 100%,33% 100%,33% 66%,0 66%,0 33%,33% 33%)'
  };
  const shapeOrder = ['spark', 'bolt', 'heart', 'bubble', 'bubble', 'square', 'diamond', 'shard', 'star', 'diamond', 'cross', 'square', 'star', 'bubble', 'spark', 'shard', 'spark', 'diamond'];
  let mutation = data.mutations[0];
  function setMutation(item) {
    mutation = item;
    const {name, color, effect} = item;
    const index = data.mutations.indexOf(item);
    stageView.dataset.fx = name;
    css(stageView, 'aura', color);
    css(stageView, 'period', (14 + (index * 3) % 13) + 's');
    text('#mutation-name', name);
    text('#mutation-income', t(effect, effect.replace('income', 'de renda').replace(', huge size', ', tamanho gigante')));
    const count = 12 + (index % 4) * 2;
    const sparkles = Array.from({length:count}, (_, i) => {
      const dust = document.createElement('i');
      const angle = 2 * Math.PI * i / count;
      const radius = i % 2 ? 49 : 58;
      dust.style.left = 50 + Math.cos(angle) * radius + '%';
      dust.style.top = 50 + Math.sin(angle) * radius + '%';
      css(dust, 'diam', (i % 3 === 0 ? 10 : 6) + '%');
      css(dust, 'lag', (-i * .21).toFixed(2) + 's');
      const shape = shapes[shapeOrder[index]];
      if (shape && i % 3 !== 1) css(dust, 'shape', shape);
      if (name === 'Rainbow') dust.style.backgroundColor = 'hsl(' + (i * 31) + ' 100% 70%)';
      return dust;
    });
    stars.replaceChildren(...sparkles);
    all('#mutations-pick button').forEach((button, i) => pressed(button, index === i));
  }
  function renderMutations() {
    $('#mutations-pick').replaceChildren(...data.mutations.map(item => {
      const button = document.createElement('button');
      button.type = 'button';
      button.innerHTML = icon('mutations', item.name) + item.name;
      css(button, 'aura', item.color);
      button.addEventListener('click', () => setMutation(item));
      return button;
    }));
    setMutation(mutation);
  }

  // A matchup is calculated in both directions, including the neutral Magic element.
  let activeElement = elements.get('Fire');
  function point(i, width) {
    const angle = (i - 2) * Math.PI * .25;
    return [(0.5 + Math.cos(angle) * .4) * width, (0.5 + Math.sin(angle) * .4) * width];
  }
  function setMatch(item) {
    activeElement = item;
    const {name, color, strong_against: strong} = item;
    const weak = data.elements.filter(el => el.strong_against.includes(name)).map(el => el.name);
    const rays = [];
    css($('#wheel'), 'element', color);
    setArtwork($('#active-element'), 'media/icons/' + name + '.webp', '');
    text('#element-name', translate(name));
    all('.wheel-pick').forEach((button, i) => {
      const key = data.elements[i].name;
      pressed(button, name === key);
      const advantage = strong.includes(key) ? '+' : weak.includes(key) ? '−' : '';
      if (advantage) {
        button.dataset.adv = advantage;
        const [x, y] = point(i, 360);
        const positive = advantage === '+';
        rays.push('<path d="M180 180 L' + x + ' ' + y + '" fill="none" stroke="' + (positive ? '#98ffba' : '#ffafa5') + '" stroke-width="3.6" ' + (positive ? '' : 'stroke-dasharray="9 8"') + '/>');
      } else button.removeAttribute('data-adv');
    });
    $('#links').innerHTML = rays.join('');
    const pair = (label, list) => {
      const badges = list.map(key => '<span>' + elementBadge(key) + '</span>').join('');
      return '<div class="pair"><b>' + label + '</b>' + (badges || '<span>' + t('None', 'Nenhum') + '</span>') + '</div>';
    };
    $('#match-details').innerHTML = pair(t('Strong against', 'Forte contra'), strong) + pair(t('Weak against', 'Fraco contra'), weak);
  }
  function renderDuels() {
    all('.wheel-pick').forEach(button => button.remove());
    data.elements.forEach((item, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'wheel-pick';
      button.innerHTML = icon('icons', item.name);
      setLabel(button, translate(item.name));
      css(button, 'element', item.color);
      const [x, y] = point(i, 100);
      css(button, 'x', x + '%');
      css(button, 'y', y + '%');
      button.addEventListener('click', () => setMatch(item));
      $('#wheel').append(button);
    });
    setMatch(activeElement);
    const team = ({name, team}) =>
      '<div class="team"><h3>' + name + '</h3><div class="team-group">' +
      team.map(id => '<a href="#album" data-pick="' + id + '">' + mini(id) + id + '</a>').join('') + '</div></div>';
    $('#lineup').innerHTML = team(data.duelists[0]) + '<strong>VS</strong>' + team(data.duelists[1]);
  }
  $('#duel-album').addEventListener('click', e => openAlbum(activeElement.name, null, e.detail === 0));

  const activities = [
    ['earn', 'income', ['Pen and beds', 'Cercado e camas'],
      ['Animals earn money in the pen. Give a tired animal a bed to help it rest.', 'Os animais rendem dinheiro no cercado. Dê uma cama a quem está cansado para ajudar no descanso.'],
      ['Animals in a farm pen earn in-game money.', 'Animais no cercado rendem dinheiro do jogo.']],
    ['train', 'bench', ['Bench press', 'Supino'],
      ['Train on the bench to build the strength you need to break tougher rocks.', 'Treine no supino e ganhe força para quebrar rochas mais resistentes.'],
      ['A player trains on a bench with a gold barbell.', 'Um jogador treina no supino com uma barra dourada.']],
    ['ride', 'mount', ['Rides, trails and auras', 'Montaria, rastros e auras'],
      ['Ride an adult. Try a trail like ' + data.trails[7] + ' or a farm aura like ' + data.auras[0] + '.', 'Monte em um adulto. Experimente um rastro como ' + data.trails[7] + ' ou uma aura como ' + data.auras[0] + '.'],
      ['A rider leaves a sparkling trail by the pickaxe stall.', 'Um jogador deixa um rastro brilhante perto da banca de picaretas.']],
    ['trade', 'trade', ['Player market', 'Mercado dos jogadores'],
      ['Once you unlock the market, buy and sell animals with other players using Crowns.', 'Depois de liberar o mercado, compre e venda animais com outros jogadores usando Crowns.'],
      ['The in-game market lists animals offered for sale.', 'O mercado do jogo exibe animais à venda.']]
  ];
  let activity = 0;
  function setActivity(index) {
    activity = index;
    const [file, , , , alt] = activities[index];
    setArtwork($('#farm-image'), 'media/play/' + file + '.webp', t(...alt));
    all('#activities button').forEach((button, i) => pressed(button, index === i));
  }
  function renderFarm() {
    $('#activities').replaceChildren(...activities.map(([, image, label, copy], i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.innerHTML = icon('ui', image) + '<span><b>' + t(...label) + '</b><span class="activity-detail">' + t(...copy) + '</span></span>' + use('down');
      button.addEventListener('click', () => {
        if (activity === i) return;
        setActivity(i);
        animate($('.polaroid'), [{transform:'translateY(7px) rotate(2deg)'}, {transform:'none'}], {duration:290, easing:'ease-out'});
      });
      return button;
    }));
    setActivity(activity);
  }


  // Publication switches live in release.js. No request for a movie, game or invite that is not ready.
  const dialog = $('#screen');
  const player = $('#player');
  let opener;
  const localCaptions = [];
  function setupRelease() {
    for (const chapter of document.querySelectorAll('[data-until]')) if (Date.now() > chapter.dataset.until * 1000) chapter.remove();
    const publicGame = /^[1-9]\d{2,19}$/.test(release.placeId);
    const join = $('a.release');
    if (publicGame) {
      join.href = 'https://www.roblox.com/games/' + release.placeId;
      join.target = '_blank';
      join.rel = 'noopener noreferrer';
      join.textContent = t('Play now on Roblox', 'Jogar agora na Roblox');
      text('#release-note', t('Find game news in our Roblox community.', 'Acompanhe as novidades do jogo na nossa comunidade Roblox.'));
    }
    const discord = $('#discord');
    const inviteReady = /^https:\/\/(?:discord\.gg\/|discord\.com\/invite\/)[a-zA-Z0-9_-]+$/.test(release.discord);
    discord.hidden = !inviteReady;
    if (inviteReady) discord.href = release.discord;
    $('#cinema').hidden = !release.short;
    $('.pip-link').hidden = !release.short;
    if (release.short && release.shortPoster) $('#film-cover').src = release.shortPoster;
    $('[data-film="trailer"]').hidden = !release.trailer;
  }
  function openFilm(button) {
    const pip = button.dataset.film === 'pip';
    const film = pip ? release.short : release.trailer;
    if (!film) return;
    opener = button;
    const poster = pip ? release.shortPoster || 'media/birth.webp' : release.trailerPoster || 'media/share.webp';
    player.poster = poster;
    const trailerTitle = release.trailerIsGameplay ? data.game.name : 'Your Turn • The Spark';
    text('#film-title', pip ? 'Pip the Undefeated' : trailerTitle);
    let note = t('An animated opening followed by footage from the game.', 'A abertura é animada. As cenas seguintes são do jogo.');
    if (release.trailerIsGameplay) note = t('Gameplay preview. Captured in Roblox.', 'Prévia de uma partida gravada na Roblox.');
    if (pip) note = t('Animated short. Not gameplay.', 'Curta de animação. Não mostra a partida.');
    text('#film-note', note);
    player.setAttribute('aria-label', $('#film-title').textContent);
    player.setAttribute('aria-describedby', 'film-note');
    const captions = pip ? release.shortCaptions : release.trailerCaptions;
    const tracks = typeof captions === 'string' ? {en: captions} : captions || {};
    player.replaceChildren();
    for (const [language, source] of Object.entries(tracks)) {
      if (!source) continue;
      const track = document.createElement('track');
      track.kind = 'captions';
      const localVTT = release.fileTracks?.[pip ? 'short' : 'trailer']?.[language];
      if (location.protocol === 'file:' && localVTT) {
        const url = URL.createObjectURL(new Blob([localVTT], {type:'text/vtt'}));
        localCaptions.push(url);
        track.src = url;
      } else track.src = source;
      track.srclang = language;
      track.label = language === 'pt' ? 'Português' : 'English';
      track.default = language === (isPT() && tracks.pt ? 'pt' : 'en');
      // The trailer has lower thirds after the animated opener. Both films end with a low CTA.
      track.addEventListener('load', () => {
        for (const cue of track.track.cues || []) {
          const endCard = cue.text?.startsWith(data.game.name + '\n');
          const lowerThird = !pip && !release.trailerIsGameplay && cue.startTime >= 10;
          if (!endCard && !lowerThird) continue;
          cue.snapToLines = false;
          cue.line = endCard ? 5 : 14;
        }
      }, {once: true});
      player.append(track);
    }
    dialog.showModal();
    player.src = film;
    player.play().catch(() => { /* Native controls remain available. */ });
  }
  player.addEventListener('error', () => {
    if (!player.hasAttribute('src') || !dialog.open) return;
    text('#film-note', t('The video could not be loaded. Close it and try again.', 'O vídeo não carregou. Feche e tente de novo.'));
  });
  all('[data-film]').forEach(button => button.addEventListener('click', () => openFilm(button)));
  $('#exit').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const b = dialog.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    player.pause();
    player.removeAttribute('src');
    player.replaceChildren();
    player.load();
    for (const url of localCaptions.splice(0)) URL.revokeObjectURL(url);
    opener?.focus({preventScroll:true});
  });

  const description = $('meta[name="description"]');
  const originalDescription = description.content;
  function render() {
    const lang = isPT() ? 'pt' : 'en';
    all('[data-lang]').forEach(button => pressed(button, button.dataset.lang === lang));
    all('[data-label]').forEach(node => setLabel(node, t(...node.dataset.label.split('|'))));
    all('a.studio').forEach(link => { link.href = '../index.html?lang=' + lang; });
    description.content = t(originalDescription, 'Minere gemas, choque animais mágicos e monte seu time para duelos por turnos na Roblox. Conheça os 31 animais no álbum interativo da grim static.');
    renderStory();
    renderAlbum();
    renderMap();
    renderLab();
    renderMutations();
    renderDuels();
    renderFarm();
    setupRelease();
    updateMotion();
  }
  all('[data-lang]').forEach(button => {
    button.addEventListener('click', () => {
      const target = button.dataset.lang;
      if (target === (isPT() ? 'pt' : 'en')) return;
      const current = sections.find(section => !section.hidden && section.getBoundingClientRect().bottom > mast.offsetHeight + 20);
      const oldTop = current?.getBoundingClientRect().top;
      root.lang = target === 'pt' ? 'pt-BR' : 'en';
      const url = new URL(location.href);
      url.searchParams.set('lang', target);
      if (url.protocol !== 'file:') history.replaceState(null, '', url);
      render();
      if (current) window.scrollBy(0, current.getBoundingClientRect().top - oldTop);
    });
  });
  render();

  // Short, one-time reveals on the artwork only. Text and controls are always available.
  const illustrations = new Map([
    ['.roster-slots', 'button > img:first-child'],
    ['.track', 'button > img'],
    ['.wheel', '.wheel-pick img'],
    ['.lineup', '.team-group img'],
    ['.polaroid', '#farm-image'],
    ['.news', '.buddy']
  ]);
  const enter = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      enter.unobserve(entry.target);
      if (still() || navigator.connection?.saveData || document.hidden) continue;
      const key = [...illustrations.keys()].find(selector => entry.target.matches(selector));
      all(illustrations.get(key), entry.target).forEach((image, i) => {
        animate(image, [
          {translate:'0 10px', opacity:.5},
          {translate:'0 -2px', opacity:1, offset:.68},
          {translate:'0 0', opacity:1}
        ], {duration:320, delay:Math.min(i * 28, 260), easing:'ease-out', fill:'backwards'});
      });
    }
  }, {rootMargin:'0px 0px -7% 0px', threshold:.08});
  for (const selector of illustrations.keys()) enter.observe($(selector));
})();

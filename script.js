/* UCAB-CI SCOOPCA — interactions */
(function () {
  'use strict';

  /* Année automatique */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Menu mobile */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Ouvrir le menu' : 'Fermer le menu');
      nav.classList.toggle('is-open', !open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { toggle.click(); toggle.focus(); }
    });
  }

  /* En-tête qui se marque au défilement */
  var header = document.querySelector('.site-header');
  function onScroll() { if (header) header.classList.toggle('is-scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Tranche de la pièce 3D : disques empilés de -12px à +12px */
  document.querySelectorAll('.coin-edge').forEach(function (edge) {
    var half = edge.closest('.mini-coin') ? 7 : 12;
    var html = '';
    for (var z = -half; z <= half; z += 1) {
      var t = (z + half) / (2 * half);             // 0 → 1
      var l = 30 + Math.round(Math.sin(t * Math.PI) * 14); // plus clair au milieu
      html += '<i style="--z:' + z + 'px;--c:hsl(40 62% ' + l + '%)"></i>';
    }
    edge.innerHTML = html;
  });

  /* Inclinaison de la pièce selon la souris */
  var stage = document.querySelector('.coin-stage');
  var tilt = stage && stage.querySelector('.coin-tilt');
  var fine = window.matchMedia('(pointer: fine)').matches;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (tilt && fine && !still) {
    var hero = stage.closest('section') || stage;
    hero.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect();
      var x = (e.clientX - (r.left + r.width / 2)) / r.width;
      var y = (e.clientY - (r.top + r.height / 2)) / r.height;
      x = Math.max(-1, Math.min(1, x)); y = Math.max(-1, Math.min(1, y));
      tilt.style.setProperty('--ry', (x * 24).toFixed(1) + 'deg');
      tilt.style.setProperty('--rx', (8 - y * 20).toFixed(1) + 'deg');
    });
    hero.addEventListener('pointerleave', function () {
      tilt.style.removeProperty('--ry'); tilt.style.removeProperty('--rx');
    });
  }

  /* Apparition au défilement */
  var items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !still) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* Sous-menus (bouton flèche : clavier et écrans tactiles) */
  document.querySelectorAll('.has-sub').forEach(function (item) {
    var btn = item.querySelector('.sub-toggle');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && item.classList.contains('is-open')) {
        item.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); btn.focus();
      }
    });
  });
  document.addEventListener('click', function (e) {
    document.querySelectorAll('.has-sub.is-open').forEach(function (item) {
      if (!item.contains(e.target)) { item.classList.remove('is-open'); item.querySelector('.sub-toggle').setAttribute('aria-expanded', 'false'); }
    });
  });

  /* Sous-navigation de la page Filières */
  var sublinks = document.querySelectorAll('.subnav a[href^="#"]');
  if (sublinks.length && 'IntersectionObserver' in window) {
    var map = {};
    sublinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          sublinks.forEach(function (a) { a.classList.remove('is-active'); });
          var a = map[en.target.id]; if (a) a.classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) so.observe(s); });
  }

  /* Galerie : photos listées dans galerie.js */
  var grid = document.getElementById('gal-grid');
  if (grid) {
    var CATS = { recolte: 'Récoltes', collecte: 'Collecte et qualité', formation: 'Formations', cooperative: 'Vie coopérative' };
    var photos = (window.UCAB_GALERIE || []).filter(function (p) { return p && p.src; });
    var shown = [];
    var esc = function (s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var render = function (filter) {
      shown = photos.filter(function (p) { return filter === 'all' || p.cat === filter; });
      if (!shown.length) {
        var labels = filter === 'all' ? ['Récoltes', 'Collecte et qualité', 'Formations', 'Vie coopérative', 'Nos producteurs', 'Nos coopératives'] : [CATS[filter], CATS[filter], CATS[filter]];
        grid.innerHTML = labels.map(function (l) {
          return '<div class="gal-item gal-empty"><div><svg class="ic" aria-hidden="true"><use href="#i-image"/></svg><strong>' + esc(l) + '</strong><span>Photos bientôt en ligne</span></div></div>';
        }).join('');
        document.getElementById('gal-note').hidden = false;
        return;
      }
      document.getElementById('gal-note').hidden = true;
      grid.innerHTML = shown.map(function (p, i) {
        return '<button type="button" class="gal-item" data-i="' + i + '"><img src="' + esc(p.src) + '" alt="' + esc(p.titre) + '" loading="lazy">' +
          '<span class="gal-cap"><strong>' + esc(p.titre) + '</strong><span>' + esc([CATS[p.cat], p.date].filter(Boolean).join(' · ')) + '</span></span></button>';
      }).join('');
    };

    document.querySelectorAll('.gal-filters button').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('.gal-filters button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        render(b.dataset.filter);
      });
    });
    render('all');

    var lb = document.getElementById('lightbox');
    var cur = 0;
    var open = function (i) {
      cur = (i + shown.length) % shown.length;
      var p = shown[cur];
      lb.querySelector('img').src = p.src;
      lb.querySelector('img').alt = p.titre || '';
      lb.querySelector('figcaption').textContent = [p.titre, p.date].filter(Boolean).join(' — ');
      lb.hidden = false;
      lb.querySelector('.lb-close').focus();
    };
    var close = function () { lb.hidden = true; };
    grid.addEventListener('click', function (e) { var b = e.target.closest('button.gal-item'); if (b) open(+b.dataset.i); });
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', function () { open(cur - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function () { open(cur + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') open(cur - 1);
      if (e.key === 'ArrowRight') open(cur + 1);
    });
  }

  /* Formulaire de devis : prépare un e-mail (aucun serveur nécessaire) */
  var form = document.getElementById('devis');
  if (form) {
    var params = new URLSearchParams(location.search);
    var pre = params.get('produit');
    if (pre) form.querySelectorAll('input[name="produit"]').forEach(function (c) { if (c.value === pre) c.checked = true; });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var d = new FormData(form);
      var produits = d.getAll('produit').join(', ') || 'Non précisé';
      var subject = 'Demande UCAB-CI — ' + d.get('objet') + ' — ' + produits;
      var body = [
        'Nom : ' + d.get('nom'),
        'Société : ' + (d.get('societe') || '—'),
        'E-mail : ' + d.get('email'),
        'Téléphone : ' + (d.get('tel') || '—'),
        'Pays : ' + (d.get('pays') || '—'),
        'Objet : ' + d.get('objet'),
        'Produit(s) : ' + produits,
        'Volume estimé : ' + (d.get('volume') || '—'),
        '',
        d.get('message')
      ].join('\n');
      window.location.href = 'mailto:infos@ucabci.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      var st = document.getElementById('form-status');
      if (st) st.textContent = 'Votre messagerie s’ouvre avec la demande pré-remplie : il ne vous reste qu’à l’envoyer.';
    });
  }
})();

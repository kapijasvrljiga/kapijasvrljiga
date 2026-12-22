/* ============================================================
   Kapija Svrljiga — glavna interaktivnost sajta.
   Svaki blok je odvojen u svoj try/catch: ako nešto ne uspe
   (stariji browser, blokiran API...) ostatak sajta i dalje radi.
   Sadržaj je UVEK vidljiv i bez JavaScripta (vidi CSS .reveal) —
   JS ovde samo dodaje animacije i interakciju, nikad ne uslovljava
   da li se tekst i slike uopšte vide.
   ============================================================ */
(function(){
"use strict";
window.KAPIJA_OK = true;

function safe(fn, label){
  try{ fn(); }
  catch(err){ console.warn('Kapija Svrljiga [' + label + ']:', err); }
}

/* ============ GATE INTRO ============ */
safe(function(){
  var gi = document.getElementById('gate-intro');
  var hero = document.querySelector('.hero');
  if(!gi || !hero) return;
  var shown = false;
  function reveal(){
    if(shown) return;
    shown = true;
    setTimeout(function(){ gi.classList.add('opening'); }, 200);
    setTimeout(function(){
      gi.classList.add('hide');
      hero.classList.add('opened');
    }, 850);
  }
  window.addEventListener('load', reveal);
  setTimeout(reveal, 2500);
}, 'gate-intro');

/* ============ ENABLE SCROLL ANIMATIONS ============ */
safe(function(){
  document.body.classList.add('js-ready');
}, 'js-ready-flag');

/* ============ NAV SCROLL STATE ============ */
safe(function(){
  var nav = document.getElementById('siteNav');
  var floatCta = document.getElementById('floatCta');
  var hero = document.querySelector('.hero');
  if(!nav) return;
  function onScroll(){
    if(window.scrollY > 40){ nav.classList.add('scrolled'); } else { nav.classList.remove('scrolled'); }
    if(floatCta && hero){
      var heroH = hero.offsetHeight;
      var docH = document.documentElement.scrollHeight;
      var pos = window.scrollY + window.innerHeight;
      if(window.scrollY > heroH * 0.6 && pos < docH - 200){
        floatCta.classList.add('show');
      } else {
        floatCta.classList.remove('show');
      }
    }
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();
}, 'nav-scroll');

/* ============ MOBILE MENU ============ */
safe(function(){
  var burger = document.getElementById('burgerBtn');
  var mobilePanel = document.getElementById('mobilePanel');
  if(!burger || !mobilePanel) return;
  burger.addEventListener('click', function(){
    mobilePanel.classList.toggle('open');
    burger.classList.toggle('is-open', mobilePanel.classList.contains('open'));
  });
  mobilePanel.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){ mobilePanel.classList.remove('open'); burger.classList.remove('is-open'); });
  });
}, 'mobile-menu');

/* ============ SCROLL REVEAL ============ */
safe(function(){
  var revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
  if(!revealEls.length) return;

  if(!('IntersectionObserver' in window)){
    revealEls.forEach(function(el){ el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, {threshold:0, rootMargin:'250px 0px 250px 0px'});
  revealEls.forEach(function(el){ io.observe(el); });

  // Safety net: force-reveal anything the observer somehow missed
  // (fast flick-scrolling on mobile, older browsers, etc.)
  setTimeout(function(){
    revealEls.forEach(function(el){ el.classList.add('in'); });
  }, 1200);
}, 'scroll-reveal');

/* ============ COUNTERS ============ */
safe(function(){
  var counters = document.querySelectorAll('.stat .num');
  if(!counters.length) return;

  function animateCount(el){
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var dur = 1400;
    var start = null;
    function step(ts){
      if(!start) start = ts;
      var progress = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if(progress < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(step);
  }

  if(!('IntersectionObserver' in window)){
    counters.forEach(animateCount);
    return;
  }
  var countIO = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        animateCount(entry.target);
        countIO.unobserve(entry.target);
      }
    });
  }, {threshold:0.5});
  counters.forEach(function(c){ countIO.observe(c); });
}, 'counters');

/* ============ LIGHTBOX (galerije soba) ============ */
safe(function(){
  var lightbox = document.getElementById('lightbox');
  if(!lightbox) return;
  var lbImg = document.getElementById('lbImg');
  var lbCap = document.getElementById('lbCap');
  var lbClose = document.getElementById('lbClose');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');
  var images = [];
  var currentIdx = 0;

  function updateLightbox(){
    var cur = images[currentIdx];
    lbImg.src = cur.src;
    lbImg.alt = cur.cap;
    lbCap.textContent = cur.cap + '  ·  ' + (currentIdx+1) + ' / ' + images.length;
  }
  function openLightbox(list, idx){
    if(!list || !list.length) return;
    images = list;
    currentIdx = idx || 0;
    updateLightbox();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox(){
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
  function go(step){
    currentIdx = (currentIdx + step + images.length) % images.length;
    updateLightbox();
  }

  window.kapijaOpenLightbox = openLightbox;
  window.kapijaLightboxIsOpen = function(){ return lightbox.classList.contains('open'); };

  // Kartice soba: klik otvara fotografije te sobe
  var roomCards = document.querySelectorAll('[data-photos]');
  roomCards.forEach(function(card){
    function open(){
      var h3 = card.querySelector('h3, .room-name');
      var name = h3 ? h3.textContent : '';
      var list = card.getAttribute('data-photos').split(',').map(function(src){
        return { src: src.trim(), cap: name };
      });
      openLightbox(list, 0);
    }
    card.addEventListener('click', open);
    card.addEventListener('keydown', function(e){
      if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(); }
    });
  });

  // Skrivena galerija (ako se ikad vrati na stranicu)
  var galleryGrid = document.getElementById('galleryGrid');
  if(galleryGrid){
    var figures = Array.prototype.slice.call(galleryGrid.querySelectorAll('figure'));
    var gallery = figures.map(function(f){
      var c = f.querySelector('figcaption');
      return { src: f.getAttribute('data-full'), cap: c ? c.textContent : '' };
    });
    figures.forEach(function(f, idx){
      f.addEventListener('click', function(){ openLightbox(gallery, idx); });
    });
  }

  if(lbClose) lbClose.addEventListener('click', closeLightbox);
  if(lbPrev) lbPrev.addEventListener('click', function(){ go(-1); });
  if(lbNext) lbNext.addEventListener('click', function(){ go(1); });
  lightbox.addEventListener('click', function(e){ if(e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', function(e){
    if(!lightbox.classList.contains('open')) return;
    if(e.key === 'Escape') closeLightbox();
    if(e.key === 'ArrowLeft') go(-1);
    if(e.key === 'ArrowRight') go(1);
  });
}, 'room-lightbox');

/* ============ AMBIJENTALNI VIDEO (restoran): bez zvuka, pauza van ekrana ============ */
safe(function(){
  var v = document.querySelector('video[data-ambient]');
  if(!v) return;
  v.muted = true;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){ v.removeAttribute('autoplay'); v.pause(); return; }
  var p = v.play();
  if(p && p.catch) p.catch(function(){});
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){ var q = v.play(); if(q && q.catch) q.catch(function(){}); }
        else { v.pause(); }
      });
    }, {threshold:0.1}).observe(v);
  }
}, 'ambient-video');

/* ============ NOVA GODINA: POP-UP ============ */
safe(function(){
  var modal = document.getElementById('ngModal');
  var pill = document.getElementById('ngPill');
  if(!modal) return;
  // posle 2. januara 2027. pop-up i dugme se sami uklanjaju
  if(Date.now() > Date.UTC(2027, 0, 3)){ modal.parentNode.removeChild(modal); if(pill && pill.parentNode) pill.parentNode.removeChild(pill); return; }
  var tabs = modal.querySelectorAll('.ng-tab');
  var panels = modal.querySelectorAll('.ng-panel');
  var introDone = false;
  function setTab(name){
    tabs.forEach(function(t){ t.classList.toggle('active', t.getAttribute('data-ng-tab') === name); });
    panels.forEach(function(p){ p.classList.toggle('active', p.getAttribute('data-ng-panel') === name); });
  }
  tabs.forEach(function(t){ t.addEventListener('click', function(){ setTab(t.getAttribute('data-ng-tab')); }); });
  function openNg(){
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if(pill) pill.hidden = true;
  }
  function closeNg(){
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if(pill && introDone) pill.hidden = false;
  }
  document.getElementById('ngClose').addEventListener('click', closeNg);
  modal.addEventListener('click', function(e){ if(e.target === modal) closeNg(); });
  // capture faza: provera se radi PRE nego što lightbox obradi Esc, da se zatvori samo gornji prozor
  document.addEventListener('keydown', function(e){
    if(e.key !== 'Escape' || !modal.classList.contains('open')) return;
    if(window.kapijaLightboxIsOpen && window.kapijaLightboxIsOpen()) return;
    closeNg();
  }, true);
  if(pill) pill.addEventListener('click', openNg);
  panels.forEach(function(panel){
    var thumbs = panel.querySelectorAll('.ng-thumb');
    thumbs.forEach(function(th, idx){
      th.addEventListener('click', function(){
        if(!window.kapijaOpenLightbox) return;
        var list = Array.prototype.map.call(thumbs, function(x){
          var c = x.querySelector('.ng-thumb-cap span');
          return { src: x.getAttribute('data-src'), cap: c ? c.textContent : '' };
        });
        window.kapijaOpenLightbox(list, idx);
      });
    });
  });
  var inq = document.getElementById('ngInquiry');
  if(inq) inq.addEventListener('click', function(){
    closeNg();
    var k = document.getElementById('kontakt');
    if(k) k.scrollIntoView({behavior:'smooth', block:'start'});
  });
  var seen = false;
  try{ seen = sessionStorage.getItem('ngSeen') === '1'; }catch(err){}
  function afterIntro(){
    setTimeout(function(){
      introDone = true;
      if(!seen){
        openNg();
        try{ sessionStorage.setItem('ngSeen', '1'); }catch(err){}
      } else if(pill){ pill.hidden = false; }
    }, 1900);
  }
  if(document.readyState === 'complete') afterIntro(); else window.addEventListener('load', afterIntro);
}, 'ng-popup');

/* ============ MENU TABS (Jelovnik / Pića / Vino) ============ */
safe(function(){
  var menuTabs = document.querySelectorAll('.menu-tab');
  var menuPanels = document.querySelectorAll('.menu-panel');
  if(!menuTabs.length) return;
  menuTabs.forEach(function(tab){
    tab.addEventListener('click', function(){
      menuTabs.forEach(function(t){ t.classList.remove('active'); });
      menuPanels.forEach(function(p){ p.classList.remove('active'); });
      tab.classList.add('active');
      var panel = document.getElementById('panel-' + tab.getAttribute('data-tab'));
      if(panel) panel.classList.add('active');
    });
  });
}, 'menu-tabs');

/* ============ RENDER MENU DATA (Jelovnik i Karta pića) ============ */
safe(function(){
  if(typeof JELOVNIK === 'undefined' || typeof PICA === 'undefined'){
    console.warn('Kapija Svrljiga: menu-data.js nije učitan — jelovnik i karta pića ostaju prazni.');
    return;
  }

  function priceFmt(n){
    try{ return n.toLocaleString('sr-RS') + ' RSD'; }
    catch(e){ return n + ' RSD'; }
  }

  function pick(obj, field, lang){
    if(lang && lang !== 'sr' && obj[field + '_' + lang]) return obj[field + '_' + lang];
    return obj[field];
  }

  function renderMenuSection(data, navId, catsId, lang){
    var nav = document.getElementById(navId);
    var cats = document.getElementById(catsId);
    if(!nav || !cats) return;
    // remember which subcategory was active, so switching language doesn't reset the view
    var prevActive = nav.querySelector('.subcat-btn.active');
    var prevKey = prevActive ? prevActive.getAttribute('data-key') : null;
    nav.innerHTML = '';
    cats.innerHTML = '';

    var keys = Object.keys(data);
    keys.forEach(function(key, i){
      var isActive = prevKey ? (key === prevKey) : (i === 0);
      var btn = document.createElement('button');
      btn.className = 'subcat-btn' + (isActive ? ' active' : '');
      btn.textContent = pick(data[key], 'label', lang);
      btn.setAttribute('data-key', key);
      btn.addEventListener('click', function(){
        nav.querySelectorAll('.subcat-btn').forEach(function(b){ b.classList.remove('active'); });
        cats.querySelectorAll('.menu-cat').forEach(function(c){ c.classList.remove('active'); });
        btn.classList.add('active');
        var el = document.getElementById(catsId + '-' + key);
        if(el) el.classList.add('active');
      });
      nav.appendChild(btn);

      var catDiv = document.createElement('div');
      catDiv.className = 'menu-cat' + (isActive ? ' active' : '');
      catDiv.id = catsId + '-' + key;

      data[key].groups.forEach(function(group){
        var h = document.createElement('h4');
        h.className = 'menu-cat-title';
        h.textContent = pick(group, 'title', lang);
        catDiv.appendChild(h);

        var itemsWrap = document.createElement('div');
        itemsWrap.className = 'menu-items';
        group.items.forEach(function(item){
          var row = document.createElement('div');
          row.className = 'menu-row';
          var itemName = pick(item, 'name', lang);
          var itemSub = pick(item, 'sub', lang);
          var nameHtml = '<span class="mi-name">' + itemName + (itemSub ? '<span class="mi-sub">' + itemSub + '</span>' : '') + '</span>';
          var priceHtml = '<span class="mi-price">' + priceFmt(item.price) + (item.gr ? '<span class="mi-gr">/ ' + item.gr + '</span>' : '') + '</span>';
          row.innerHTML = nameHtml + priceHtml;
          itemsWrap.appendChild(row);
        });
        catDiv.appendChild(itemsWrap);
      });

      cats.appendChild(catDiv);
    });
  }

  function doRenderMenu(){
    var lang = window.currentLang || 'sr';
    renderMenuSection(JELOVNIK, 'jelovnikNav', 'jelovnikCats', lang);
    renderMenuSection(PICA, 'picaNav', 'picaCats', lang);
    if(typeof VINA !== 'undefined') renderMenuSection(VINA, 'vinoNav', 'vinoCats', lang);
  }
  window.renderKapijaMenu = doRenderMenu;
  doRenderMenu();
}, 'menu-render');

/* ============ VIDEO MODAL (supports multiple trigger buttons) ============ */
safe(function(){
  var triggers = document.querySelectorAll('.video-trigger');
  var modal = document.getElementById('videoModal');
  var closeBtn = document.getElementById('videoClose');
  var player = document.getElementById('videoPlayer');
  var source = document.getElementById('videoSource');
  if(!triggers.length || !modal || !player || !source) return;

  function openVideo(src, poster){
    if(src && source.getAttribute('src') !== src){
      source.setAttribute('src', src);
      if(poster) player.setAttribute('poster', poster);
      player.load();
    }
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    player.play().catch(function(){});
  }
  function closeVideo(){
    modal.classList.remove('open');
    document.body.style.overflow = '';
    player.pause();
  }
  triggers.forEach(function(btn){
    btn.addEventListener('click', function(){
      openVideo(btn.getAttribute('data-video'), btn.getAttribute('data-poster'));
    });
  });
  if(closeBtn) closeBtn.addEventListener('click', closeVideo);
  modal.addEventListener('click', function(e){ if(e.target === modal) closeVideo(); });
  document.addEventListener('keydown', function(e){
    if(modal.classList.contains('open') && e.key === 'Escape') closeVideo();
  });
}, 'video-modal');

/* ============ CONTACT FORM -> mailto ============ */
safe(function(){
  var contactForm = document.getElementById('contactForm');
  if(!contactForm) return;
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    var val = function(id){ var el = document.getElementById(id); return el ? el.value : ''; };
    var name = val('cf-name'), phone = val('cf-phone'), email = val('cf-email'),
        subject = val('cf-subject'), msg = val('cf-msg');
    var body = 'Ime: ' + name + '\nTelefon: ' + phone + '\nEmail: ' + email + '\n\nPoruka:\n' + msg;
    var mailto = 'mailto:kapijasvrljiga@gmail.com?subject=' + encodeURIComponent('Upit sa sajta — ' + subject) + '&body=' + encodeURIComponent(body);
    window.location.href = mailto;
  });
}, 'contact-form');

/* ============ FOOTER YEAR ============ */
safe(function(){
  var y = document.getElementById('yearNow');
  if(y) y.textContent = new Date().getFullYear();
}, 'footer-year');

})();

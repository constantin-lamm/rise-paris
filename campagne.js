/* RISE · animations de la campagne
   1. titres en mots qui surgissent, texte tapé lettre à lettre, blocs déclenchés à l'écran ;
   2. « le film » : les 7 scènes de la vidéo de campagne, rejouées au rythme du défilement. */
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var d = document;
  function seg(t, a, b){ return Math.max(0, Math.min(1, (t - a) / (b - a))); }

  // Titres découpés en mots (les balises internes, comme .mark, sont gardées)
  function splitWords(el){
    var n = 0;
    (function walk(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(c){
        if (c.nodeType === 3) {
          var frag = d.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function(p){
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(d.createTextNode(p)); return; }
            var w = d.createElement('span'), wi = d.createElement('span');
            w.className = 'w'; wi.className = 'wi'; wi.style.setProperty('--i', n++);
            wi.textContent = p; w.appendChild(wi); frag.appendChild(w);
          });
          node.replaceChild(frag, c);
        } else if (c.nodeType === 1) { walk(c); }
      });
    })(el);
  }
  d.querySelectorAll('.page-hero h1').forEach(function(h){ h.classList.add('pop-words'); });
  d.querySelectorAll('.pop-words').forEach(function(h){
    splitWords(h);
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ h.classList.add('on'); }); });
  });

  // Titres de section : les mots glissent de côté avec un flou de vitesse ; les étiquettes s'ouvrent en volet
  var heads = [];
  d.querySelectorAll('main h2:not(.sr-only)').forEach(function(h){ if (!h.closest('.film')) { splitWords(h); h.classList.add('hs'); heads.push(h); } });
  d.querySelectorAll('main .eyebrow').forEach(function(e){ heads.push(e); });
  d.querySelectorAll('.chips').forEach(function(c){ Array.prototype.forEach.call(c.children, function(li, i){ li.style.setProperty('--i', i); }); });
  d.querySelectorAll('.ph-sun').forEach(function(sn){ requestAnimationFrame(function(){ sn.classList.add('on'); }); });

  // Texte tapé lettre à lettre (le texte entier reste lisible par les lecteurs d'écran)
  d.querySelectorAll('[data-type]').forEach(function(el){
    var txt = el.textContent, sr = d.createElement('span'), vis = d.createElement('span');
    sr.className = 'sr-only'; sr.textContent = txt; vis.setAttribute('aria-hidden', 'true');
    Array.prototype.forEach.call(txt, function(ch, i){
      var s = d.createElement('span'); s.className = 'ch'; s.style.setProperty('--i', i); s.textContent = ch; vis.appendChild(s);
    });
    el.textContent = ''; el.appendChild(sr); el.appendChild(vis); el.classList.add('typed');
  });

  // Blocs animés quand ils arrivent à l'écran
  var blocks = Array.prototype.slice.call(d.querySelectorAll('[data-anim]')).concat(heads);
  if (reduce || !('IntersectionObserver' in window)) { blocks.forEach(function(b){ b.classList.add('on'); }); }
  else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if (en.isIntersecting) { en.target.classList.add('on'); io.unobserve(en.target); } });
    }, {threshold: .3});
    blocks.forEach(function(b){ io.observe(b); });
  }

  /* ---------------------------------------------------------------------------
     LE FILM
     --------------------------------------------------------------------------- */
  var film = d.querySelector('.film');
  if (!film) return;
  var track = film.querySelector('.film-track'), stage = film.querySelector('.film-stage');
  var scenes = Array.prototype.slice.call(film.querySelectorAll('.sc'));
  var header = d.querySelector('header'), root = d.documentElement;
  var C = {blue:'#0063AF', sky:'#AACDEB', red:'#EA5167', pink:'#F7A1AD', yellow:'#FFF29E', green:'#A0D0A7', white:'#fff'};
  function v(el, k, val){ el.style.setProperty(k, val); }
  function each(list, fn){ Array.prototype.forEach.call(list, fn); }

  // Lettres de « pluridisciplinaire »
  var vEl = film.querySelector('.s4-v');
  if (vEl) {
    var word = vEl.textContent.trim(); vEl.textContent = '';
    Array.prototype.forEach.call(word, function(ch){ var s = d.createElement('span'); s.textContent = ch; vEl.appendChild(s); });
  }

  var UPD = {
    // 1. Le « 3 » glisse sur le bleu, zoome, change de couleur ; les mots s'écrivent puis passent en gras un à un
    sc1: function(s, t){
      s.setAttribute('data-s', t < .12 ? 0 : 1);
      v(s, '--slide', seg(t, 0, .12)); v(s, '--zoom', seg(t, .12, .2));
      var cols = [C.pink, C.blue, C.sky, C.red, C.yellow, C.green, C.pink];
      v(s, '--c3', cols[Math.min(6, Math.floor(seg(t, .2, .55) * 7))]);
      var b = t < .58 ? -1 : Math.min(4, Math.floor(seg(t, .58, .92) * 5));
      each(s.querySelectorAll('.kw'), function(w, k){ w.classList.toggle('v', t > .24 + k * .05); w.classList.toggle('b', k === b); });
    },
    // 2. Le texte pivote jusqu'à la verticale, « par classes », puis le soleil se lève
    sc2: function(s, t){
      v(s, '--bg2', t < .22 ? C.red : (t < .42 ? C.white : C.yellow));
      v(s, '--c2', t < .22 ? '#fff' : C.blue);
      v(s, '--rot', seg(t, 0, .42)); v(s, '--par', seg(t, .3, .42));
      v(s, '--up', seg(t, .5, .85)); v(s, '--sun', seg(t, .55, 1));
    },
    // 3. Le logo se monte en blanc, flashs de couleur, « C'est un centre de santé », passage en couleurs
    sc3: function(s, t){
      v(s, '--sunp', seg(t, .02, .08));
      each(s.querySelectorAll('.ray'), function(r, k){ v(r, '--rk', seg(t, .06 + k * .012, .1 + k * .012)); }); v(s, '--rst', Math.floor(seg(t, .1, .24) * 7) / 7); v(s, '--roof', seg(t, .24, .38));
      each(s.querySelectorAll('.lb-l'), function(l, k){ l.classList.toggle('v', t > .4 + k * .04); });
      v(s, '--grow', seg(t, .55, .6)); v(s, '--tg', t > .64 ? 1 : 0);
      var bg = t < .56 ? C.pink : t < .6 ? C.blue : t < .64 ? C.red : t < .69 ? C.yellow : t < .73 ? C.green : t < .9 ? C.sky : C.white;
      v(s, '--bg3', bg);
      each(s.querySelectorAll('.s3-lines span'), function(l, j){ v(l, '--l', seg(t, .74 + j * .04, .8 + j * .04)); v(l, '--dir', j % 2 ? 1 : -1); });
      s.classList.toggle('color', t >= .9);
      v(s, '--shrink', seg(t, .94, 1));
    },
    // 4. Volet vert, lettres qui arrivent en biais, lignes en escalier, puis tout se colore
    sc4: function(s, t){
      v(s, '--w', seg(t, 0, .14));
      var L = s.querySelectorAll('.s4-v span'), n = L.length, last = -1;
      each(L, function(l, i){ var on = t > .14 + i * .022; l.classList.toggle('v', on); if (on) last = i; l.classList.toggle('blk', t > .84 + i * .006); });
      each(L, function(l, i){ l.classList.toggle('arr', i === last && t < .14 + n * .022 + .02); });
      each(s.querySelectorAll('.s4-stairs span'), function(l, j){ v(l, '--j', j); v(l, '--l', seg(t, .56 + j * .05, .62 + j * .05)); l.classList.toggle('bl', t > .86 + j * .02); });
    },
    // 5. « D » rouge qui balaie, travelling « DE 3 À 25 », écran coupé « 3 à / 25 ans »
    sc5: function(s, t){
      v(s, '--dd', seg(t, 0, .12));
      v(s, '--bg5', t < .2 ? C.white : C.blue); v(s, '--wde', t < .2 ? C.red : '#fff');
      var tr = s.querySelector('.s5-track'), W = s.clientWidth;
      var p = seg(t, .1, .64), x0 = W * .55, x1 = -(tr.scrollWidth - W * .9);
      v(s, '--px', (x0 + (x1 - x0) * p).toFixed(1) + 'px');
      v(s, '--sa', seg(t, .64, .72)); v(s, '--sb', seg(t, .67, .75)); v(s, '--out', seg(t, .88, 1));
    },
    // 6. « RISE offre une prise en charge immédiate », lignes une à une, inversion des couleurs
    sc6: function(s, t){
      s.querySelector('.s6-l1').classList.toggle('v', t > .06);
      s.querySelector('.s6-l2').classList.toggle('v', t > .12);
      each(s.querySelectorAll('.s6-bot span'), function(l, j){ l.classList.toggle('v', t > .2 + j * .05); });
      s.classList.toggle('inv', t >= .58 && t < .7);
      v(s, '--out', seg(t, .82, 1));
    },
    // 7. Le panneau « Aidez-nous » monte, « à leur offrir la suite… » mot à mot
    sc7: function(s, t){
      v(s, '--in', seg(t, 0, .16));
      each(s.querySelectorAll('.s7-suite span'), function(w, k){ w.classList.toggle('v', t > .2 + k * .05); });
      v(s, '--bg7', (t >= .5 && t < .56) ? '#5E95C8' : C.blue);
    }
  };
  var REST = {sc1: .95, sc2: .46, sc3: .9, sc4: 1, sc5: .8, sc6: .5, sc7: 1};
  function key(s){ for (var k in UPD) if (s.classList.contains(k)) return k; }
  var lens = scenes.map(function(s){ return +s.getAttribute('data-len') || 1; });
  var total = lens.reduce(function(a, b){ return a + b; }, 0);

  if (reduce) {
    film.classList.add('static');
    scenes.forEach(function(s){ s.classList.add('on'); UPD[key(s)](s, REST[key(s)]); });
    return;
  }

  var stageH = 0, ticking = false, cur = -1;
  function layout(){
    var hh = header ? header.offsetHeight : 0;
    root.style.setProperty('--hh', hh + 'px');
    stageH = window.innerHeight - hh;
    track.style.height = Math.round(stageH * (total + 1)) + 'px';
  }
  function frame(){
    ticking = false;
    var hh = header ? header.offsetHeight : 0;
    if (Math.abs(window.innerHeight - hh - stageH) > 2) layout();
    var r = track.getBoundingClientRect(), dist = r.height - stageH;
    var y = Math.max(0, Math.min(dist, hh - r.top)), P = dist > 0 ? y / dist * total : 0;
    stage.style.setProperty('--fp', (P / total).toFixed(4));
    var acc = 0, idx = scenes.length - 1, t = 1;
    for (var i = 0; i < scenes.length; i++) { if (P < acc + lens[i] || i === scenes.length - 1) { idx = i; t = Math.min(1, (P - acc) / lens[i]); break; } acc += lens[i]; }
    if (idx !== cur) { scenes.forEach(function(s, i){ s.classList.toggle('on', i === idx); }); cur = idx; }
    var s = scenes[idx]; UPD[key(s)](s, t);
  }
  function req(){ if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  layout(); frame();
  window.addEventListener('scroll', req, {passive: true});
  window.addEventListener('resize', function(){ layout(); req(); });
})();

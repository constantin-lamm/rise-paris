/* RISE · animations de la campagne (mots qui surgissent, texte tapé, lettres qui tombent,
   blocs qui s'animent à l'arrivée à l'écran, chiffres « de 3 à 25 » liés au défilement). */
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var d = document;

  // Découpe un titre en mots (en gardant les balises internes, ex. .mark)
  function splitWords(el){
    var n = 0;
    (function walk(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(c){
        if (c.nodeType === 3) {
          var parts = c.textContent.split(/(\s+)/), frag = d.createDocumentFragment();
          parts.forEach(function(p){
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
  d.querySelectorAll('.page-hero h1, .give-hero h1').forEach(function(h){ h.classList.add('pop-words'); });
  d.querySelectorAll('.pop-words').forEach(function(h){
    splitWords(h);
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ h.classList.add('on'); }); });
  });

  // Texte tapé lettre à lettre (le texte complet reste lisible par les lecteurs d'écran)
  d.querySelectorAll('[data-type]').forEach(function(el){
    var txt = el.textContent, sr = d.createElement('span'), vis = d.createElement('span');
    sr.className = 'sr-only'; sr.textContent = txt;
    vis.setAttribute('aria-hidden', 'true');
    Array.prototype.forEach.call(txt, function(ch, i){
      var s = d.createElement('span'); s.className = 'ch'; s.style.setProperty('--i', i);
      s.textContent = ch; vis.appendChild(s);
    });
    el.textContent = ''; el.appendChild(sr); el.appendChild(vis); el.classList.add('typed');
  });

  // Lettres empilées à la verticale (« PLURIDISCIPLINAIRE »)
  d.querySelectorAll('[data-vtype]').forEach(function(el){
    var txt = el.textContent.trim(); el.textContent = '';
    Array.prototype.forEach.call(txt, function(ch, i){
      var s = d.createElement('span'); s.style.setProperty('--i', i); s.textContent = ch; el.appendChild(s);
    });
    el.setAttribute('data-n', txt.length);
  });

  // Déclenche les blocs animés quand ils arrivent à l'écran
  function start(el){
    el.classList.add('on');
    var v = el.querySelector('[data-vtype]');
    if (v) setTimeout(function(){ el.classList.add('on2'); }, reduce ? 0 : 65 * (+v.getAttribute('data-n') || 10) + 2100);
  }
  var blocks = d.querySelectorAll('[data-anim]');
  if (reduce || !('IntersectionObserver' in window)) { blocks.forEach(start); }
  else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if (en.isIntersecting) { start(en.target); io.unobserve(en.target); } });
    }, {threshold: .3});
    blocks.forEach(function(b){ io.observe(b); });
  }

  // « De 3 à 25 ans » : les chiffres glissent avec le défilement
  var strip = d.querySelector('.s325'), track = strip && strip.querySelector('.s325-track');
  if (strip && track && !reduce) {
    var ticking = false;
    function move(){
      var r = strip.getBoundingClientRect(), vh = window.innerHeight;
      var p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      var dist = Math.max(0, track.scrollWidth - strip.clientWidth);
      track.style.transform = 'translate3d(' + (-p * dist).toFixed(1) + 'px,0,0)';
      ticking = false;
    }
    window.addEventListener('scroll', function(){ if (!ticking) { ticking = true; requestAnimationFrame(move); } }, {passive: true});
    window.addEventListener('resize', move);
    move();
  }
})();

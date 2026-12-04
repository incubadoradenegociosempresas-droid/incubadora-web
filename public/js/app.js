/* Incubadora de Negocios — sitio multipágina */
(function(){
  'use strict';

  // Menú móvil
  var hamb = document.getElementById('hamb'), menu = document.getElementById('menu');
  if (hamb && menu) hamb.addEventListener('click', function(){ menu.classList.toggle('open'); });

  // Contadores animados
  function animarContadores(){
    document.querySelectorAll('.counter').forEach(function(c){
      var meta = parseInt(c.dataset.count || '0', 10);
      var pre = c.dataset.prefix || '', suf = c.dataset.suffix || '';
      var ini = performance.now(), dur = 1400;
      (function paso(ahora){
        var t = Math.min((ahora - ini) / dur, 1);
        c.textContent = pre + Math.round(meta * (1 - Math.pow(1 - t, 3))) + suf;
        if (t < 1) requestAnimationFrame(paso);
      })(ini);
    });
  }
  if (document.querySelector('.counter')) {
    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function(e){
        if (e[0].isIntersecting) { animarContadores(); obs.disconnect(); }
      }, { threshold: .3 });
      obs.observe(document.querySelector('.counter'));
    } else { animarContadores(); }
  }

  // Tarjetas de servicio desplegables
  document.querySelectorAll('.service-card').forEach(function(card){
    function alternar(e){
      if (e && e.target.closest('a')) return;
      var abierta = card.classList.contains('open');
      document.querySelectorAll('.service-card.open').forEach(function(c){
        c.classList.remove('open'); c.setAttribute('aria-expanded','false');
      });
      if (!abierta) { card.classList.add('open'); card.setAttribute('aria-expanded','true'); }
    }
    card.addEventListener('click', alternar);
    card.addEventListener('keydown', function(e){
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); alternar(); }
    });
  });

  // Galería ampliada
  var lb = document.getElementById('lightbox'), li = document.getElementById('lightImg');
  if (lb && li) {
    document.querySelectorAll('.gallery-grid img').forEach(function(img){
      img.addEventListener('click', function(){ li.src = img.src; lb.style.display = 'flex'; });
    });
    var cerrar = document.getElementById('closeLight');
    if (cerrar) cerrar.addEventListener('click', function(){ lb.style.display = 'none'; });
    lb.addEventListener('click', function(e){ if (e.target.id === 'lightbox') lb.style.display = 'none'; });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') lb.style.display = 'none'; });
  }

  // Botones de plan: llevan al panel con el plan preseleccionado
  document.querySelectorAll('.wa-btn[data-plan]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var plan = this.getAttribute('data-plan');
      if (typeof fbq !== 'undefined') fbq('track','Lead',{ content_name: 'agente_wa_' + plan });
      var textos = {
        manual: 'Hola, quiero el MANUAL para automatizar mi WhatsApp ($950 pago unico)',
        basico: 'Hola, me interesa el plan BASICO del agente de WhatsApp con IA',
        pro: 'Hola, me interesa el plan PRO del agente de WhatsApp con IA',
        empresarial: 'Hola, me interesa el plan EMPRESARIAL del agente de WhatsApp con IA'
      };
      window.open('https://wa.me/524772732496?text=' + encodeURIComponent(
        textos[plan] || 'Hola, quiero informacion del agente de WhatsApp con IA'), '_blank');
    });
  });

  // El panel de cliente vive en un iframe: ajusta su altura
  window.addEventListener('message', function(e){
    if (e.data && e.data.tipo === 'saasAltura') {
      var f = document.getElementById('panelFrame');
      if (f && e.data.alto > 400) f.style.height = e.data.alto + 'px';
    }
  });

  // Si llega ?plan=X a panel.html, se lo pasa al iframe
  var frame = document.getElementById('panelFrame');
  if (frame) {
    var plan = new URLSearchParams(location.search).get('plan');
    if (plan) frame.src = 'saas-panel.html?plan=' + encodeURIComponent(plan);
  }
})();

// Portal de Cliente - Funcionalidad de Login
function loginPortal() {
  const usuario = document.getElementById('usuario-login').value;
  const contrasena = document.getElementById('contraseña-login').value;
  const errorMsg = document.getElementById('login-error');

  if (!usuario || !contrasena) {
    errorMsg.textContent = 'Completa usuario y contraseña';
    errorMsg.style.display = 'block';
    return;
  }

  // Aquí iría validación con backend
  // Por ahora, solo cambiar display
  const loginDiv = document.getElementById('portal-login');
  const contentDiv = document.getElementById('portal-content');

  if (loginDiv && contentDiv) {
    loginDiv.style.display = 'none';
    contentDiv.style.display = 'block';
  }
}

function logoutPortal() {
  const loginDiv = document.getElementById('portal-login');
  const contentDiv = document.getElementById('portal-content');

  if (loginDiv && contentDiv) {
    loginDiv.style.display = 'block';
    contentDiv.style.display = 'none';
  }

  document.getElementById('usuario-login').value = '';
  document.getElementById('contraseña-login').value = '';
}

// Analytics básico
document.addEventListener('DOMContentLoaded', function() {
  // Rastrear clics en CTAs
  const ctas = document.querySelectorAll('.btn-primary, .cta a');
  ctas.forEach(cta => {
    cta.addEventListener('click', function() {
      if (window.gtag) {
        gtag('event', 'cta_click', {
          'text': this.textContent,
          'href': this.href
        });
      }
    });
  });
});

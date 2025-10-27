(function(){
  'use strict';

  // Basic interaction: log clicks on primary Sign In
  const primaryBtn = document.getElementById('el-54-668');
  if (primaryBtn) {
    primaryBtn.addEventListener('click', () => {
      console.log('Primary Sign In clicked');
    });
  }

  // Make "Forgot Password?" focusable
  const forgot = document.getElementById('el-12-94');
  if (forgot) {
    forgot.setAttribute('tabindex', '0');
    forgot.setAttribute('role', 'link');
    forgot.addEventListener('click', () => console.log('Forgot Password? clicked'));
    forgot.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        console.log('Forgot Password? activated via keyboard');
      }
    });
  }
})();

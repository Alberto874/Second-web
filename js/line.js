document.addEventListener('DOMContentLoaded', function () {
  const line = document.querySelector('.animated-line');
  if (!line) return;

  const themeMap = {
    'theme-default': 'linear-gradient(90deg,#ff6ec4,#7873f5)',
    'theme-ocean': 'linear-gradient(90deg,#1e90ff,#2ed573)',
    'theme-sunset': 'linear-gradient(90deg,#ff9a3c,#ff4757)',
    'theme-mono': 'linear-gradient(90deg,#999,#222)'
  };

  function applyTheme(id) {
    const g = themeMap[id] || themeMap['theme-default'];
    line.style.background = g;
  }


  document.querySelectorAll('input[name="line-theme"]').forEach(function (input) {
    input.addEventListener('change', function () {
      if (input.checked) applyTheme(input.id);
    });

    const lbl = document.querySelector('label[for="' + input.id + '"]');
    if (lbl) lbl.addEventListener('click', function () { applyTheme(input.id); });
  });


  const init = document.querySelector('input[name="line-theme"]:checked');
  if (init) applyTheme(init.id);
});

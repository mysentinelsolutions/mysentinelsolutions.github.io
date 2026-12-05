/* Bouton « Partager » : n'apparaît que si le navigateur sait partager ou copier.
   La page fonctionne entièrement sans ce script. */
(function () {
  var btns = document.querySelectorAll('[data-share]');
  if (!btns.length) return;
  var canShare = !!navigator.share;
  var canCopy = !!(navigator.clipboard && navigator.clipboard.writeText);
  if (!canShare && !canCopy) return;
  btns.forEach(function (btn) {
    btn.classList.add('on');
    var label = btn.innerHTML;
    btn.addEventListener('click', function () {
      var data = { title: document.title, url: location.href };
      if (canShare) {
        navigator.share(data).catch(function () {});
      } else {
        navigator.clipboard.writeText(data.url).then(function () {
          btn.textContent = '✅ Lien copié';
          setTimeout(function () { btn.innerHTML = label; }, 2000);
        });
      }
    });
  });
})();

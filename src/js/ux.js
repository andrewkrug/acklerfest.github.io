// Page UX helpers: highlight the current section in the quick nav, and show the floating
// pre-register button on phones once the hero's own button has scrolled out of view.
(function () {
  if (!('IntersectionObserver' in window)) return;

  var links = {};
  document.querySelectorAll('.quick-nav a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  var current = null;
  var sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var link = links[e.target.id];
      if (!link || link === current || link.classList.contains('nav-rsvp')) return;
      if (current) { current.classList.remove('is-current'); current.removeAttribute('aria-current'); }
      link.classList.add('is-current'); link.setAttribute('aria-current', 'true'); current = link;
      // keep the active pill visible in the horizontally scrolling bar
      if (link.scrollIntoView) link.scrollIntoView({ block: 'nearest', inline: 'center' });
    });
  }, { rootMargin: '-20% 0px -65% 0px' });
  Object.keys(links).forEach(function (id) { var el = document.getElementById(id); if (el) sectionObserver.observe(el); });

  var cta = document.getElementById('sticky-cta');
  var hero = document.getElementById('hero-cta');
  var rsvp = document.getElementById('rsvp');
  if (!cta || !hero) return;
  var heroVisible = true, rsvpVisible = false;
  function update() { cta.classList.toggle('is-visible', !heroVisible && !rsvpVisible); }
  new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; update(); }).observe(hero);
  if (rsvp) new IntersectionObserver(function (e) { rsvpVisible = e[0].isIntersecting; update(); }).observe(rsvp);
})();

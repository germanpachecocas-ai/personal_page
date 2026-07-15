(function () {
  const routes = {
    '/': HomePage,
    '/experiencia': ExperiencePage,
    '/educacion': EducationPage,
    '/habilidades': SkillsPage,
    '/contacto': ContactPage,
    '/404': NotFoundPage,
  };

  const app = document.getElementById('app');
  const router = new SPARouter(routes, app);

  /* Mobile nav toggle */
  const toggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  /* Close nav on link click */
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* Close nav on outside click */
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#navbar')) {
      navLinks.classList.remove('open');
    }
  });
})();

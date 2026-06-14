class SPARouter {
  constructor(routes, outlet) {
    this.routes = routes;
    this.outlet = outlet;
    this.currentRoute = null;
    window.addEventListener('hashchange', () => this.resolve());
    window.addEventListener('load', () => this.resolve());
  }

  resolve() {
    const hash = window.location.hash.slice(1) || '/';
    const route = this.routes[hash] || this.routes['/404'];
    if (this.currentRoute === hash) return;
    this.currentRoute = hash;
    this.outlet.innerHTML = '';
    this.outlet.appendChild(route());
    this.updateActiveLink(hash);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  updateActiveLink(hash) {
    document.querySelectorAll('.nav-link').forEach(link => {
      const route = link.dataset.route;
      link.classList.toggle('active', route === hash || (hash === '/' && route === '/'));
    });
  }

  navigate(path) {
    window.location.hash = path;
  }
}

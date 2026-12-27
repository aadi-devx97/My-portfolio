let activeObserver: IntersectionObserver | null = null;
let scrollAbort: AbortController | null = null;

export function initCurrentSection() {
  activeObserver?.disconnect();
  activeObserver = null;
  scrollAbort?.abort();
  scrollAbort = new AbortController();

  const sectionIds = ['work', 'about', 'services', 'contact'];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null);

  const navLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('[data-section-link]')
  );

  function setActive(activeId: string | null) {
    navLinks.forEach((link) => {
      const target = link.dataset.sectionLink;
      if (target === activeId) {
        link.setAttribute('aria-current', 'location');
        link.dataset.active = 'true';
      } else {
        link.removeAttribute('aria-current');
        delete link.dataset.active;
      }
    });
  }

  if (sections.length === 0) {
    setActive(null);
    return;
  }

  const visibleSections = new Set<string>();

  function isAtBottom() {
    return (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 48
    );
  }

  function updateActive() {
    if (isAtBottom()) {
      setActive('contact');
      return;
    }
    const firstVisible = sectionIds.find((id) => visibleSections.has(id)) ?? null;
    setActive(firstVisible);
  }

  if ('IntersectionObserver' in window) {
    activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            visibleSections.add(id);
          } else {
            visibleSections.delete(id);
          }
        });
        updateActive();
      },
      {
        rootMargin: '-18% 0px -55% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => activeObserver?.observe(section));
  }

  window.addEventListener('scroll', updateActive, {
    passive: true,
    signal: scrollAbort.signal,
  });
}

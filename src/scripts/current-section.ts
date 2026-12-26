let activeObserver: IntersectionObserver | null = null;

export function initCurrentSection() {
  activeObserver?.disconnect();
  activeObserver = null;

  const sectionIds = ['work', 'about', 'contact'];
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

  if (!('IntersectionObserver' in window)) {
    return;
  }

  const visibleSections = new Set<string>();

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

      const firstVisible = sectionIds.find((id) => visibleSections.has(id)) ?? null;
      setActive(firstVisible);
    },
    {
      rootMargin: '-18% 0px -55% 0px',
      threshold: 0,
    }
  );

  sections.forEach((section) => activeObserver?.observe(section));
}

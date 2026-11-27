(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#navigation');
  menuButton.hidden = false;
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  };
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('is-open', !isOpen);
  });
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', closeMenu);

  const controls = document.querySelector('.publication-controls');
  if (!controls) return;
  const search = document.querySelector('#publication-search');
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const publications = [...document.querySelectorAll('.publication')];
  const count = document.querySelector('#publication-count');
  const emptyState = document.querySelector('.empty-state');
  let selectedType = 'all';
  const normalise = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const searchableText = publications.map(item => normalise(item.textContent));
  const applyFilters = () => {
    const query = normalise(search.value.trim());
    let visibleCount = 0;
    publications.forEach((item, index) => {
      const matches = (selectedType === 'all' || item.dataset.type === selectedType)
        && searchableText[index].includes(query);
      item.hidden = !matches;
      if (matches) visibleCount += 1;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === selectedType)));
    count.textContent = `${visibleCount} of ${publications.length} selected publications`;
    emptyState.hidden = visibleCount !== 0;
  };
  controls.hidden = false;
  count.hidden = false;
  buttons.forEach(button => button.addEventListener('click', () => {
    selectedType = button.dataset.filter;
    applyFilters();
  }));
  search.addEventListener('input', applyFilters);
  document.querySelector('#reset-publications').addEventListener('click', () => {
    selectedType = 'all';
    search.value = '';
    applyFilters();
    search.focus();
  });
  applyFilters();
})();

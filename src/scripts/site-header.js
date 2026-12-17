// Site header navigation (new design).
//
// Chooses between two layouts of the same navigation list:
//   Wide:   links sit inline in the header row. "How we help" opens a dropdown popover.
//   Narrow: links sit in a popover opened by the Menu button. "How we help" expands in place.
//
// The layout depends on whether everything fits on one row, measured live, so
// longer labels, translations or enlarged text switch it automatically.
// Follows the Modern Web Guidance "navbar" pattern.
//
// Without popover support (older browsers) the script does nothing and the
// stylesheet shows every link inline, so navigation always works.

(() => {
  const header = document.querySelector('.site-header');
  if (!header || !Object.hasOwn(HTMLElement.prototype, 'popover')) return;

  const row = header.querySelector('.site-header__inner');
  const menu = header.querySelector('#site-menu');
  const groups = Array.from(header.querySelectorAll('.site-nav__group'), (group) => ({
    group,
    button: group.querySelector('.site-nav__group-button'),
    submenu: group.querySelector('.site-nav__submenu'),
  }));

  const canAnchor = CSS.supports('position-area', 'block-end');
  let measuredWidth = 0;

  /* ---------------------------------------------------------------------- */
  /* Layout                                                                 */
  /* ---------------------------------------------------------------------- */

  function chooseLayout() {
    const width = row.clientWidth;
    const isWide = header.classList.contains('is-wide');

    // While collapsed, only re-measure when the row has grown. Measuring on
    // every shrink would flip the layout back and forth.
    if (!isWide && width <= measuredWidth) return;
    measuredWidth = width;

    const menuWasOpen = menu.matches(':popover-open');

    // Show everything inline (without animation) and check whether it overflows
    header.classList.add('is-measuring', 'is-wide');
    menu.removeAttribute('popover');
    const fits = row.scrollWidth <= row.clientWidth;

    header.classList.toggle('is-wide', fits);
    if (!fits) {
      menu.setAttribute('popover', 'auto');
      if (menuWasOpen) menu.showPopover();
    }
    groups.forEach((entry) => setGroupLayout(entry, fits));

    requestAnimationFrame(() => header.classList.remove('is-measuring'));
  }

  /* ---------------------------------------------------------------------- */
  /* "How we help" group                                                    */
  /* ---------------------------------------------------------------------- */

  function setGroupLayout({ button, submenu }, wide) {
    // Wide: a popover the button opens natively. Narrow: a list the button shows and hides.
    if (wide) submenu.setAttribute('popover', 'auto');
    else submenu.removeAttribute('popover');
    submenu.hidden = !wide;
    button.setAttribute('aria-expanded', 'false');
  }

  groups.forEach(({ group, button, submenu }) => {
    // Narrow layout: expand and collapse in place
    button.addEventListener('click', () => {
      if (submenu.hasAttribute('popover')) return; // wide: the browser handles it
      const open = submenu.hidden;
      submenu.hidden = !open;
      button.setAttribute('aria-expanded', String(open));
    });

    // Wide layout: keep aria-expanded in step with the popover, and place it
    // under its button in browsers without CSS anchor positioning
    submenu.addEventListener('toggle', (event) => {
      if (!submenu.hasAttribute('popover')) return;
      button.setAttribute('aria-expanded', String(event.newState === 'open'));
      if (event.newState === 'open' && !canAnchor) placeBelow(button, submenu);
    });

    // Close the dropdown when keyboard focus leaves the group
    group.addEventListener('focusout', (event) => {
      if (event.relatedTarget && !group.contains(event.relatedTarget) && submenu.matches(':popover-open')) {
        submenu.hidePopover();
      }
    });
  });

  /** Fallback positioning: below the button, kept inside the viewport */
  function placeBelow(button, submenu) {
    const anchor = button.getBoundingClientRect();
    const size = submenu.getBoundingClientRect();
    let top = anchor.bottom + 8;
    if (top + size.height > innerHeight) top = Math.max(0, anchor.top - size.height - 8);
    const left = Math.min(Math.max(0, anchor.left), innerWidth - size.width);
    submenu.style.top = `${top}px`;
    submenu.style.left = `${left}px`;
  }

  /* ---------------------------------------------------------------------- */
  /* Start                                                                  */
  /* ---------------------------------------------------------------------- */

  // Re-check when the header or the list changes size (window resize, font load, zoom)
  const observer = new ResizeObserver(chooseLayout);
  observer.observe(header);
  observer.observe(menu);
  chooseLayout();
})();

// Human / Machine toggle (see src/components/ViewToggle.astro).
//
// Shows the pill, swaps the page between its designed view and its Markdown
// view, and remembers the choice in localStorage so later pages open the same
// way. The Markdown is fetched once, the first time Machine is chosen.

const STORAGE_KEY = 'dls-view';
const root = document.documentElement;
const toggle = document.querySelector('.view-toggle');
const output = document.querySelector('.machine-view__text');

/** Remember the choice; ignore browsers that block storage (private modes). */
function saveChoice(view) {
  try {
    localStorage.setItem(STORAGE_KEY, view);
  } catch {
    /* The toggle still works for this page; it just will not be remembered */
  }
}

let markdownLoaded = false;

/** Fetch this page's Markdown into the machine view, once. */
async function loadMarkdown() {
  if (markdownLoaded) return;
  try {
    const response = await fetch(toggle.dataset.markdown);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    output.textContent = await response.text();
    markdownLoaded = true;
  } catch {
    output.textContent = `The Markdown version could not be loaded. Open ${toggle.dataset.markdown} directly, or switch back to Human.`;
  }
}

/** Show one view. `machine` hides the designed page and shows the Markdown. */
function showView(view) {
  if (view === 'machine') {
    root.dataset.view = 'machine';
    loadMarkdown();
  } else {
    delete root.dataset.view;
  }
}

if (toggle && output) {
  const initial = root.dataset.view === 'machine' ? 'machine' : 'human';
  toggle.querySelector(`input[value="${initial}"]`).checked = true;
  if (initial === 'machine') loadMarkdown();

  toggle.addEventListener('change', (event) => {
    const view = event.target.value;
    showView(view);
    saveChoice(view);
    // Start the chosen view from the top, as Cloudflare does
    window.scrollTo({ top: 0, behavior: 'instant' });
  });

  toggle.hidden = false;
}

// Generated. Conveniences only: the page is complete without this file.
'use strict';

// Copy buttons are added to a swatch's value boxes the first time they are opened.
function addCopyButton(box) {
  const code = box.querySelector('code');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'button copy';
  button.textContent = 'Copy';
  button.setAttribute('aria-label', 'Copy ' + box.querySelector('pre').getAttribute('aria-label'));
  let timer;
  button.addEventListener('click', async () => {
    let message = 'Copied';
    try {
      // the values without the altitude column
      await navigator.clipboard.writeText(code.textContent.replace(/^.* ft {2}/gm, ''));
    } catch {
      getSelection().selectAllChildren(code);
      message = 'Selected';
    }
    button.textContent = message;
    status.textContent = message === 'Copied' ? 'Copied' : 'Copy failed. The values are selected.';
    clearTimeout(timer);
    timer = setTimeout(() => {
      button.textContent = 'Copy';
      status.textContent = '';
    }, 2000);
  });
  box.querySelector('figcaption').append(button);
}
for (const values of document.querySelectorAll('.values')) {
  values.addEventListener('toggle', () => values.querySelectorAll('.code').forEach(addCopyButton), { once: true });
}

// "Color-blind friendly only". The stylesheet does the hiding; this shows the control and announces the result.
const filter = document.querySelector('.filter');
if (filter) {
  const only = filter.querySelector('input');
  const result = filter.querySelector('[role="status"]');
  const total = document.querySelectorAll('.swatch').length;
  const friendly = document.querySelectorAll('.swatch[data-cvd]').length;
  const announce = () => {
    result.textContent = only.checked ? `Showing ${friendly} of ${total} swatches` : `Showing all ${total} swatches`;
  };
  only.addEventListener('change', announce);
  // A link to something the filter is hiding turns the filter off, so the link still goes there.
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    const target = link && document.getElementById(link.hash.slice(1));
    if (only.checked && target && !target.getClientRects().length) {
      only.checked = false;
      announce();
    }
  });
  filter.hidden = false;
}

// One announcer for screen readers, shared by every copy button.
const status = document.createElement('p');
status.className = 'sr-only';
status.setAttribute('role', 'status');
document.body.append(status);

// A screenshot that fails to load says so, and stops being a link to an error page.
function drop(image) {
  const link = image.closest('.shot');
  link.removeAttribute('href');
  link.removeAttribute('aria-label');
  link.setAttribute('aria-hidden', 'true');
  const note = document.createElement('span');
  note.className = 'shot-missing';
  note.textContent = 'Screenshot unavailable';
  image.replaceWith(note);
}
for (const image of document.querySelectorAll('.shot img')) {
  if (image.complete && image.naturalWidth === 0) drop(image); // failed before this script ran
  else image.addEventListener('error', () => drop(image), { once: true });
}

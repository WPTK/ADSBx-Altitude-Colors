// Generated. Conveniences only: the page is complete without this file.
'use strict';

// A copy button on every code box.
for (const box of document.querySelectorAll('.code')) {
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
      await navigator.clipboard.writeText(code.textContent);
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

// One announcer for screen readers, shared by every copy button.
const status = document.createElement('p');
status.className = 'sr-only';
status.setAttribute('role', 'status');
document.body.append(status);

// A screenshot that is not there yet should not be a link to an error page.
function drop(image) {
  const link = image.closest('.shot');
  link.removeAttribute('href');
  link.removeAttribute('aria-label');
  link.setAttribute('aria-hidden', 'true');
  image.remove();
}
for (const image of document.querySelectorAll('.shot img')) {
  if (image.complete && image.naturalWidth === 0) drop(image); // failed before this script ran
  else image.addEventListener('error', () => drop(image), { once: true });
}

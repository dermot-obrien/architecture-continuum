// SPDX-FileCopyrightText: 2026 Dermot O'Brien
// SPDX-License-Identifier: Apache-2.0
//
// A click on any picture in a page opens it full screen. A click anywhere, or Escape, closes it.
// Each picture is also reached with Tab and opened with Enter or Space.
let dialog;
const PICTURE = '.markdown img';
const zooms = (el) => el instanceof HTMLImageElement && el.matches(PICTURE) && !el.closest('a');

function open(img) {
  if (!dialog) {
    dialog = document.createElement('dialog');
    dialog.className = 'zoom';
    dialog.addEventListener('click', () => dialog.close());
    document.body.append(dialog);
  }
  const big = document.createElement('img');
  big.src = img.currentSrc || img.src;
  big.alt = img.alt;
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = 'Close';
  dialog.setAttribute('aria-label', img.alt || 'Picture');
  dialog.replaceChildren(big, close);
  dialog.showModal();
}

if (typeof document !== 'undefined') {
  document.addEventListener('click', (e) => { if (zooms(e.target)) open(e.target); });
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && zooms(e.target)) { e.preventDefault(); open(e.target); }
  });
}

export function onRouteDidUpdate() {
  if (dialog?.open) dialog.close();
  for (const img of document.querySelectorAll(PICTURE)) {
    if (!zooms(img)) continue;
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', `${img.alt || 'Picture'}. Open full screen`);
    img.title = 'Click to open full screen';
  }
}

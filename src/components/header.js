// Header used on additional application screens

import { ICONS } from './icons.js';

export function renderHeader(title, backPath = '/') {
  return /*html*/ `
    <header class="screen-header">

      <!-- Returns the user to the previous application screen -->
      <a
        href="#${backPath}"
        class="back-button"
        aria-label="Back"
      >
        ${ICONS.back}
      </a>

      <span class="header-title">
        ${title}
      </span>

    </header>
  `;
}
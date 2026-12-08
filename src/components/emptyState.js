// Reusable message displayed when there is no content to show

import './emptyState.css';
import { ICONS } from './icons.js';

export function renderEmptyState({
  title,
  message,
  icon = ICONS.film,
}) {
  return /*html*/ `
    <div class="empty-state">

      <span class="empty-state-icon">
        ${icon}
      </span>

      <h2 class="empty-state-title">
        ${title}
      </h2>

      <p class="secondary-text empty-state-message">
        ${message}
      </p>

    </div>
  `;
}
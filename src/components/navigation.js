// Bottom navigation used to switch between the main application screens

import { ICONS } from './icons.js';

// Main sections displayed in the bottom navigation
const TABS = [
  {
    label: 'Quiz',
    path: '/',
    icon: ICONS.quiz,
  },
  {
    label: 'Explore',
    path: '/explore',
    icon: ICONS.search,
  },
  {
    label: 'Profile',
    path: '/profile',
    icon: ICONS.profile,
  },
];

export function renderNavigation(currentPath) {
  return `
    <nav class="tab-bar" aria-label="Main navigation">

      ${TABS.map((tab) => {
        // Highlights the currently active navigation tab
        const isActive = currentPath === tab.path;

        return `
          <a
            href="#${tab.path}"
            class="tab-item ${isActive ? 'active' : ''}"
            ${isActive ? 'aria-current="page"' : ''}
          >
            <span class="tab-icon">
              ${tab.icon}
            </span>

            <span class="tab-label">
              ${tab.label}
            </span>
          </a>
        `;
      }).join('')}

    </nav>
  `;
}
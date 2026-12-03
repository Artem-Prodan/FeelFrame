// Handles navigation between application screens using URL hashes

import { renderHome } from './pages/home.js';
import { renderExplore } from './pages/explore.js';
import { renderProfile } from './pages/profile.js';
import { renderMood } from './pages/mood.js';
import { renderNavigation } from './components/navigation.js';

// Main application routes and their corresponding screens
const ROUTES = {
  '/': {
    render: renderHome,
    showNavigation: true,
    title: 'Quiz',
  },

  '/explore': {
    render: renderExplore,
    showNavigation: true,
    title: 'Explore',
  },

  '/profile': {
    render: renderProfile,
    showNavigation: true,
    title: 'Profile',
  },

  '/quiz/mood': {
    render: renderMood,
    showNavigation: false,
    title: 'Mood',
  },
};

// Returns the current route from the URL hash
export function getCurrentPath() {
  return window.location.hash.slice(1) || '/';
}

// Displays the screen associated with the current route
function renderRoute(app) {
  const currentPath = getCurrentPath();

  // Returns to the home screen if the requested route does not exist
  if (!Object.hasOwn(ROUTES, currentPath)) {
    window.location.replace('#/');
    return;
  }

  const route = ROUTES[currentPath];

  // Displays navigation only on the main application screens
  app.innerHTML = /*html*/`
    <div class="app-layout ${route.showNavigation ? 'with-navigation' : ''}">

      <div class="app-content">
        ${route.render()}
      </div>

      ${route.showNavigation ? renderNavigation(currentPath) : ''}

    </div>
  `;

  // Updates the browser tab title
  document.title = `Feel Frame — ${route.title}`;

  // Returns the user to the top when opening another screen
  window.scrollTo(0, 0);
}

// Initializes navigation and listens for route changes
export function initRouter(app) {
  window.addEventListener('hashchange', () => {
    renderRoute(app);
  });

  // Displays the initial screen when the application starts
  renderRoute(app);
}
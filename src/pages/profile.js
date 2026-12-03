// Profile screen where users will manage their information and watchlist

import { ICONS } from '../components/icons.js';

export function renderProfile() {
  return /*html*/`
    <main class="screen profile-screen">

      <h1 class="screen-title centered-title">
        Profile
      </h1>

      <!-- Default username until profile storage is implemented -->
      <h2 class="profile-username">
        DemoUser
      </h2>

      <!-- Profile information and saved movie counter -->
      <div class="card profile-info">

        <div class="profile-avatar">
          ${ICONS.profile}
        </div>

        <div class="saved-info">

          <span class="saved-number">
            0
          </span>

          <span class="secondary-text">
            saved movies
          </span>

        </div>

      </div>

      <!-- User's saved movies -->
      <section class="watchlist">

        <h2 class="watchlist-title">
          Watchlist
        </h2>

        <p class="secondary-text">
          No saved movies yet.
        </p>

      </section>

    </main>
  `;
}
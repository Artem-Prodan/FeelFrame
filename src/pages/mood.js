// First quiz screen where users will choose their current mood

import { ICONS } from '../components/icons.js';

export function renderMood() {
  return /*html*/`
    <main class="screen quiz-screen">

      <!-- Returns the user to the home screen -->
      <header class="screen-header">

        <a
          href="#/"
          class="back-button"
          aria-label="Back to home"
        >
          ${ICONS.back}
        </a>

        <span class="header-title">
          Mood
        </span>

      </header>

      <h1 class="section-title">
        How are you feeling?
      </h1>

      <!-- Temporary content until the quiz options are implemented -->
      <p class="secondary-text">
        Mood selection will be available soon.
      </p>

    </main>
  `;
}
// Home screen where users start the recommendation quiz

import logo from '../assets/logos/splash-icon.webp';

export function renderHome() {
  return /*html*/`
    <main class="screen home-screen">

      <!-- Application logo and name -->
      <div class="home-brand">
        <img
          class="home-logo"
          src="${logo}"
          alt=""
          width="120"
          height="120"
        />

        <h1 class="app-logo">Feel Frame</h1>
      </div>

      <!-- Main introduction text -->
      <div class="home-intro">
        <h2 class="home-title">
          What do you feel like watching tonight?
        </h2>

        <p class="home-description">
          Answer a short quiz and get movie suggestions
          based on your preferences.
        </p>
      </div>

      <!-- Opens the first step of the recommendation quiz (each time starts new quiz) -->
      <a
        href="#/quiz/mood"
        id="start-quiz"
        class="button button-primary"
        data-action="start-quiz"
      >
        Play Quiz
      </a>

    </main>
  `;
}
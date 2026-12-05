// Reusable quiz screen used for mood, genre and context selections

import './quizStep.css';
import { renderHeader } from './header.js';

export function renderQuizStep({
  title,
  question,
  step,
  stepNumber,
  options,
  selectedValue,
  backPath,
}) {
  return /*html*/ `
    <main class="screen quiz-screen">

      ${renderHeader(title, backPath)}

      ${renderQuizProgress(stepNumber)}

      <h1 class="section-title quiz-question">
        ${question}
      </h1>

      <!-- Displays the available options for the current quiz step -->
      <div class="quiz-options">

        ${options.map(option => {
          // Highlights the previously selected option
          const isSelected = selectedValue === option;

          return /*html*/ `
            <button
              type="button"
              class="quiz-option ${isSelected ? 'selected' : ''}"
              data-action="select-quiz-option"
              data-step="${step}"
              data-value="${option}"
              aria-pressed="${isSelected}"
            >
              ${option}
            </button>
          `;
        }).join('')}

      </div>

    </main>
  `;
}

// Displays the user's progress through the three quiz steps
function renderQuizProgress(currentStep) {
  const totalSteps = 3;

  return /*html*/ `
    <div class="quiz-progress">

      <p class="quiz-progress-label">
        Step ${currentStep} of ${totalSteps}
      </p>

      <div class="quiz-progress-track" aria-hidden="true">

        ${Array.from({ length: totalSteps }, (_, index) => {
          const isActive = index < currentStep;

          return /*html*/ `
            <span
              class="quiz-progress-segment ${isActive ? 'active' : ''}"
            ></span>
          `;
        }).join('')}

      </div>

    </div>
  `;
}
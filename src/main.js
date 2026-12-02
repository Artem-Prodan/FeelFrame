// Main entry point of the application

import './style.css';
import { renderHome } from './pages/home';

// Main container used to display application screens
const app = document.querySelector('#app');

//Displays the Home screen when the app starts
app.innerHTML = renderHome();

// Temporary feedback until the quiz screens are implemented
const startQuizButton = document.querySelector('#start-quiz');
startQuizButton.addEventListener('click', () => {
  alert('The quiz will be available soon.');
});

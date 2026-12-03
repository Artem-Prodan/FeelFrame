// Main entry point of the application

import './style.css';
import { initRouter } from './router.js';

// Main container used to display application screens
const app = document.querySelector('#app');

// Initializes application navigation
initRouter(app);
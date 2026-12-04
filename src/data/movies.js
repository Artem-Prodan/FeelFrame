// Static movie catalog and filter options used by the quiz and explore screens

// Local movie poster images
import interstellar from '../assets/images/interstellar.jpg';
import darkKnight from '../assets/images/dark-knight.jpg';
import laLaLand from '../assets/images/la-la-land.jpg';
import toyStory from '../assets/images/toy-story.jpg';
import saw from '../assets/images/saw.jpg';
import backToTheFuture from '../assets/images/back-to-the-future.jpg';
import shrek from '../assets/images/shrek.jpg';
import inception from '../assets/images/inception.jpg';
import titanic from '../assets/images/titanic.jpg';
import matrix from '../assets/images/matrix.jpg';
import harryPotter from '../assets/images/harry-potter.jpg';
import nightmareOnElmStreet from '../assets/images/nightmare-on-the-elm-street.jpg';
import scream from '../assets/images/scream.jpg';
import zombieland from '../assets/images/zombieland.jpg';
import starWars3 from '../assets/images/star-wars-3.jpg';
import missionImpossibleFallout from '../assets/images/mission-impossible-fallout.jpg';
import completeUnknown from '../assets/images/complete-unknown.jpg';
import barbie from '../assets/images/barbie.jpg';
import johnWick4 from '../assets/images/john-wick-4.jpg';
import pirates2 from '../assets/images/pirates-2.jpg';

// Mood options used in the first quiz step
export const MOODS = [
  'Sad',
  'Tired',
  'Bored',
  'Happy',
  'Excited',
  'Inspired',
  'Romantic',
  'Stressed',
];

// Genre options used in the second quiz step
export const GENRES = [
  'Sci-Fi',
  'Action',
  'Horror',
  'Drama',
  'Thriller',
  'Fantasy',
  'Comedy',
  'Romance',
];

// Viewing context options used in the third quiz step
export const CONTEXTS = [
  'Alone',
  'Family',
  'Friends',
  'Partner',
];

// Movie catalog used for recommendations and browsing
export const MOVIES = [
  {
    id: '1',
    title: 'Interstellar',
    image: interstellar,
    genres: ['Sci-Fi', 'Drama'],
    moods: ['Inspired', 'Bored'],
    contexts: ['Alone', 'Partner'],
    director: 'Christopher Nolan',
    year: 2014,
    description:
      'A team of explorers travel through a wormhole in search of a new home for humanity.',
  },

  {
    id: '2',
    title: 'The Dark Knight',
    image: darkKnight,
    genres: ['Action', 'Thriller', 'Drama'],
    moods: ['Excited', 'Bored'],
    contexts: ['Alone', 'Friends'],
    director: 'Christopher Nolan',
    year: 2008,
    description:
      'Batman faces the Joker, a criminal mastermind who throws Gotham into chaos.',
  },

  {
    id: '3',
    title: 'La La Land',
    image: laLaLand,
    genres: ['Romance', 'Drama'],
    moods: ['Romantic', 'Happy', 'Sad'],
    contexts: ['Partner'],
    director: 'Damien Chazelle',
    year: 2016,
    description:
      'A musician and an aspiring actress pursue their dreams while falling in love.',
  },

  {
    id: '4',
    title: 'Toy Story',
    image: toyStory,
    genres: ['Comedy', 'Fantasy'],
    moods: ['Happy', 'Sad', 'Tired'],
    contexts: ['Family'],
    director: 'John Lasseter',
    year: 1995,
    description:
      'A group of toys secretly come to life when humans are not around.',
  },

  {
    id: '5',
    title: 'Saw',
    image: saw,
    genres: ['Horror', 'Thriller'],
    moods: ['Excited', 'Bored'],
    contexts: ['Friends', 'Alone'],
    director: 'James Wan',
    year: 2004,
    description:
      'Two strangers wake up trapped in a deadly game designed by the mysterious Jigsaw Killer.',
  },

  {
    id: '6',
    title: 'Back to the Future',
    image: backToTheFuture,
    genres: ['Sci-Fi', 'Comedy'],
    moods: ['Happy', 'Inspired', 'Tired'],
    contexts: ['Family', 'Friends'],
    director: 'Robert Zemeckis',
    year: 1985,
    description:
      'A teenager accidentally travels back in time and must ensure his parents fall in love.',
  },

  {
    id: '7',
    title: 'Shrek',
    image: shrek,
    genres: ['Comedy', 'Fantasy'],
    moods: ['Happy', 'Sad', 'Tired'],
    contexts: ['Family', 'Friends', 'Partner'],
    director: 'Andrew Adamson',
    year: 2001,
    description:
      'An ogre sets out on a journey to rescue a princess and unexpectedly finds friendship and love.',
  },

  {
    id: '8',
    title: 'Inception',
    image: inception,
    genres: ['Sci-Fi', 'Action', 'Thriller'],
    moods: ['Inspired', 'Excited', 'Bored'],
    contexts: ['Alone', 'Friends'],
    director: 'Christopher Nolan',
    year: 2010,
    description:
      'A skilled thief enters people’s dreams to steal secrets and perform the impossible task of planting an idea.',
  },

  {
    id: '9',
    title: 'Titanic',
    image: titanic,
    genres: ['Romance', 'Drama'],
    moods: ['Romantic', 'Sad'],
    contexts: ['Partner', 'Alone'],
    director: 'James Cameron',
    year: 1997,
    description:
      'A young couple from different social classes fall in love aboard the ill-fated RMS Titanic.',
  },

  {
    id: '10',
    title: 'The Matrix',
    image: matrix,
    genres: ['Sci-Fi', 'Action'],
    moods: ['Inspired', 'Excited', 'Bored'],
    contexts: ['Alone', 'Friends'],
    director: 'The Wachowskis',
    year: 1999,
    description:
      'A hacker discovers the shocking truth about reality and his role in the war against intelligent machines.',
  },

  {
    id: '11',
    title: 'Harry Potter and the Sorcerer’s Stone',
    image: harryPotter,
    genres: ['Fantasy', 'Drama'],
    moods: ['Happy', 'Inspired', 'Tired'],
    contexts: ['Family', 'Friends'],
    director: 'Chris Columbus',
    year: 2001,
    description:
      'A young boy discovers he is a wizard and begins his first year at Hogwarts School of Witchcraft and Wizardry.',
  },

  {
    id: '12',
    title: 'A Nightmare on Elm Street',
    image: nightmareOnElmStreet,
    genres: ['Horror', 'Thriller'],
    moods: ['Excited', 'Bored'],
    contexts: ['Friends', 'Alone'],
    director: 'Wes Craven',
    year: 1984,
    description:
      'Teenagers are hunted in their dreams by the terrifying Freddy Krueger.',
  },

  {
    id: '13',
    title: 'Scream',
    image: scream,
    genres: ['Horror', 'Thriller'],
    moods: ['Excited', 'Bored'],
    contexts: ['Friends', 'Partner'],
    director: 'Wes Craven',
    year: 1996,
    description:
      'A masked killer targets a group of teenagers while mocking horror movie clichés.',
  },

  {
    id: '14',
    title: 'Zombieland',
    image: zombieland,
    genres: ['Comedy', 'Action'],
    moods: ['Happy', 'Bored', 'Tired'],
    contexts: ['Friends', 'Alone'],
    director: 'Ruben Fleischer',
    year: 2009,
    description:
      'A group of survivors travel across a zombie-infested America while trying to enjoy life.',
  },

  {
    id: '15',
    title: 'Star Wars: Revenge of the Sith',
    image: starWars3,
    genres: ['Sci-Fi', 'Action'],
    moods: ['Excited', 'Inspired'],
    contexts: ['Friends', 'Alone'],
    director: 'George Lucas',
    year: 2005,
    description:
      'Anakin Skywalker falls to the dark side as the Republic collapses and the Empire rises.',
  },

  {
    id: '16',
    title: 'Mission: Impossible - Fallout',
    image: missionImpossibleFallout,
    genres: ['Action', 'Thriller'],
    moods: ['Excited', 'Bored'],
    contexts: ['Friends', 'Alone'],
    director: 'Christopher McQuarrie',
    year: 2018,
    description:
      'Ethan Hunt races against time to stop a global catastrophe after a mission goes wrong.',
  },

  {
    id: '17',
    title: 'A Complete Unknown',
    image: completeUnknown,
    genres: ['Drama'],
    moods: ['Inspired', 'Tired'],
    contexts: ['Alone', 'Partner'],
    director: 'James Mangold',
    year: 2024,
    description:
      'The story of Bob Dylan’s rise from a young folk musician to a cultural icon.',
  },

  {
    id: '18',
    title: 'Barbie',
    image: barbie,
    genres: ['Comedy', 'Fantasy'],
    moods: ['Happy', 'Inspired'],
    contexts: ['Friends', 'Partner'],
    director: 'Greta Gerwig',
    year: 2023,
    description:
      'Barbie leaves Barbieland and begins a journey of self-discovery in the real world.',
  },

  {
    id: '19',
    title: 'John Wick: Chapter 4',
    image: johnWick4,
    genres: ['Action', 'Thriller'],
    moods: ['Excited', 'Bored'],
    contexts: ['Friends', 'Alone'],
    director: 'Chad Stahelski',
    year: 2023,
    description:
      'John Wick faces the High Table in a final fight for freedom.',
  },

  {
    id: '20',
    title: "Pirates of the Caribbean: Dead Man's Chest",
    image: pirates2,
    genres: ['Fantasy', 'Action'],
    moods: ['Happy', 'Excited', 'Bored'],
    contexts: ['Family', 'Friends'],
    director: 'Gore Verbinski',
    year: 2006,
    description:
      'Captain Jack Sparrow must deal with a blood debt owed to the legendary Davy Jones.',
  },
];
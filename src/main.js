import './style.css';
import Storage from './js/model/Storage.js';
import renderApp from './js/views/AppView.js';
import initCommunity from './js/controllers/CommunityController.js';
import initGenerator from './js/controllers/GeneratorController.js';

// Initialize the user interface
renderApp();

// Local storage
const storage = new Storage();
const savedPalettes = storage.getPalettes();

// Initialize controllers
const renderCommunityFeed = initCommunity(storage, savedPalettes);
initGenerator(storage, savedPalettes, renderCommunityFeed);





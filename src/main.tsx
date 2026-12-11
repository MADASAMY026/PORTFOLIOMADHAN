import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
// Base/global styles must be imported BEFORE App so component stylesheets
// (pulled in through App) are emitted after them and win the cascade.
import './styles/global.css';
import App from './App';

// On GitHub Pages the app is served from a sub-path (/PORTFOLIOMADHAN/).
// Feeding Vite's BASE_URL to the router keeps <Link to="/hackathon"> and
// friends pointing at the correct deep-link URL.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/global.scss';

// Page de test exclue du build de production.
const GiftDemo = import.meta.env.DEV ? lazy(() => import('./dev/GiftDemo.jsx')) : null;
const showDemo =
  GiftDemo && new URLSearchParams(window.location.search).get('test') === 'cadeaux';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {showDemo ? (
      <Suspense>
        <GiftDemo />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
);

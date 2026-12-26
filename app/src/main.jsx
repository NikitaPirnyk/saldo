import { BrowserRouter } from 'react-router-dom';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { FinanceProvider } from './context/FinanceContext.jsx';
import './styles/tokens.css';
import './styles/app.css';
import './styles/polish.css';

createRoot(document.getElementById('root')).render(
  <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
    <FinanceProvider>
      <App />
    </FinanceProvider>
  </BrowserRouter>
);

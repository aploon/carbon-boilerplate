import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.scss';
import './styles/index.css';
import App from './App.tsx';
import i18n from './plugins/i18n';
import axios from "axios";
import axiosInstance from './plugins/axios.ts';

// Valeur initiale
axiosInstance.defaults.headers.common['X-Locale'] = i18n.language
axios.defaults.headers.common['X-Locale'] = i18n.language

// Mettre à jour Axios à chaque changement de langue
i18n.on("languageChanged", (newLocale) => {
  axiosInstance.defaults.headers.common['X-Locale'] = newLocale
  axios.defaults.headers.common["X-Locale"] = newLocale;
});


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

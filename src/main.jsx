import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { startMockApi } from './mocks/api.js';
import './styles.css';

if (import.meta.env.DEV) {
  startMockApi();
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

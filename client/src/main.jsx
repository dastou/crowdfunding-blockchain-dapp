import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import { ThirdwebProvider } from '@thirdweb-dev/react';
import { Sepolia } from '@thirdweb-dev/chains';
import { Toaster } from 'react-hot-toast';

import { StateContextProvider } from './context';
import App from './App';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <ThirdwebProvider activeChain={Sepolia} clientId="39f0162658dd882324a61c98884d4f45">
    <Router>
      <StateContextProvider>
        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1c1c24',
              color: '#fff',
              border: '1px solid #3a3a43',
            },
            success: {
              duration: 5000,
              iconTheme: {
                primary: '#4acd8d',
                secondary: '#fff',
              },
            },
            error: {
              duration: 5000,
              iconTheme: {
                primary: '#f87171',
                secondary: '#fff',
              },
            },
          }}
        />
        <App />
      </StateContextProvider>
    </Router>
  </ThirdwebProvider>
)

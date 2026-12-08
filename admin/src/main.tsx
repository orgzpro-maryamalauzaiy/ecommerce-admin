import { StrictMode } from "react";
<<<<<<< HEAD
import { BrowserRouter as Router } from "react-router-dom";
=======
>>>>>>> 08ee73f223edfafd53f9b3fafefb00ec6ae023c8
import { createRoot } from "react-dom/client";

import {Provider} from 'react-redux'
import { persistor, store } from './redux/store';
import { PersistGate } from 'redux-persist/integration/react';

import "./index.css";
import "swiper/swiper-bundle.css";
import "flatpickr/dist/flatpickr.css";
import App from "./App.tsx";
import { AppWrapper } from "./components/common/PageMeta.tsx";
import { ThemeProvider } from "./context/ThemeContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <AppWrapper>
        <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
<<<<<<< HEAD
          <Router>
            <App />
          </Router>
=======
          <App />
>>>>>>> 08ee73f223edfafd53f9b3fafefb00ec6ae023c8
        </PersistGate>
        </Provider>
      </AppWrapper>
    </ThemeProvider>
  </StrictMode>,
);

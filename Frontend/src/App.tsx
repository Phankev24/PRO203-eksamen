
import { useState } from 'react';
import './App.css';

import LoginPage from './pages/login/LoginPage';
import DeviationPage from './pages/deviation/DeviationPage';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return (
      <LoginPage
        onLoginSuccess={() => setIsLoggedIn(true)}
      />
    );
  }

  return (
    <DeviationPage
      onBack={() => setIsLoggedIn(false)}
      onNext={() => setIsLoggedIn(false)}
    />
  );
}

export default App;

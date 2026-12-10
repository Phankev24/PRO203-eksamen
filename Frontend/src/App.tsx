import { useState } from 'react';
import './App.css';

import LoginPage from './pages/login/LoginPage';
import DeviationPage from './pages/deviation/DeviationPage';
import ReceiptPage from './pages/receipt/ReceiptPage';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showReceipt, setShowReceipt] = useState(false);

    if (!isLoggedIn) {
        return (
            <LoginPage
                onLoginSuccess={() => setIsLoggedIn(true)}
            />
        );
    }

    if (showReceipt) {
        return (
            <ReceiptPage
                onNewReport={() => setShowReceipt(false)}
            />
        );
    }

    return (
        <DeviationPage
            onBack={() => setIsLoggedIn(false)}
            onNext={() => setShowReceipt(true)}
        />
    );
}

export default App;
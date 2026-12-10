import { useState } from 'react';
import './App.css';

import LoginPage from './pages/login/LoginPage';
import DeviationPage from './pages/deviation/DeviationPage';
import ReportsPage from './pages/reports/ReportsPage';
import ReceiptPage from './pages/receipt/ReceiptPage';

type Page = 'login' | 'deviation' | 'reports' | 'receipt';

function App() {
    const [page, setPage] = useState<Page>('login');

    if (page === 'login') {
        return <LoginPage onLoginSuccess={() => setPage('deviation')} />;
    }

    if (page === 'reports') {
        return (
            <ReportsPage
                onBack={() => setPage('deviation')}
                onNext={() => setPage('receipt')}
            />
        );
    }

    if (page === 'receipt') {
        return <ReceiptPage onNewReport={() => setPage('deviation')} />;
    }

    return (
        <DeviationPage
            onBack={() => setPage('login')}
            onNext={() => setPage('reports')}
        />
    );
}

export default App;


import { useState } from 'react';
import './LoginPage.css';

interface LoginPageProps {
  onLoginSuccess: () => void;
}

const LoginPage = ({ onLoginSuccess }: LoginPageProps) => {

  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const validCode = '123';

  const handleLogin = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const enteredCode = code.trim();

    if (!enteredCode) {
      setError('Vennligst skriv inn tilgangskoden.');
      return;
    }

    if (enteredCode !== validCode) {
      setError('Ugyldig tilgangskode. Prøv igjen.');
      return;
    }

    setError('');
    onLoginSuccess();
};
  return (
    <main className="login-container">
      <h1>Turnip</h1>

      <p className="subtitle">
        Enkel og anonym avviksrapportering
      </p>

      <form id="login-form" onSubmit={handleLogin}>
        <h2>Skriv inn tilgangskode</h2>

        <p>Bruk koden du har mottatt fra prosjektansvarlig.</p>

        <label htmlFor="code-input">Tilgangskode</label>

        <input
          id="code-input"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          autoComplete="off"
        />

        <p id="error-txt" className="error" role="alert">
          {error}
        </p>

        <button type="submit">Fortsett</button>
      </form>

      <p className="footer-text">
        Du trenger ikke å oppgi navn eller e-post.
      </p>
    </main>
  );
};

export default LoginPage;

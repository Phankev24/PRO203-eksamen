import { useState } from "react";
import "./LoginPage.css";
import { LockKeyhole } from "lucide-react";

interface LoginPageProps {
  onLoginSuccess: () => void;
}

const LoginPage = ({ onLoginSuccess }: LoginPageProps) => {
  //Lagrer koden og feilmelding
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  //koden for testing
  const validCode = "123";
  //håndterer innlogging og sjekker om koden er riktig
  const handleLogin = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const enteredCode = code.trim();

    if (!enteredCode) {
      setError("Vennligst skriv inn tilgangskoden.");
      return;
    }

    if (enteredCode !== validCode) {
      setError("Ugyldig tilgangskode. Prøv igjen.");
      return;
    }

    setError("");
    onLoginSuccess();
  };
  return (
    <div className="login-page">
      <main className="login-container">
        <h1>Turnip</h1>

        <p className="subtitle">Enkel og anonym avviksrapportering</p>

        <form id="login-form" onSubmit={handleLogin}>
          <h2>Skriv inn tilgangskode</h2>

          <p>Bruk koden du har mottatt fra prosjektansvarlig.</p>

          <label htmlFor="code-input">Tilgangskode</label>

          <div className="login-input-wrapper">
            <LockKeyhole className="login-input-icon" size={18} />
{/*Oppdaterer koden og fjerner feilmdelingen når brukeren skriver*/}
            <input
              id="code-input"
              value={code}
              onChange={(event) => {
                setCode(event.target.value);
                setError("");
              }}
              autoComplete="off"
            />
          </div>

          <p id="error-txt" className="error" role="alert">
            {error}
          </p>

          <button type="submit">Fortsett</button>
        </form>

        <p className="footer-text">
          Du trenger ikke å oppgi navn eller e-post.
        </p>
      </main>
    </div>
  );
};

export default LoginPage;

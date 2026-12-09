import React, { useEffect, useRef, useState } from "react";
import "./DeviationPage.css";

interface DeviationPageProps {
    onBack?: () => void;
    onNext?: (hasImage: boolean) => void;
    reportUrl?: string;
    loginUrl?: string;
}

const STORAGE_KEY = "turnip_avvik_bilde";

export const DeviationPage: React.FC<DeviationPageProps> = ({
                                                                onBack,
                                                                onNext,
                                                                reportUrl = "rapport.html",
                                                                loginUrl = "login.html",
                                                            }) => {
    const [statusMessage, setStatusMessage] = useState<string>(
        "Velg Galleri eller Ta bilde"
    );
    const [imageSrc, setImageSrc] = useState<string | null>(null);

    const galleryInputRef = useRef<HTMLInputElement | null>(null);
    const cameraInputRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
        sessionStorage.removeItem(STORAGE_KEY);
    }, []);

    const handleBackClick = () => {
        if (onBack) {
            onBack();
            return;
        }

        if (window.history.length > 1) {
            window.history.back();
        } else if (loginUrl) {
            window.location.href = loginUrl;
        } else {
            setStatusMessage("Du er allerede på første side.");
        }
    };

    const handleNextClick = () => {
        if (onNext) {
            onNext(Boolean(imageSrc));
            return;
        }

        window.location.href = reportUrl;
    };

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setStatusMessage("Velg en gyldig bildefil.");
            event.target.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = (e) => {
            const result = e.target?.result;
            if (typeof result !== "string") {
                setStatusMessage("Bildet kunne ikke vises. Prøv et annet bilde.");
                return;
            }

            const img = new Image();
            img.onload = () => {
                setImageSrc(result);
                setStatusMessage("Bildet er valgt! Trykk «Gå videre til rapport».");

                try {
                    sessionStorage.setItem(STORAGE_KEY, result);
                } catch {
                    console.warn(
                        "Bildet var for stort for sessionStorage, men brukeren kan fortsatt gå videre."
                    );
                }
            };

            img.onerror = () => {
                setStatusMessage("Bildet kunne ikke vises. Prøv et annet bilde.");
            };

            img.src = result;
        };

        reader.onerror = () => {
            setStatusMessage("Bildet kunne ikke leses. Prøv et annet bilde.");
        };

        reader.readAsDataURL(file);
        event.target.value = "";
    };

    return (
        <div className="deviation-page">
            <div className="deviation-app">
                <div className="deviation-status-bar" aria-hidden="true" />

                <header className="deviation-header">
                    <button
                        id="backButton"
                        className="deviation-back-button"
                        type="button"
                        aria-label="Gå tilbake"
                        onClick={handleBackClick}
                    >
                        ‹
                    </button>

                    <h2 className="deviation-brand">Turnip</h2>

                    <div className="deviation-header-spacer" aria-hidden="true" />
                </header>

                <main className="deviation-main">
                    <h1 className="deviation-title">Registrer avvik</h1>
                    <p className="deviation-subtitle">Ta et bilde for å komme i gang</p>

                    <p id="statusMessage" className="deviation-status-message" role="status">
                        {statusMessage}
                    </p>

                    <section
                        id="imagePlaceholder"
                        className="deviation-image-placeholder"
                        aria-label="Forhåndsvisning av valgt bilde"
                    >
                        {imageSrc ? (
                            <img src={imageSrc} alt="Valgt bilde av avviket" />
                        ) : (
                            <svg
                                className="deviation-placeholder-art"
                                viewBox="0 0 88 88"
                                fill="none"
                                aria-hidden="true"
                            >
                                <rect
                                    x="16"
                                    y="20"
                                    width="56"
                                    height="48"
                                    rx="9"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                />
                                <circle
                                    cx="34"
                                    cy="35"
                                    r="5"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                />
                                <path
                                    d="M17 58 34 44 45 53 57 40 71 56"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        )}
                    </section>

                    <section className="deviation-actions" aria-label="Velg bildekilde">
                        <button
                            id="galleryButton"
                            className="deviation-gallery-button"
                            type="button"
                            onClick={() => galleryInputRef.current?.click()}
                        >
              <span className="deviation-gallery-circle" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect
                      x="3"
                      y="4"
                      width="18"
                      height="16"
                      rx="3"
                      stroke="currentColor"
                      strokeWidth="1.5"
                  />
                  <circle
                      cx="9"
                      cy="9"
                      r="2"
                      stroke="currentColor"
                      strokeWidth="1.5"
                  />
                  <path
                      d="m4 17 5-5 4 4 4-6 4 6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                  />
                </svg>
              </span>
                            <span>Galleri</span>
                        </button>

                        <button
                            id="cameraButton"
                            className="deviation-camera-button"
                            type="button"
                            onClick={() => cameraInputRef.current?.click()}
                        >
              <span className="deviation-camera-icon" aria-hidden="true">
                <span className="deviation-camera-top" />
                <span className="deviation-camera-body">
                  <span className="deviation-camera-lens" />
                  <span className="deviation-camera-flash" />
                </span>
              </span>
                            <span className="deviation-camera-text">Ta bilde</span>
                        </button>
                    </section>

                    <section className="deviation-next-step">
                        <button
                            id="nextButton"
                            className={`deviation-next-button ${imageSrc ? "deviation-next-button--primary" : "deviation-next-button--secondary"}`}
                            type="button"
                            onClick={handleNextClick}
                        >
                            {imageSrc ? "Gå videre til rapport →" : "Fortsett uten bilde"}
                        </button>
                    </section>

                    <input
                        ref={galleryInputRef}
                        id="galleryInput"
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={handleImageChange}
                    />
                    <input
                        ref={cameraInputRef}
                        id="cameraInput"
                        type="file"
                        accept="image/*"
                        capture="environment"
                        hidden
                        onChange={handleImageChange}
                    />
                </main>

                <div className="deviation-home-indicator" aria-hidden="true" />
            </div>
        </div>
    );
};

export default DeviationPage;

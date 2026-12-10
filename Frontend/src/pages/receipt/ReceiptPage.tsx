import React, { useEffect, useState } from "react";
import "./ReceiptPage.css";

interface ReceiptPageProps {
    caseNumber?: string;
    onNewReport?: () => void;
    deviationUrl?: string;
}

const STORAGE_KEY = "turnip_avvik_bilde";

function generateCaseNumber(): string {
    const year = new Date().getFullYear();
    const randomDigits = Math.floor(100000 + Math.random() * 900000);
    return `HMS-${year}-${randomDigits}`;
}

function formatNorwegianDateTime(date: Date): string {
    return date.toLocaleString("nb-NO", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

export const ReceiptPage: React.FC<ReceiptPageProps> = ({
                                                            caseNumber: providedCaseNumber,
                                                            onNewReport,
                                                            deviationUrl = "/",
                                                        }) => {
    const [caseNumber] = useState<string>(
        () => providedCaseNumber ?? generateCaseNumber()
    );
    const [sentTimestamp] = useState<string>(() =>
        formatNorwegianDateTime(new Date())
    );
    const [copyFeedback, setCopyFeedback] = useState<string>("");

    useEffect(() => {
        sessionStorage.removeItem(STORAGE_KEY);
    }, []);

    const handleCopyClick = async () => {
        try {
            await navigator.clipboard.writeText(caseNumber);
            setCopyFeedback("Saksnummer kopiert til utklippstavlen.");
        } catch {
            setCopyFeedback(
                "Kunne ikke kopiere automatisk – merk og kopier nummeret."
            );
        }
    };

    const handleNewReportClick = () => {
        if (onNewReport) {
            onNewReport();
            return;
        }

        window.location.href = deviationUrl;
    };

    return (
        <div className="receipt-page">
            <div className="receipt-app">
                <div className="receipt-status-bar" aria-hidden="true" />

                <header className="receipt-header">
                    <div className="receipt-header-spacer" aria-hidden="true" />
                    <h2 className="receipt-brand">Turnip</h2>
                    <div className="receipt-header-spacer" aria-hidden="true" />
                </header>

                <main className="receipt-main">
                    <div className="receipt-success-badge" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none">
                            <path
                                d="M5 12.5 9.5 17 19 7.5"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>

                    <h1 className="receipt-title">Avvik er sendt</h1>
                    <p className="receipt-subtitle">
                        Rapporten er registrert og videresendt til HMS-ansvarlig.
                    </p>

                    <section className="receipt-case-card" aria-labelledby="caseLabel">
                        <span id="caseLabel" className="receipt-case-label">
                            Her er saksnummeret ditt
                        </span>
                        <strong id="caseNumber" className="receipt-case-number">
                            {caseNumber}
                        </strong>

                        <button
                            id="copyButton"
                            className="receipt-copy-button"
                            type="button"
                            onClick={handleCopyClick}
                        >
                            Kopier saksnummer
                        </button>

                        <p
                            id="copyFeedback"
                            className="receipt-copy-feedback"
                            role="status"
                            aria-live="polite"
                        >
                            {copyFeedback}
                        </p>
                    </section>

                    <section className="receipt-meta" aria-label="Detaljer">
                        <div className="receipt-meta-row">
                            <span>Mottaker</span>
                            <strong>HMS-avdelingen</strong>
                        </div>
                        <div className="receipt-meta-row">
                            <span>Sendt</span>
                            <strong>{sentTimestamp}</strong>
                        </div>
                    </section>

                    <section className="receipt-next-step">
                        <button
                            id="newReportButton"
                            className="receipt-next-button"
                            type="button"
                            onClick={handleNewReportClick}
                        >
                            Registrer nytt avvik
                        </button>
                    </section>
                </main>

                <div className="receipt-home-indicator" aria-hidden="true" />
            </div>
        </div>
    );
};

export default ReceiptPage;
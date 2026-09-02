import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Scan {
  scan_id: string;

  prediction: {
    crop: string;
    disease: string;
    confidence: number;
  };

  severity: {
    level: string;
    affected_area_percent: number;
  };

  risk: {
    level: string;
    score: number;
  };
}

export default function ScanHistory() {
  const [scans, setScans] = useState<Scan[]>([]);

  useEffect(() => {
    const savedScans = localStorage.getItem(
      "cropguard-history"
    );

    if (savedScans) {
      setScans(JSON.parse(savedScans));
    }
  }, []);

  function clearHistory() {
    localStorage.removeItem("cropguard-history");
    setScans([]);
  }

  return (
    <div className="page history-page">

      <div className="page-heading">
        <p className="eyebrow">
          YOUR SCANS
        </p>

        <h1>
          Scan History
        </h1>

        <p>
          Review your previous crop analyses.
        </p>
      </div>

      {scans.length === 0 ? (
        <div className="empty-state">

          <div className="empty-icon">
            📋
          </div>

          <h2>
            No scans yet
          </h2>

          <p>
            Your crop analysis history will
            appear here.
          </p>

          <Link
            to="/scan"
            className="primary-button"
          >
            📷 Scan Your First Crop
          </Link>

        </div>
      ) : (
        <>
          <div className="history-header">

            <strong>
              {scans.length}{" "}
              {scans.length === 1
                ? "Scan"
                : "Scans"}
            </strong>

            <button
              type="button"
              className="clear-button"
              onClick={clearHistory}
            >
              Clear History
            </button>

          </div>

          <div className="history-list">

            {scans.map((scan) => (
              <div
                className="history-card"
                key={scan.scan_id}
              >

                <div className="history-icon">
                  🌱
                </div>

                <div className="history-info">

                  <h3>
                    {scan.prediction.crop}
                  </h3>

                  <p>
                    {scan.prediction.disease}
                  </p>

                  <small>
                    Confidence:{" "}
                    {scan.prediction.confidence}%
                  </small>

                </div>

                <div className="history-risk">

                  <span>
                    ⚠️
                  </span>

                  <strong>
                    {scan.risk.level}
                  </strong>

                  <small>
                    {scan.risk.score}/100
                  </small>

                </div>

              </div>
            ))}

          </div>
        </>
      )}

    </div>
  );
}
import { Link } from "react-router-dom";


export default function AnalysisResult() {
  const savedResult = sessionStorage.getItem(
  "cropguard-result"
);

const result = savedResult
  ? JSON.parse(savedResult)
  : null;
  if (!result) {
  return (
    <div className="page">
      <div className="empty-state">
        <h2>No analysis result found</h2>

        <p>
          Please scan a crop first.
        </p>

        <Link
          to="/scan"
          className="primary-button"
        >
          📷 Go to Crop Scan
        </Link>
      </div>
    </div>
  );
}

  return (
    <div className="page result-page">

      {/* PAGE HEADER */}

      <div className="page-heading">
        <p className="eyebrow">
          AI ANALYSIS COMPLETE
        </p>

        <h1>
          Analysis Result
        </h1>

        <p>
          Here's what CropGuard AI detected
          from your crop image.
        </p>
      </div>


      {/* DISEASE RESULT */}

      <section className="result-main-card">

        <div className="result-icon">
          🌿
        </div>

        <p className="label">
          DETECTED CROP
        </p>

        <h2>
          {result.prediction.crop}
        </h2>

        <div className="disease-box">

          <p className="label">
            POSSIBLE DISEASE
          </p>

          <h3>
            {result.prediction.disease}
          </h3>

          <div className="confidence">

            <div className="confidence-header">
              <span>
                AI Confidence
              </span>

              <strong>
                {result.prediction.confidence}%
              </strong>
            </div>

            <div className="progress">
              <div
                style={{
                  width: `${result.prediction.confidence}%`,
                }}
              />
            </div>

          </div>

        </div>

      </section>


      {/* RISK + SEVERITY */}

      <div className="result-grid">

        <div className="info-card">

          <span>
            ⚠️
          </span>

          <p>
            Risk Level
          </p>

          <strong className="high-risk">
            {result.risk.level} Risk
          </strong>

          <small>
            Risk Score: {result.risk.score}/100
          </small>

        </div>


        <div className="info-card">

          <span>
            🩺
          </span>

          <p>
            Severity
          </p>

          <strong>
            {result.severity.level}
          </strong>

          <small>
            {result.severity.affected_area_percent}%
            affected area
          </small>

        </div>

      </div>


      {/* RECOMMENDATIONS */}

      <section className="recommendation">

        <h2>
          🚨 Recommended Action
        </h2>


        <div className="recommendation-card">

          <h3>
            Immediate Action
          </h3>

          <p>
            {result.recommendation.immediate_action}
          </p>

        </div>


        <div className="recommendation-card">

          <h3>
            🛡️ Prevention
          </h3>

          <p>
            {result.recommendation.prevention}
          </p>

        </div>

      </section>


      {/* BUTTON */}

      <Link
        to="/scan"
        className="primary-button full-width"
      >
        📷 Scan Another Crop
      </Link>

    </div>
  );
}
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="page home-page">

      <section className="hero">

        <div className="hero-icon">
          🌱
        </div>

        <p className="eyebrow">
          AI-POWERED CROP PROTECTION
        </p>

        <h1>
          Protect Your Crops
          <br />
          <span>Before It's Too Late</span>
        </h1>

        <p className="hero-description">
          Take a photo of your crop and let
          CropGuard AI detect possible diseases
          and provide actionable recommendations.
        </p>

        <Link
          to="/scan"
          className="primary-button"
        >
          📷 Scan Your Crop
        </Link>

      </section>

      <section className="features">

        <div className="feature-card">
          <div>🔍</div>

          <h3>
            Early Detection
          </h3>

          <p>
            Detect possible crop diseases
            before they spread.
          </p>
        </div>

        <div className="feature-card">
          <div>⚡</div>

          <h3>
            Fast Analysis
          </h3>

          <p>
            Get AI-powered results within
            seconds.
          </p>
        </div>

        <div className="feature-card">
          <div>🛡️</div>

          <h3>
            Actionable Advice
          </h3>

          <p>
            Understand the risk and know
            what action to take.
          </p>
        </div>

      </section>

      <section className="how-section">

        <h2>
          How CropGuard Works
        </h2>

        <div className="steps">

          <div>
            <span>1</span>

            <h3>
              Take a Photo
            </h3>

            <p>
              Capture a clear photo of
              the affected crop.
            </p>
          </div>

          <div>
            <span>2</span>

            <h3>
              AI Analysis
            </h3>

            <p>
              Our AI analyzes the crop
              image.
            </p>
          </div>

          <div>
            <span>3</span>

            <h3>
              Take Action
            </h3>

            <p>
              Follow the recommended
              crop protection steps.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}
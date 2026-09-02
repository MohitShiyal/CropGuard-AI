export default function RiskInformation() {
  return (
    <div className="page risk-page">

      <div className="page-heading">
        <p className="eyebrow">
          CROP PROTECTION
        </p>

        <h1>
          Risk Information
        </h1>

        <p>
          Understand what different risk levels
          mean for your crops.
        </p>
      </div>

      <section className="risk-info-list">

        {/* LOW */}

        <div className="risk-info-card low">

          <div className="risk-info-icon">
            🟢
          </div>

          <div>
            <h2>
              Low Risk
            </h2>

            <p>
              No immediate concern detected.
              Continue monitoring your crop
              regularly.
            </p>
          </div>

        </div>


        {/* MODERATE */}

        <div className="risk-info-card moderate">

          <div className="risk-info-icon">
            🟡
          </div>

          <div>
            <h2>
              Moderate Risk
            </h2>

            <p>
              Signs of disease or pest activity
              may be present. Monitor the crop
              closely and take preventive action.
            </p>
          </div>

        </div>


        {/* HIGH */}

        <div className="risk-info-card high">

          <div className="risk-info-icon">
            🟠
          </div>

          <div>
            <h2>
              High Risk
            </h2>

            <p>
              Disease or pest activity requires
              attention. Follow the recommended
              action as soon as possible.
            </p>
          </div>

        </div>


        {/* CRITICAL */}

        <div className="risk-info-card critical">

          <div className="risk-info-icon">
            🔴
          </div>

          <div>
            <h2>
              Critical Risk
            </h2>

            <p>
              Severe crop damage may be occurring.
              Immediate attention and intervention
              is recommended.
            </p>
          </div>

        </div>

      </section>


      {/* EXTRA INFORMATION */}

      <section className="risk-tips">

        <h2>
          🛡️ Protect Your Crops
        </h2>

        <ul>
          <li>
            Check your crops regularly for
            unusual spots or discoloration.
          </li>

          <li>
            Take clear photos when you notice
            something unusual.
          </li>

          <li>
            Follow the recommendations provided
            after each AI scan.
          </li>

          <li>
            Consult an agricultural expert when
            the condition is severe or uncertain.
          </li>
        </ul>

      </section>


      {/* DISCLAIMER */}

      <section className="disclaimer">

        <strong>
          Important:
        </strong>

        <p>
          CropGuard AI is designed to assist
          with early detection. AI results are
          recommendations and should be verified
          by an agricultural expert when necessary.
        </p>

      </section>

    </div>
  );
}
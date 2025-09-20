import React from 'react';
import '../App.css';

function LearnPage() {
  const conversionSteps = [
    { num: 1, title: "Visit Your Bank", description: "Go to your bank branch with necessary documents" },
    { num: 2, title: "Request DBT Seeding", description: "Ask specifically for \"Aadhaar seeding for DBT\"" },
    { num: 3, title: "Biometric Verification", description: "Complete fingerprint and iris verification" },
    { num: 4, title: "Verify Status", description: "Check seeding status on PFMS portal" },
  ];

  const requiredDocuments = [
    { icon: '📄', title: "Aadhaar Card", description: "Original + Photocopy" },
    { icon: '💳', title: "PAN Card", description: "For account verification" },
    { icon: '🏠', title: "Address Proof", description: "Utility bill or school certificate" },
  ];

  return (
    <div className="page-wrapper learn-page-container">
      <header className="learn-page-header">
        <h1>Understanding DBT Accounts</h1>
        <p>Learn the critical differences between regular bank accounts and DBT-enabled accounts for scholarship disbursement</p>
      </header>

      {/* Comparison Section */}
      <section className="dbt-comparison-light">
        <div className="comparison-card-light regular-card">
          <div className="card-header-light">
            <h2>Regular Bank Account</h2>
            <span className="badge-light not-recommended">✕ Not Recommended</span>
          </div>
          <ul className="feature-list-light">
            <li><span className="icon-light icon-error">✕</span><div>Aadhaar is linked but not seeded<p>Bank knows your Aadhaar number but government systems cannot directly transfer money</p></div></li>
            <li><span className="icon-light icon-error">✕</span><div>Manual verification required<p>Officers must manually process scholarship disbursements</p></div></li>
            <li><span className="icon-light icon-error">✕</span><div>Delayed payments<p>Scholarships can take weeks or months to arrive</p></div></li>
            <li><span className="icon-light icon-warning">⚠</span><div>Risk of payment failure<p>Higher chance of payments getting stuck in the system</p></div></li>
          </ul>
          <div className="why-this-happens-light">
            <h3>Why This Happens:</h3>
            <p>Regular accounts are not integrated with government payment systems. Even with Aadhaar linking, the account cannot receive direct benefit transfers without proper seeding.</p>
          </div>
        </div>

        <div className="comparison-card-light dbt-card">
          <div className="card-header-light">
            <h2>DBT-Enabled Account</h2>
            <span className="badge-light recommended">✓ Recommended</span>
          </div>
          <ul className="feature-list-light">
            <li><span className="icon-light icon-success">✓</span><div>Aadhaar properly seeded<p>Biometric verification links your identity directly to the account</p></div></li>
            <li><span className="icon-light icon-success">✓</span><div>Direct government connection<p>Government systems can directly transfer money to your account</p></div></li>
            <li><span className="icon-light icon-success">✓</span><div>Instant scholarship disbursement<p>Money arrives as soon as government releases it</p></div></li>
            <li><span className="icon-light icon-success">✓</span><div>Transparent tracking<p>You can track payment status through PFMS portal</p></div></li>
          </ul>
          <div className="dbt-advantage-light">
            <h3>The DBT Advantage:</h3>
            <p>DBT (Direct Benefit Transfer) accounts are specially configured to work with government payment systems.</p>
          </div>
        </div>
      </section>

      {/* How to Convert Section */}
      <section className="how-to-convert-section">
        <h2>How to Convert to DBT-Enabled Account</h2>
        <div className="steps-grid-light">
          {conversionSteps.map(step => (
            <div key={step.num} className="step-card-light">
              <div className="step-number-light">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Required Documents Section */}
      <section className="required-docs-section">
        <h2>Required Documents</h2>
        <div className="docs-grid-light">
          {requiredDocuments.map((doc, index) => (
            <div key={index} className="doc-card-light">
              <div className="doc-icon-light">{doc.icon}</div>
              <h3>{doc.title}</h3>
              <p>{doc.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default LearnPage;
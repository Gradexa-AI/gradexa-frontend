"use client";

import { useState } from "react";
import Header from "../../components/header/header";
import Footer from "../../components/footer/footer";

export default function OCRPage() {
  const [override, setOverride] = useState("");
  const [approved, setApproved] = useState(false);

  const handleApprove = () => {
    setApproved(true);
  };

  return (
    <>
      <Header />

      <div className="breadcrumb-bar">
        <div className="main-container">
          <span>Home</span>
          <span className="slash">/</span>
          <span>Audit &amp; OCR Mode</span>
        </div>
      </div>

      <main className="dashboard-background ocr-page">
        <div className="main-container">

          <div className="ocr-title-row">
            <div>
              <h1>OCR Transcription &amp; AI Scoring Audit</h1>
              <p>
                Review extracted OCR text and AI model scoring
                before finalizing the evaluation.
              </p>
            </div>

            <div className="ocr-actions">
              <span className="confidence-badge">
                Confidence Threshold: 95%
              </span>

              <button
                className={`approve-button ${approved ? "approved" : ""}`}
                onClick={handleApprove}
              >
                {approved
                  ? "✓ Private Score Approved"
                  : "Approve & Private Score"}
              </button>
            </div>
          </div>

          <div className="ocr-content-grid">

            <section className="white-card ocr-card">
              <div className="ocr-card-header">
                <div>
                  <h2>Handwritten OCR Raw Output</h2>
                  <span className="file-name">
                    Source File: main_page_04.jpg
                  </span>
                </div>
                <span className="page-count">PAGE 4 OF 6</span>
              </div>

              <div className="ocr-paper">
                <div className="paper-header">
                  <span>ORIGINAL EXAMINEE SUBMISSION</span>
                  <span>PAGE 4 OF 6</span>
                </div>

                <div className="paper-lines">
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                </div>

                <div className="handwriting-block">
                  <p>
                    The algorithm operates in
                    <span className="highlight-orange">log N</span>
                    time during average sorting.
                    However, worst-case performance degrades to
                    <span className="highlight-red">O(n²)</span>
                    time.
                  </p>

                  <p>
                    The auxiliary space required remains
                    <span className="highlight-blue">O(1)</span>
                    excluding recursion.
                  </p>
                </div>

                <div className="paper-answer">
                  <strong>
                    Spatial memory overhead remains bounded
                    at O(1) auxiliary space requirement.
                  </strong>
                </div>
              </div>

              <div className="ocr-extracted-text">
                <div className="extracted-label">
                  HIGHLIGHTED SPANS BELOW
                </div>
                <p>
                  Highlighted regions below indicate
                  detected OCR confidence deviations.
                  Review before final submission.
                </p>
              </div>
            </section>

            <section className="white-card ai-card">
              <div className="ai-card-header">
                <div>
                  <h2>AI Model Grading Breakdown</h2>
                  <span>gpt-4.1-mini / azure</span>
                </div>
                <span className="ai-status">✓ AI Verified</span>
              </div>

              <p className="ai-description">
                Each section is scored independently
                based on the rubric and answer evidence.
              </p>

              <div className="criterion">
                <div className="criterion-heading">
                  <div>
                    <h3>Criterion 1: Time Complexity Correctness</h3>
                  </div>
                  <strong>4.5 / 5.0</strong>
                </div>

                <div className="criterion-line">
                  <span></span>
                </div>

                <p className="criterion-description">
                  Model extracted correct time complexity
                  evidence from the handwritten answer.
                </p>

                <div className="criterion-result">
                  <span>☐ Grader Score: 4.5 / 5.0</span>
                  <span className="confidence-warning">
                    ⚠ OCR Low confidence
                  </span>
                </div>

                <div className="criterion-evidence">
                  AI Score: The extracted text shows
                  the correct O(n²) worst-case complexity.
                </div>
              </div>

              <div className="criterion">
                <div className="criterion-heading">
                  <h3>Criterion 2: Space Complexity Proof</h3>
                  <strong>4.0 / 5.0</strong>
                </div>

                <div className="criterion-line">
                  <span></span>
                </div>

                <p className="criterion-description">
                  Final answer provided sufficient evidence
                  for auxiliary space requirements.
                </p>

                <div className="criterion-result">
                  <span>☐ Grader Score: 4.0 / 5.0</span>
                  <span className="confidence-success">
                    ✓ High confidence
                  </span>
                </div>

                <div className="criterion-evidence">
                  Answer correctly identifies O(1)
                  auxiliary space.
                </div>
              </div>

              <div className="total-score">
                <span>Total AI Score</span>
                <strong>8.5 / 10</strong>
              </div>

              <div className="override-section">
                <label htmlFor="override">
                  Instructor Manual Adjustment (Optional Override)
                </label>
                <input
                  id="override"
                  type="text"
                  placeholder="e.g. 9 / 10"
                  value={override}
                  onChange={(e) => setOverride(e.target.value)}
                />
              </div>
            </section>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
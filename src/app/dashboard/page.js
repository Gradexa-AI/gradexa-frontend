"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../../components/header/header";
import Footer from "../../components/footer/footer";

const assessments = [
  {
    course: "CS301: Algorithms (Midterm)",
    submissions: "45/45",
    confidence: "99.1%",
    status: "Completed",
    action: "Audit Batch",
  },
  {
    course: "SE402: Software Architecture",
    submissions: "38/42",
    confidence: "94.5%",
    status: "OCR Processing",
    action: "View Stream",
  },
  {
    course: "EE210: Digital Logic Design",
    submissions: "60/60",
    confidence: "98.8%",
    status: "Completed",
    action: "Audit Batch",
  },
];

export default function Dashboard() {
  const router = useRouter();
  const [courseTitle, setCourseTitle] = useState("");
  const [rubric, setRubric] = useState("");
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      courseTitle,
      rubric,
      file,
    });
    alert("Save Rubric & Queue Batch");
  };

  return (
    <>
      <Header />

      <div className="breadcrumb-bar">
        <div className="main-container">
          <span>Home</span>
          <span className="slash">/</span>
          <span className="breadcrumb-current">Teacher Portal</span>
        </div>
      </div>

      <main className="dashboard-background">
        <div className="main-container">

          <div className="dashboard-title-row">
            <h1>Instructor Evaluation Dashboard</h1>

            <button
              className="ocr-button"
              onClick={() => router.push("/ocr")}
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 7V5a2 2 0 0 1 2-2h2" />
                <path d="M17 3h2a2 2 0 0 1 2 2v2" />
                <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
                <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
                <line x1="4" y1="12" x2="20" y2="12" />
              </svg>
              Run OCR Evaluation Batch
            </button>
          </div>

          <section className="stats-row">

            <div className="stat-box">
              <div className="stat-header">
                <span>
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2 2 7l10 5 10-5-10-5Z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                  ACTIVE BATCHES
                </span>
                <small className="green-change">▲ 1</small>
              </div>
              <div className="stat-number">4 Courses</div>
            </div>

            <div className="stat-box">
              <div className="stat-header">
                <span>
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                    <path d="M14 2v6h6" />
                    <path d="m9 15 2 2 4-4" />
                  </svg>
                  TOTAL EVALUATED
                </span>
                <small className="green-change">▲ 84 TODAY</small>
              </div>
              <div className="stat-number">1,248 Scripts</div>
            </div>

            <div className="stat-box">
              <div className="stat-header">
                <span>
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="5" />
                    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
                  </svg>
                  AVG. ACCURACY
                </span>
                <small className="green-change">▲ 0.3%</small>
              </div>
              <div className="stat-number">98.4%</div>
            </div>

            <div className="stat-box">
              <div className="stat-header">
                <span>
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 3v18" />
                    <path d="M5 4h11l-2 4 2 4H5" />
                  </svg>
                  PENDING APPEALS
                </span>
                <small className="red-change">▼ 2</small>
              </div>
              <div className="stat-number">3 Items</div>
            </div>

          </section>

          <section className="white-card assessment-section">
            <div className="section-heading">
              <h2>Active Assessment Executions</h2>
            </div>

            <div className="table-container">
              <table className="assessment-table">
                <thead>
                  <tr>
                    <th>COURSE / EXAM TITLE</th>
                    <th>SUBMISSIONS</th>
                    <th>OCR CONFIDENCE</th>
                    <th>STATUS</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {assessments.map((assessment, index) => (
                    <tr key={index}>
                      <td className="course-title">{assessment.course}</td>
                      <td>{assessment.submissions}</td>
                      <td>{assessment.confidence}</td>
                      <td>
                        {assessment.status === "Completed" ? (
                          <span className="completed-status">
                            <i></i>
                            Completed
                          </span>
                        ) : (
                          <span className="processing-status">
                            <i></i>
                            OCR Processing
                          </span>
                        )}
                      </td>
                      <td>
                        <button
                          className="audit-button"
                          onClick={() => router.push("/ocr")}
                        >
                          {assessment.action}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="white-card rubric-section">
            <div className="section-heading">
              <h2>Quick Upload &amp; Rubric Setup</h2>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="rubric-top-grid">

                <div className="input-group">
                  <label htmlFor="course">Course Title</label>
                  <input
                    id="course"
                    type="text"
                    placeholder="e.g. CS101 Introduction to Computing"
                    value={courseTitle}
                    onChange={(e) => setCourseTitle(e.target.value)}
                  />
                </div>

                <div className="input-group">
                  <label htmlFor="submission">
                    Target Submission Batch (.zip / .pdf)
                  </label>
                  <div className="file-input-wrapper">
                    <input
                      id="submission"
                      type="file"
                      accept=".zip,.pdf"
                      onChange={(e) =>
                        setFile(e.target.files?.[0] || null)
                      }
                    />
                  </div>
                </div>

              </div>

              <div className="rubric-input-group">
                <label htmlFor="rubric">
                  System Assessment Rubric (Structured Criteria)
                </label>
                <textarea
                  id="rubric"
                  placeholder="Enter scoring criteria, point allocations, and key terminology expectations..."
                  value={rubric}
                  onChange={(e) => setRubric(e.target.value)}
                />
              </div>

              <button type="submit" className="save-rubric-button">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" />
                  <path d="M17 21v-8H7v8" />
                  <path d="M7 3v5h8" />
                </svg>
                Save Rubric &amp; Queue Batch
              </button>
            </form>
          </section>

        </div>
      </main>

      <Footer />
    </>
  );
}
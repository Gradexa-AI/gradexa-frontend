
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "../../components/header/header";
import Footer from "../../components/footer/footer";

const assessments = [
  {
    id: 1,
    course: "CS301: Algorithms",
    exam: "Midterm Examination",
    submissions: "45 / 45",
    confidence: "99.1%",
    status: "Completed",
  },
  {
    id: 2,
    course: "SE402: Software Architecture",
    exam: "Assignment 02",
    submissions: "38 / 42",
    confidence: "94.5%",
    status: "Processing",
  },
  {
    id: 3,
    course: "EE210: Digital Logic Design",
    exam: "Final Examination",
    submissions: "60 / 60",
    confidence: "98.8%",
    status: "Completed",
  },
];

const stats = [
  {
    label: "Active Courses",
    value: "04",
    note: "Courses assigned",
    icon: "▤",
    color: "blue",
  },
  {
    label: "Evaluated Scripts",
    value: "1,248",
    note: "+84 evaluated today",
    icon: "▣",
    color: "purple",
  },
  {
    label: "Average Accuracy",
    value: "98.4%",
    note: "Across evaluated scripts",
    icon: "◎",
    color: "green",
  },
  {
    label: "Pending Reviews",
    value: "03",
    note: "Require your attention",
    icon: "◷",
    color: "orange",
  },
];

export default function TeacherDashboard() {
  const router = useRouter();

  const [courseTitle, setCourseTitle] = useState("");
  const [rubric, setRubric] = useState("");
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!courseTitle.trim() || !rubric.trim() || !file) {
      alert("Please complete all fields and select a file.");
      return;
    }

    // Temporary frontend handling.
    // Connect this form to the backend when the upload API is ready.
    console.log({
      courseTitle,
      rubric,
      file,
    });

    alert("Your assessment details are ready to be submitted.");

    setCourseTitle("");
    setRubric("");
    setFile(null);
    e.target.reset();
  };

  return (
    <>
      <Header />

      <main className="teacher-dashboard">
        <div className="teacher-dashboard-container">

          {/* Breadcrumb */}
          <div className="teacher-breadcrumb">
            <span>Home</span>
            <span>/</span>
            <strong>Teacher Dashboard</strong>
          </div>

          {/* Page heading */}
          <section className="teacher-welcome">
            <div>
              <span className="teacher-eyebrow">TEACHER PORTAL</span>
              <h1>Welcome to your Dashboard</h1>
              <p>
                Manage your courses, evaluate assessments, and monitor
                student performance from one place.
              </p>
            </div>

            <button
              className="teacher-primary-button"
              onClick={() => router.push("/ocr")}
            >
              <span>＋</span>
              Run OCR Evaluation
            </button>
          </section>

          {/* Statistics */}
          <section className="teacher-stats-grid">
            {stats.map((stat) => (
              <div className="teacher-stat-card" key={stat.label}>
                <div className="teacher-stat-top">
                  <span className={`teacher-stat-icon ${stat.color}`}>
                    {stat.icon}
                  </span>
                  <span className="teacher-stat-label">
                    {stat.label}
                  </span>
                </div>

                <h2>{stat.value}</h2>
                <p>{stat.note}</p>
              </div>
            ))}
          </section>

          {/* Assessments */}
          <section className="teacher-panel">
            <div className="teacher-panel-heading">
              <div>
                <h2>Recent Assessment Activity</h2>
                <p>Monitor your latest assessment batches.</p>
              </div>

              <button
                className="teacher-text-button"
                onClick={() => router.push("/ocr")}
              >
                View all
                <span> →</span>
              </button>
            </div>

            <div className="teacher-table-wrapper">
              <table className="teacher-assessment-table">
                <thead>
                  <tr>
                    <th>COURSE / ASSESSMENT</th>
                    <th>SUBMISSIONS</th>
                    <th>OCR CONFIDENCE</th>
                    <th>STATUS</th>
                    <th>ACTION</th>
                  </tr>
                </thead>

                <tbody>
                  {assessments.map((assessment) => (
                    <tr key={assessment.id}>
                      <td>
                        <div className="teacher-course-name">
                          {assessment.course}
                        </div>
                        <div className="teacher-exam-name">
                          {assessment.exam}
                        </div>
                      </td>

                      <td>{assessment.submissions}</td>

                      <td>
                        <strong className="teacher-confidence">
                          {assessment.confidence}
                        </strong>
                      </td>

                      <td>
                        <span
                          className={`teacher-status ${
                            assessment.status === "Completed"
                              ? "completed"
                              : "processing"
                          }`}
                        >
                          <i />
                          {assessment.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="teacher-view-button"
                          onClick={() => router.push("/ocr")}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Upload and rubric */}
          <section className="teacher-panel teacher-upload-panel">
            <div className="teacher-panel-heading">
              <div>
                <h2>Upload Assessment & Set Rubric</h2>
                <p>
                  Add an assessment file and provide its grading criteria.
                </p>
              </div>
              <span className="teacher-panel-icon">✎</span>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="teacher-form-grid">

                <div className="teacher-form-group">
                  <label htmlFor="teacher-course">
                    Course or Assessment Title
                  </label>
                  <input
                    id="teacher-course"
                    type="text"
                    placeholder="e.g. CS101 Introduction to Computing"
                    value={courseTitle}
                    onChange={(e) => setCourseTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="teacher-form-group">
                  <label htmlFor="teacher-file">
                    Upload Submission Batch
                  </label>

                  <input
                    id="teacher-file"
                    type="file"
                    accept=".zip,.pdf"
                    onChange={(e) =>
                      setFile(e.target.files?.[0] || null)
                    }
                    required
                  />

                  <small>Supported formats: PDF and ZIP</small>
                </div>

              </div>

              <div className="teacher-form-group teacher-rubric-group">
                <label htmlFor="teacher-rubric">
                  Grading Rubric and Assessment Criteria
                </label>
                <textarea
                  id="teacher-rubric"
                  placeholder="Enter marking criteria, point allocations, expected concepts, and important keywords..."
                  value={rubric}
                  onChange={(e) => setRubric(e.target.value)}
                  required
                />
              </div>

              <div className="teacher-form-footer">
                <p>
                  <span>ⓘ</span>
                  Your rubric will guide the AI-assisted grading process.
                </p>

                <button
                  type="submit"
                  className="teacher-primary-button"
                >
                  Save Rubric & Continue
                  <span> →</span>
                </button>
              </div>
            </form>
          </section>

        </div>
      </main>

      <Footer />
    </>
  );
}

import { useState } from "react";

function App() {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyzeResume = async () => {
    if (!resume) {
      setError("Please upload a resume PDF.");
      return;
    }

    if (!jobDescription.trim()) {
      setError("Please enter a job description.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    const formData = new FormData();

    formData.append("resume", resume);
    formData.append("job_description", jobDescription);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/analyze",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Analysis failed");
      }

      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-black">

      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="mx-auto max-w-4xl px-6 py-8">
          <h1 className="text-2xl font-semibold">
            Resume Analyzer
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Analyze your resume against a job description
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-12">

        <div className="space-y-6">

          {/* Resume Upload */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Resume
            </label>

            <label
              htmlFor="resume"
              className="flex h-14 cursor-pointer items-center rounded-lg border border-gray-300 px-4 text-sm hover:bg-gray-50"
            >
              {resume ? resume.name : "Upload Resume PDF"}
            </label>

            <input
              id="resume"
              type="file"
              accept=".pdf"
              className="hidden"
              onChange={(e) => {
                setResume(e.target.files[0]);
                setError("");
              }}
            />
          </div>

          {/* Job Description */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Job Description
            </label>

            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here..."
              className="h-64 w-full resize-none rounded-lg border border-gray-300 p-4 text-sm outline-none placeholder:text-gray-400 focus:border-black"
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-sm text-red-600">
              {error}
            </p>
          )}

          {/* Analyze Button */}
          <button
            onClick={analyzeResume}
            disabled={loading}
            className="w-full rounded-lg bg-black py-3 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Analyzing..." : "Analyze Resume"}
          </button>

        </div>

        {/* Backend Result */}
        {result && (
          <div className="mt-12 border-t border-gray-200 pt-8">

            <h2 className="text-xl font-semibold">
              Analysis Result
            </h2>

            {/* Score */}
            <div className="mt-6 rounded-lg border border-gray-200 p-6">
              <p className="text-sm text-gray-500">
                Match Score
              </p>

              <p className="mt-2 text-5xl font-semibold">
                {result.score}
                <span className="text-xl text-gray-400">
                  /100
                </span>
              </p>

              <p className="mt-4 text-gray-600">
                {result.summary}
              </p>
            </div>

            {/* Matched Skills */}
            <ResultSection
              title="Matched Skills"
              items={result.matched_skills}
            />

            {/* Missing Skills */}
            <ResultSection
              title="Missing Skills"
              items={result.missing_skills}
            />

            {/* Strengths */}
            <ResultSection
              title="Strengths"
              items={result.strengths}
            />

            {/* Weaknesses */}
            <ResultSection
              title="Weaknesses"
              items={result.weaknesses}
            />

            {/* Suggestions */}
            <ResultSection
              title="Suggestions"
              items={result.suggestions}
            />

          </div>
        )}

      </main>
    </div>
  );
}


function ResultSection({ title, items }) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className="mt-8">

      <h3 className="text-lg font-medium">
        {title}
      </h3>

      <ul className="mt-3 space-y-2">
        {items.map((item, index) => (
          <li
            key={index}
            className="rounded-md border border-gray-200 px-4 py-3 text-sm text-gray-700"
          >
            {item}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;
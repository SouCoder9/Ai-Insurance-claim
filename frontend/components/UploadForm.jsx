"use client";
import { useState } from "react";
import API from "../services/api";
import FileUploadBox from "./FileUploadBox";
import ProgressLoader from "./ProgressLoader";
import ResultCard from "./ResultCard";

export default function UploadForm() {
  const [files, setFiles] = useState({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    setFiles({ ...files, [e.target.name]: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const form = new FormData();
      form.append("name", name);
      form.append("email", email);
      form.append("police_report", files.police_report);
      form.append("estimate_report", files.estimate_report);
      form.append("damage_image", files.damage_image);
      const res = await API.post("/upload", form);
      const claimId = res.data._id;
      const aiRes = await API.post(`/process/${claimId}`);
      setResult(aiRes.data);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
          Full Name <span className="text-error">*</span>
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          Email Address <span className="text-error">*</span>
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
        />
      </div>

      <FileUploadBox
        label="Police Report"
        name="police_report"
        onChange={handleFileChange}
        file={files.police_report}
        required
      />
      <FileUploadBox
        label="Estimate Report"
        name="estimate_report"
        onChange={handleFileChange}
        file={files.estimate_report}
        required
      />
      <FileUploadBox
        label="Damage Image"
        name="damage_image"
        onChange={handleFileChange}
        file={files.damage_image}
        required
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-primary text-white px-4 py-3 rounded-md font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Processing..." : "Submit Claim"}
      </button>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-error text-sm">{error}</p>
        </div>
      )}

      {loading && <ProgressLoader message="Processing your claim..." />}

      {result && <ResultCard result={result} title="Claim Processed Successfully!" />}
    </form>
  );
}
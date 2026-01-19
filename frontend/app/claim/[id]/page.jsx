"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import API from "../../../services/api";
import ClaimStatusBadge from "../../../components/ClaimStatusBadge";

export default function ClaimDetail() {
  const params = useParams();
  const [claim, setClaim] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClaim = async () => {
      try {
        const res = await API.get(`/${params.id}`);
        setClaim(res.data);
      } catch (err) {
        setError(err.response?.data?.error || err.message);
      } finally {
        setLoading(false);
      }
    };
    if (params.id) {
      fetchClaim();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background py-8 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <Link href="/dashboard" className="text-primary hover:text-blue-700">
              ← Back to Dashboard
            </Link>
          </div>
          <div className="p-4 bg-red-50 border border-red-200 rounded-md">
            <p className="text-error">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!claim) {
    return (
      <div className="min-h-screen bg-background py-8 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <Link href="/dashboard" className="text-primary hover:text-blue-700">
              ← Back to Dashboard
            </Link>
          </div>
          <p className="text-gray-500">Claim not found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link href="/dashboard" className="text-primary hover:text-blue-700">
            ← Back to Dashboard
          </Link>
        </div>

        <div className="bg-card border border-gray-200 rounded-lg p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-900">
              Claim #{claim._id.slice(-8)}
            </h1>
            <ClaimStatusBadge status={claim.status} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Customer Info</h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-500">Name</label>
                  <p className="text-gray-900">{claim.name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500">Email</label>
                  <p className="text-gray-900">{claim.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500">Date</label>
                  <p className="text-gray-900">{new Date(claim.createdAt).toLocaleString()}</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Claim Summary</h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-500">AI Decision</label>
                  <p className="text-gray-900">{claim.aiResult?.decision || "Pending"}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500">Fraud Risk</label>
                  <p className="text-gray-900">{claim.aiResult?.fraudRisk || "N/A"}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500">Payout</label>
                  <p className="text-gray-900">{claim.aiResult?.payout || "N/A"}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Documents</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-500">Police Report PDF</label>
                <p className="text-gray-900">{claim.policeReport ? claim.policeReport.split('/').pop() : "Not uploaded"}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500">Repair Estimate PDF</label>
                <p className="text-gray-900">{claim.estimateReport ? claim.estimateReport.split('/').pop() : "Not uploaded"}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500">Damage Photo</label>
                <p className="text-gray-900">{claim.damageImage ? claim.damageImage.split('/').pop() : "Not uploaded"}</p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Timeline</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-500">Submitted</label>
                <p className="text-gray-900">{new Date(claim.createdAt).toLocaleString()}</p>
              </div>
              {claim.status === 'completed' && (
                <div>
                  <label className="block text-sm font-medium text-gray-500">Processed</label>
                  <p className="text-gray-900">{new Date(claim.updatedAt).toLocaleString()}</p>
                </div>
              )}
            </div>
          </div>

          {claim.aiResult && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">AI Analysis</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500">Extracted Text</label>
                  <p className="text-gray-900">{claim.aiResult.extractedText || "N/A"}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500">Vision Results</label>
                  <p className="text-gray-900">{claim.aiResult.visionResults || "N/A"}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500">LLM Reasoning</label>
                  <p className="text-gray-900">{claim.aiResult.llmReasoning || "N/A"}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
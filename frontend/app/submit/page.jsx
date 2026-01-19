"use client";
import UploadForm from "../../components/UploadForm";
import UploadCard from "../../components/UploadCard";

export default function Submit() {
  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <UploadCard>
        <UploadForm />
      </UploadCard>
    </div>
  );
}
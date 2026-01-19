"use client";
import { useState, useRef } from "react";

export default function FileUploadBox({ label, name, onChange, file, required = false }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      onChange({ target: { name, files: [files[0]] } });
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label} {required && <span className="text-error">*</span>}
      </label>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
          isDragOver
            ? "border-primary bg-blue-50"
            : file
            ? "border-success bg-green-50"
            : "border-gray-300 hover:border-primary"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          name={name}
          onChange={onChange}
          required={required}
          className="hidden"
        />
        {file ? (
          <div className="space-y-2">
            <div className="text-success text-2xl">✓</div>
            <p className="text-sm text-gray-600">{file.name}</p>
            <p className="text-xs text-gray-500">Click to change file</p>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="text-gray-400 text-2xl">📎</div>
            <p className="text-sm text-gray-600">
              Drag and drop your file here, or click to browse
            </p>
            <p className="text-xs text-gray-500">Supported formats: PDF, JPG, PNG</p>
          </div>
        )}
      </div>
    </div>
  );
}
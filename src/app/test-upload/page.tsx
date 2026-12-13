
"use client";

import { useState } from "react";

export default function TestUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];

    if (!selected) return;

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setImageUrl("");
    setMessage("");
  }

  async function handleUpload() {
    if (!file) {
      setMessage("Please select an image first.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/cloudinary/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Upload failed");
      }

      setImageUrl(data.imageUrl);
      setMessage("Image uploaded successfully!");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-xl rounded-2xl bg-slate-900 p-8 space-y-6">
        <h1 className="text-3xl font-bold">
          Cloudinary Upload Tester
        </h1>

        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="block w-full text-sm"
        />

        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="w-full max-h-80 object-contain rounded-xl"
          />
        )}

        <button
          onClick={handleUpload}
          disabled={!file || loading}
          className="w-full rounded-xl bg-blue-600 p-3 font-semibold disabled:opacity-50"
        >
          {loading ? "Uploading..." : "Upload Image"}
        </button>

        {message && (
          <p className="text-sm text-green-400">{message}</p>
        )}

        {imageUrl && (
          <div className="space-y-3">
            <h2 className="font-semibold">Uploaded Image URL</h2>

            <input
              readOnly
              value={imageUrl}
              className="w-full rounded-lg bg-slate-800 p-3 text-xs"
            />

            <img
              src={imageUrl}
              alt="Uploaded to Cloudinary"
              className="w-full rounded-xl"
            />
          </div>
        )}
      </div>
    </main>
  );
}

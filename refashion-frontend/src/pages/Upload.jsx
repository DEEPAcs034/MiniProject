import { useCallback, useRef, useState } from 'react';
import axiosInstance from '../api/axiosConfig.js';
import Button from '../components/Button.jsx';
import useAuth from '../hooks/useAuth.js';

const UploadPage = () => {
  const { user, token } = useAuth();
  const [file, setFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: null, message: '' });
  const inputRef = useRef(null);

  const resetStatus = () => setStatus({ type: null, message: '' });

  const handleFileChange = useCallback((event) => {
    resetStatus();
    const nextFile = event.target.files?.[0];
    setFile(nextFile ?? null);
  }, []);

  const handleDrop = useCallback((event) => {
    event.preventDefault();
    resetStatus();
    const droppedFile = event.dataTransfer.files?.[0];
    if (droppedFile) {
      setFile(droppedFile);
    }
  }, []);

  const handleDragOver = useCallback((event) => {
    event.preventDefault();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!file) {
      setStatus({ type: 'error', message: 'Please select a file to upload.' });
      return;
    }
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });
    try {
      const formData = new FormData();
      formData.append('file', file);
      const headers = {};
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      await axiosInstance.post('/upload', formData, {
        headers: {
          ...headers,
          'Content-Type': 'multipart/form-data',
        },
      });
      setStatus({
        type: 'success',
        message: 'Upload successful! Your item will appear in the marketplace shortly.',
      });
      setFile(null);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    } catch (error) {
      const message =
        error?.response?.data?.detail ||
        error?.message ||
        'Upload failed. Please try again or check your connection.';
      setStatus({ type: 'error', message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold text-gray-900">Upload Your Cloth</h1>
        <p className="text-sm text-gray-600">
          Share the story of your garment and give it a new life. Accepted formats: JPG, PNG, HEIC.
        </p>
        {user && (
          <div className="inline-flex items-center space-x-2 rounded-full bg-brand-light px-4 py-2 text-sm text-brand-dark">
            <span>Logged in as</span>
            <strong>{user.name ?? user.email}</strong>
          </div>
        )}
      </header>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col space-y-6 rounded-3xl border border-dashed border-brand/40 bg-white p-8 shadow"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-brand-light text-brand">
            <span className="text-xl font-semibold">Upload</span>
          </div>
          <div>
            <p className="text-lg font-semibold text-gray-900">Drag &amp; drop your cloth photo</p>
            <p className="mt-1 text-sm text-gray-500">High-quality photos help buyers fall in love!</p>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            id="fileUpload"
          />
          <div className="flex flex-col items-center space-y-3">
            <Button type="button" onClick={() => inputRef.current?.click()}>
              {file ? 'Choose another file' : 'Browse Files'}
            </Button>
            {file && (
              <span className="text-sm text-gray-600">
                Selected file: <strong>{file.name}</strong>
              </span>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-500">
            Tip: Include info about condition, brand, and why you love this piece.
          </p>
          <Button type="submit" size="lg" disabled={isSubmitting}>
            {isSubmitting ? 'Uploading...' : 'Upload Item'}
          </Button>
        </div>
        {status.type && (
          <div
            className={`rounded-2xl px-4 py-3 text-sm ${
              status.type === 'success'
                ? 'bg-brand-light text-brand-dark'
                : 'bg-red-50 text-red-600'
            }`}
          >
            {status.message}
          </div>
        )}
      </form>
    </section>
  );
};

export default UploadPage;


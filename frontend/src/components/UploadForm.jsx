// frontend/src/components/UploadForm.jsx
import React, { useState } from 'react';
import { uploadDocument } from '../services/api';

const UploadForm = ({ onUploadSuccess }) => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState(null);
  const [isError, setIsError] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage(null);
    setIsError(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setMessage("Please select a file first.");
      setIsError(true);
      return;
    }

    try {
      await uploadDocument(file);
      setMessage('File uploaded successfully!');
      setIsError(false);
      setFile(null);
      document.getElementById('fileInput').value = ""; 
      onUploadSuccess(); // Trigger refresh in parent
    } catch (err) {
      setMessage(err.response?.data?.error || "Upload failed");
      setIsError(true);
    }
  };

  return (
    <div className="card">
      <h2>Upload New Document</h2>
      <form onSubmit={handleSubmit} className="upload-form">
        <input 
          id="fileInput"
          className="file-input"
          type="file" 
          accept="application/pdf" 
          onChange={handleFileChange} 
        />
        <button type="submit" className="btn-upload" disabled={!file}>
          Upload PDF
        </button>
      </form>
      
      {message && (
        <div className={`message ${isError ? 'error' : 'success'}`}>
          {message}
        </div>
      )}
    </div>
  );
};

export default UploadForm;
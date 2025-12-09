// frontend/src/components/DocumentList.jsx
import React from 'react';
import { getDownloadUrl, deleteDocument } from '../services/api';

const DocumentList = ({ documents, onDeleteSuccess }) => {
  
  const handleDelete = async (id) => {
    if(!window.confirm("Are you sure you want to delete this file?")) return;
    try {
      await deleteDocument(id);
      onDeleteSuccess();
    } catch (err) {
      alert("Failed to delete file");
    }
  };

  const formatSize = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="card">
      <h2>Your Documents</h2>
      {documents.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#888' }}>No documents uploaded yet.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Filename</th>
                <th>Size</th>
                <th>Upload Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((doc) => (
                <tr key={doc.id}>
                  <td><span style={{ fontWeight: '500' }}>{doc.filename}</span></td>
                  <td>{formatSize(doc.size)}</td>
                  <td>{new Date(doc.created_at).toLocaleDateString()}</td>
                  <td className="actions">
                    <button 
                      onClick={() => window.open(getDownloadUrl(doc.id), '_blank')} 
                      className="btn-download"
                    >
                      Download
                    </button>
                    <button 
                      onClick={() => handleDelete(doc.id)} 
                      className="btn-delete"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DocumentList;
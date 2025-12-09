// frontend/src/App.jsx
import { useState, useEffect } from 'react';
import { fetchDocuments } from './services/api';
import Header from './components/Header';
import UploadForm from './components/UploadForm';
import DocumentList from './components/DocumentList';
import './App.css';

function App() {
  const [documents, setDocuments] = useState([]);

  const loadDocuments = async () => {
    try {
      const data = await fetchDocuments();
      setDocuments(data);
    } catch (err) {
      console.error("Error fetching docs", err);
    }
  };

  // Initial Load
  useEffect(() => {
    loadDocuments();
  }, []);

  return (
    <div className="container">
      <Header />
      <UploadForm onUploadSuccess={loadDocuments} />
      <DocumentList documents={documents} onDeleteSuccess={loadDocuments} />
    </div>
  );
}

export default App;
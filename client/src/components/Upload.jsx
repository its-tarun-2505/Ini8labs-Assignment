import { useEffect, useState, useCallback, useRef } from "react";
import { uploadFile, getFiles, deleteFile } from "../api";
import UploadSection from "./UploadSection";
import DocumentList from "./DocumentList";
import styles from './upload.module.css';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [docs, setDocs] = useState([]);
  const [message, setMessage] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const loadFiles = async () => {
    try {
      const data = await getFiles();
      setDocs(data);
    } catch (error) {
      setMessage('Failed to load documents');
    }
  };

  useEffect(() => {
    loadFiles();
  }, []);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      setMessage("");
    }, 5000);
    return () => clearTimeout(timer);
  }, [message]);

  const handleFileSelect = useCallback((selectedFile) => {
    if (selectedFile && selectedFile.type === 'application/pdf') {
      const url = URL.createObjectURL(selectedFile);
      setFile(selectedFile);
      setPreviewUrl(url);
    } else {
      setMessage('Please select a valid PDF file');
      setFile(null);
      setPreviewUrl('');
    }
  }, []);

  const handleUpload = async () => {
    if (!file) return setMessage("Please select a PDF file");

    try {
      const formData = new FormData();
      formData.append("file", file);
      await uploadFile(formData);
      setMessage("File uploaded successfully!");
      setFile(null);
      setPreviewUrl('');
      if (fileInputRef.current) fileInputRef.current.value = '';
      loadFiles();
    } catch (error) {
      setMessage("Upload failed. Please try again.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteFile(id);
      setMessage("File deleted successfully");
      loadFiles();
    } catch (error) {
      setMessage("Delete failed");
    }
  };

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    handleFileSelect(droppedFile);
  }, [handleFileSelect]);

  const removePreview = useCallback(() => {
    setFile(null);
    setPreviewUrl('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  return (
    <div className={styles.appContainer}>
      <div className={styles.header}>
        <h1 className={styles.title}>📋 Medical Documents</h1>
      </div>

      <UploadSection
        file={file}
        previewUrl={previewUrl}
        onFileSelect={handleFileSelect}
        onUpload={handleUpload}
        message={message}
        isDragging={isDragging}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onRemovePreview={removePreview}
        fileInputRef={fileInputRef}
      />

      <div>
        <h2 className={styles.sectionTitle}>📁 Your Documents</h2>
        <DocumentList docs={docs} onDelete={handleDelete} />
      </div>
    </div>
  );
}

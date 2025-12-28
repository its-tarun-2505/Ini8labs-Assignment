import styles from './upload.module.css';

export default function UploadSection({
  file,
  previewUrl,
  onFileSelect,
  onUpload,
  message,
  isDragging,
  onDragOver,
  onDragLeave,
  onDrop,
  onRemovePreview,
  fileInputRef
}) {
  return (
    <div className={styles.uploadSection}>
      <div 
        className={`${styles.uploadZone} ${isDragging ? 'dragover' : ''}`}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf"
          className={styles.fileInput}
          onChange={(e) => onFileSelect(e.target.files[0])}
        />
        <div className={styles.uploadIcon}>📄</div>
        <div className={styles.uploadLabel}>
          {isDragging ? 'Drop PDF here' : 'Click or drag PDF to upload'}
        </div>
        <div className={styles.uploadSubtext}>Supports .pdf files up to 10MB</div>
      </div>

      {previewUrl && (
        <div className={`${styles.previewContainer} ${styles.show}`}>
          <div className={styles.previewArea}>
            <iframe 
              src={previewUrl + '#view=FitH'} 
              className={styles.pdfPreviewUpload}
              title="PDF Preview"
            />
            <div className={styles.previewActions}>
              <button 
                className={styles.previewRemove}
                onClick={onRemovePreview}
              >
                ✕ Remove
              </button>
            </div>
          </div>
        </div>
      )}

      <div className={styles.uploadActions}>
        {previewUrl && (
          <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={onUpload}>
            ✅ Upload PDF
          </button>
        )}
      </div>

      {message && (
        <div className={`${styles.message} ${message.includes('success') ? styles.success : styles.error}`}>
          {message}
        </div>
      )}
    </div>
  );
}

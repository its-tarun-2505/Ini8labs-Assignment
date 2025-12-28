import styles from './upload.module.css';

export default function DocumentList({ docs, onDelete }) {
  return (
    <div className={styles.docsGrid}>
      {docs.length === 0 ? (
        <div style={{
          gridColumn: '1/-1',
          textAlign: 'center',
          padding: '4rem 2rem',
          color: '#a0aec0'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📂</div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No documents yet</h3>
          <p>Upload your first medical document above</p>
        </div>
      ) : (
        docs.map((doc) => (
          <div key={doc.id} className={styles.docCard}>
            <div className={styles.docHeader}>
              <div className={styles.docName}>{doc.original_name}</div>
              <div className={styles.docMeta}>
                • {new Date(doc.created_at).toLocaleDateString()}
              </div>
            </div>
            
            <iframe
              src={`http://localhost:5000/api/documents/${doc.id}/preview#view=FitH`}
              className={styles.docPreviewSmall}
              title={`preview-${doc.id}`}
            />
            
            <div className={styles.docActions}>
              <a
                href={`http://localhost:5000/api/documents/${doc.id}/download`}
                className={`${styles.btn} ${styles.btnPrimary}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                ⬇️ Download
              </a>
              <a
                href={`http://localhost:5000/api/documents/${doc.id}/preview`}
                className={`${styles.btn} ${styles.btnOutline}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                👁️ Preview
              </a>
              <button
                className={`${styles.btn} ${styles.btnDanger}`}
                onClick={() => onDelete(doc.id)}
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

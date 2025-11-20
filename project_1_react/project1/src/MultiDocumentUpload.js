import React, { useState } from "react";

const MultiDocumentUpload = () => {
  const [files, setFiles] = useState([]);

  const handleUpload = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...selectedFiles]);
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const clearAll = () => {
    setFiles([]);
  };

  return (
    <div className="upload-box">
      <h3>Upload Documents</h3>

      <label className="upload-area">
        <input type="file" multiple onChange={handleUpload} />
        <p>Click to upload or drag-and-drop files</p>
      </label>

      <button className="clear-btn" onClick={clearAll}>
        Clear All
      </button>

      <ul className="file-list">
        {files.map((file, index) => (
          <li key={index} className="file-item">
            {file.name}
            <button className="remove-btn" onClick={() => removeFile(index)}>
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MultiDocumentUpload;

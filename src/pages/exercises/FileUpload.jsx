import { useState } from 'react';
import Navbar from '../../components/Navbar';
import { toast } from 'react-toastify';

const FileUpload = () => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [dragOver, setDragOver] = useState(false);

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles([...selectedFiles, ...files.map(file => ({
      name: file.name,
      size: file.size,
      type: file.type,
      lastModified: new Date(file.lastModified).toLocaleDateString()
    }))]);
    toast.success(`${files.length} file(s) selected`);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    setSelectedFiles([...selectedFiles, ...files.map(file => ({
      name: file.name,
      size: file.size,
      type: file.type,
      lastModified: new Date(file.lastModified).toLocaleDateString()
    }))]);
    toast.success(`${files.length} file(s) dropped`);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const clearFiles = () => {
    setSelectedFiles([]);
    toast.info('Files cleared');
  };

  const validateFileType = (file) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf', 'text/plain'];
    return allowedTypes.includes(file.type);
  };

  return (
    <>
      <Navbar />
      <div className="container my-5">
        <h1 className="mb-4">File Upload Exercise</h1>
        
        <div className="exercise-section">
          <h3>Documentation</h3>
          <div className="card mb-4">
            <div className="card-body">
              <h5>What you'll learn:</h5>
              <ul>
                <li>Uploading files using file input</li>
                <li>Handling drag and drop file uploads</li>
                <li>Multiple file uploads</li>
                <li>File type validation</li>
                <li>Displaying file information</li>
              </ul>
              
              <h5 className="mt-3">Common Automation Scenarios:</h5>
              <ul>
                <li>Upload single file</li>
                <li>Upload multiple files</li>
                <li>Verify file upload success</li>
                <li>Handle file type restrictions</li>
                <li>Verify file size limits</li>
              </ul>
              
              <h5 className="mt-3">Locator Strategies:</h5>
              <pre className="bg-light p-3 rounded">
{`// Upload file using sendKeys
WebElement fileInput = driver.findElement(By.id("fileUpload"));
fileInput.sendKeys("C:\\\\path\\\\to\\\\file.txt");

// Upload multiple files
fileInput.sendKeys("C:\\\\file1.txt\\nC:\\\\file2.txt");

// Verify file upload
WebElement fileName = driver.findElement(By.id("fileName"));
String uploadedFile = fileName.getText();

// Using JavaScript for hidden file inputs
JavascriptExecutor js = (JavascriptExecutor) driver;
js.executeScript("document.getElementById('fileUpload').style.display='block'");
fileInput.sendKeys("C:\\\\path\\\\to\\\\file.txt");`}
              </pre>
            </div>
          </div>
        </div>

        <div className="exercise-section">
          <h3>Interactive Examples</h3>
          
          <div className="exercise-demo">
            <h5>Basic File Upload</h5>
            <input
              type="file"
              className="form-control mb-3"
              id="basicFileUpload"
              onChange={handleFileSelect}
            />
            <p className="text-muted">Select a file to upload</p>
          </div>

          <div className="exercise-demo">
            <h5>Multiple File Upload</h5>
            <input
              type="file"
              className="form-control mb-3"
              id="multipleFileUpload"
              multiple
              onChange={handleFileSelect}
            />
            <p className="text-muted">Hold Ctrl/Cmd to select multiple files</p>
          </div>

          <div className="exercise-demo">
            <h5>File Upload with Type Restriction</h5>
            <input
              type="file"
              className="form-control mb-3"
              id="restrictedFileUpload"
              accept=".jpg,.jpeg,.png,.pdf"
              onChange={(e) => {
                const files = Array.from(e.target.files);
                const invalidFiles = files.filter(file => !validateFileType(file));
                if (invalidFiles.length > 0) {
                  toast.error('Some files are not allowed. Only JPG, PNG, and PDF files are accepted.');
                } else {
                  handleFileSelect(e);
                }
              }}
            />
            <p className="text-muted">Only JPG, PNG, and PDF files are allowed</p>
          </div>

          <div className="exercise-demo">
            <h5>Drag & Drop File Upload</h5>
            <div
              id="dragDropZone"
              className={`drop-zone ${dragOver ? 'drag-over' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <p className="mb-2">📁 Drag and drop files here</p>
              <p className="text-muted">or</p>
              <input
                type="file"
                className="form-control"
                id="dragDropFileUpload"
                multiple
                onChange={handleFileSelect}
                style={{ maxWidth: '300px', margin: '0 auto' }}
              />
            </div>
          </div>

          <div className="exercise-demo">
            <h5>Uploaded Files Information</h5>
            {selectedFiles.length > 0 ? (
              <div>
                <div className="d-flex justify-content-between mb-3">
                  <p>Total files: <strong>{selectedFiles.length}</strong></p>
                  <button className="btn btn-sm btn-outline-danger" onClick={clearFiles}>
                    Clear All
                  </button>
                </div>
                <table className="table table-striped" id="fileInfoTable">
                  <thead>
                    <tr>
                      <th>File Name</th>
                      <th>Size</th>
                      <th>Type</th>
                      <th>Last Modified</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedFiles.map((file, index) => (
                      <tr key={index}>
                        <td>{file.name}</td>
                        <td>{formatFileSize(file.size)}</td>
                        <td>{file.type || 'Unknown'}</td>
                        <td>{file.lastModified}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-muted">No files uploaded yet</p>
            )}
          </div>

          <div className="exercise-demo">
            <h5>Image Preview Upload</h5>
            <input
              type="file"
              className="form-control mb-3"
              id="imageUpload"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    const img = document.createElement('img');
                    img.src = event.target.result;
                    img.style.maxWidth = '200px';
                    img.style.maxHeight = '200px';
                    const previewDiv = document.getElementById('imagePreview');
                    if (previewDiv) {
                      previewDiv.innerHTML = '';
                      previewDiv.appendChild(img);
                    }
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />
            <div id="imagePreview" className="mt-3"></div>
            <p className="text-muted">Upload an image to see preview</p>
          </div>

          <div className="alert alert-info">
            <h5>Testing Tips:</h5>
            <ul>
              <li>Use sendKeys() with absolute file path for file upload</li>
              <li>For multiple files, use newline-separated paths</li>
              <li>Handle file input elements (they may be hidden)</li>
              <li>Verify file upload success message</li>
              <li>Check file type and size validations</li>
              <li>For drag-drop, use Actions class to simulate drag</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default FileUpload;


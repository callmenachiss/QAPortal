import Navbar from '../../components/Navbar';

const Frame = () => {
  return (
    <>
      <Navbar />
      <div className="container my-5">
        <h1 className="mb-4">Frame Exercise</h1>
        
        <div className="exercise-section">
          <h3>Documentation</h3>
          <div className="card mb-4">
            <div className="card-body">
              <h5>What you'll learn:</h5>
              <ul>
                <li>Switching to iframes</li>
                <li>Interacting with elements inside frames</li>
                <li>Switching back to default content</li>
                <li>Handling nested frames</li>
              </ul>
              
              <h5 className="mt-3">Common Automation Scenarios:</h5>
              <ul>
                <li>Switch to frame by ID, name, or index</li>
                <li>Switch to frame by WebElement</li>
                <li>Interact with elements inside frame</li>
                <li>Switch back to default content</li>
                <li>Handle nested frames</li>
              </ul>
              
              <h5 className="mt-3">Locator Strategies:</h5>
              <pre className="bg-light p-3 rounded">
{`// Switch to frame by ID
driver.switchTo().frame("frameId");

// Switch to frame by name
driver.switchTo().frame("frameName");

// Switch to frame by index
driver.switchTo().frame(0);

// Switch to frame by WebElement
WebElement frame = driver.findElement(By.id("frameId"));
driver.switchTo().frame(frame);

// Switch back to default content
driver.switchTo().defaultContent();

// Switch to parent frame
driver.switchTo().parentFrame();`}
              </pre>
            </div>
          </div>
        </div>

        <div className="exercise-section">
          <h3>Interactive Examples</h3>
          
          <div className="exercise-demo">
            <h5>Simple Iframe</h5>
            <div className="iframe-container" style={{ height: '300px', border: '1px solid #dee2e6', borderRadius: '0.375rem' }}>
              <iframe
                id="simpleFrame"
                title="Simple Frame"
                srcDoc={`
                  <html>
                    <head><title>Frame Content</title></head>
                    <body style="padding: 20px; font-family: Arial;">
                      <h3>This is inside an iframe</h3>
                      <input type="text" id="frameInput" placeholder="Enter text here" style="padding: 8px; width: 200px;">
                      <button id="frameButton" onclick="alert('Button clicked!')" style="padding: 8px 16px; margin-left: 10px;">Click Me</button>
                      <p id="frameText">This is a paragraph inside the frame.</p>
                    </body>
                  </html>
                `}
                style={{ width: '100%', height: '100%', border: 'none' }}
              ></iframe>
            </div>
            <p className="text-muted mt-2">Frame ID: <code>simpleFrame</code></p>
            <p className="text-muted">Elements inside: Input (id: frameInput), Button (id: frameButton), Text (id: frameText)</p>
          </div>

          <div className="exercise-demo">
            <h5>Iframe with Form</h5>
            <div className="iframe-container" style={{ height: '400px', border: '1px solid #dee2e6', borderRadius: '0.375rem' }}>
              <iframe
                id="formFrame"
                title="Form Frame"
                srcDoc={`
                  <html>
                    <head><title>Form Frame</title></head>
                    <body style="padding: 20px; font-family: Arial;">
                      <h3>Form Inside Frame</h3>
                      <form id="frameForm">
                        <label>Name:</label><br>
                        <input type="text" id="nameInput" name="name" style="padding: 8px; width: 200px; margin-bottom: 10px;"><br>
                        <label>Email:</label><br>
                        <input type="email" id="emailInput" name="email" style="padding: 8px; width: 200px; margin-bottom: 10px;"><br>
                        <button type="button" id="submitBtn" onclick="alert('Form submitted!')" style="padding: 8px 16px;">Submit</button>
                      </form>
                    </body>
                  </html>
                `}
                style={{ width: '100%', height: '100%', border: 'none' }}
              ></iframe>
            </div>
            <p className="text-muted mt-2">Frame ID: <code>formFrame</code></p>
          </div>

          <div className="exercise-demo">
            <h5>Nested Frames</h5>
            <div className="iframe-container" style={{ height: '400px', border: '1px solid #dee2e6', borderRadius: '0.375rem' }}>
              <iframe
                id="parentFrame"
                title="Parent Frame"
                srcDoc={`
                  <html>
                    <head><title>Parent Frame</title></head>
                    <body style="padding: 20px; font-family: Arial;">
                      <h3>Parent Frame</h3>
                      <p>This is the parent frame content.</p>
                      <iframe id="childFrame" src="about:blank" style="width: 100%; height: 150px; border: 2px solid #007bff; margin-top: 10px;">
                        <html>
                          <body style="padding: 10px;">
                            <h4>Child Frame</h4>
                            <input type="text" id="childInput" placeholder="Input in child frame" style="padding: 5px;">
                            <button id="childButton" onclick="alert('Child button clicked!')" style="padding: 5px 10px; margin-left: 5px;">Child Button</button>
                          </body>
                        </html>
                      </iframe>
                    </body>
                  </html>
                `}
                style={{ width: '100%', height: '100%', border: 'none' }}
              ></iframe>
            </div>
            <p className="text-muted mt-2">Parent Frame ID: <code>parentFrame</code>, Child Frame ID: <code>childFrame</code></p>
          </div>

          <div className="alert alert-info">
            <h5>Testing Tips:</h5>
            <ul>
              <li>Always switch to frame before interacting with elements inside it</li>
              <li>Use frame ID, name, or index to switch</li>
              <li>Switch back to default content after frame operations</li>
              <li>For nested frames, switch to parent first, then child</li>
              <li>Handle NoSuchFrameException if frame is not found</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Frame;


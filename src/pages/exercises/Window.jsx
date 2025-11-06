import { useState } from 'react';
import Navbar from '../../components/Navbar';

const Window = () => {
  const [windowCount, setWindowCount] = useState(0);

  const openNewWindow = () => {
    const newWindow = window.open('', '_blank', 'width=600,height=400');
    if (newWindow) {
      newWindow.document.write(`
        <html>
          <head><title>New Window</title></head>
          <body style="padding: 20px; font-family: Arial;">
            <h2>New Window Opened!</h2>
            <p>This is a new window for testing window handling.</p>
            <button onclick="window.close()">Close Window</button>
          </body>
        </html>
      `);
      setWindowCount(prev => prev + 1);
    }
  };

  const openNewTab = () => {
    window.open('https://www.google.com', '_blank');
    setWindowCount(prev => prev + 1);
  };

  const resizeWindow = () => {
    window.resizeTo(800, 600);
  };

  return (
    <>
      <Navbar />
      <div className="container my-5">
        <h1 className="mb-4">Window Handling Exercise</h1>
        
        <div className="exercise-section">
          <h3>Documentation</h3>
          <div className="card mb-4">
            <div className="card-body">
              <h5>What you'll learn:</h5>
              <ul>
                <li>Opening new windows and tabs</li>
                <li>Switching between multiple windows</li>
                <li>Getting window handles</li>
                <li>Closing windows</li>
                <li>Window resize and maximize scenarios</li>
              </ul>
              
              <h5 className="mt-3">Common Automation Scenarios:</h5>
              <ul>
                <li>Get current window handle</li>
                <li>Get all window handles</li>
                <li>Switch to new window</li>
                <li>Switch back to parent window</li>
                <li>Close specific window</li>
              </ul>
              
              <h5 className="mt-3">Locator Strategies:</h5>
              <pre className="bg-light p-3 rounded">
{`// Get current window handle
String parentWindow = driver.getWindowHandle();

// Get all window handles
Set<String> allWindows = driver.getWindowHandles();

// Switch to new window
for(String window : allWindows) {
    if(!window.equals(parentWindow)) {
        driver.switchTo().window(window);
        break;
    }
}

// Switch back to parent window
driver.switchTo().window(parentWindow);`}
              </pre>
            </div>
          </div>
        </div>

        <div className="exercise-section">
          <h3>Interactive Examples</h3>
          
          <div className="exercise-demo">
            <h5>Open New Window</h5>
            <button
              className="btn btn-primary me-2"
              id="openWindowBtn"
              onClick={openNewWindow}
            >
              Open New Window
            </button>
            <p>Windows opened: <strong>{windowCount}</strong></p>
            <p className="text-muted">Click the button to open a new popup window</p>
          </div>

          <div className="exercise-demo">
            <h5>Open New Tab</h5>
            <button
              className="btn btn-success me-2"
              id="openTabBtn"
              onClick={openNewTab}
            >
              Open New Tab (Google)
            </button>
            <p className="text-muted">Opens Google in a new tab</p>
          </div>

          <div className="exercise-demo">
            <h5>Window Information</h5>
            <div className="card">
              <div className="card-body">
                <p><strong>Window Size:</strong> {window.innerWidth} x {window.innerHeight}</p>
                <p><strong>Screen Size:</strong> {screen.width} x {screen.height}</p>
                <p><strong>Window Location:</strong> X: {window.screenX}, Y: {window.screenY}</p>
              </div>
            </div>
          </div>

          <div className="exercise-demo">
            <h5>Window Actions</h5>
            <button
              className="btn btn-warning me-2"
              id="resizeBtn"
              onClick={resizeWindow}
            >
              Resize Window (800x600)
            </button>
            <p className="text-muted">Note: Some browsers may block window resize operations</p>
          </div>

          <div className="alert alert-info">
            <h5>Testing Tips:</h5>
            <ul>
              <li>Use <code>driver.getWindowHandles()</code> to get all open windows</li>
              <li>Store parent window handle before opening new windows</li>
              <li>Switch to new window using <code>driver.switchTo().window(handle)</code></li>
              <li>Always switch back to parent window before closing</li>
              <li>Handle window timeout scenarios</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Window;


import { useState } from 'react';
import Navbar from '../../components/Navbar';

const Button = () => {
  const [clickCount, setClickCount] = useState(0);
  const [doubleClickCount, setDoubleClickCount] = useState(0);
  const [rightClickCount, setRightClickCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setClickCount(prev => prev + 1);
  };

  const handleDoubleClick = () => {
    setDoubleClickCount(prev => prev + 1);
  };

  const handleRightClick = (e) => {
    e.preventDefault();
    setRightClickCount(prev => prev + 1);
  };

  const handleLoadingClick = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  return (
    <>
      <Navbar />
      <div className="container my-5">
        <h1 className="mb-4">Button Exercise</h1>
        
        <div className="exercise-section">
          <h3>Documentation</h3>
          <div className="card mb-4">
            <div className="card-body">
              <h5>What you'll learn:</h5>
              <ul>
                <li>Clicking different types of buttons</li>
                <li>Handling button states (enabled/disabled)</li>
                <li>Double-click scenarios</li>
                <li>Right-click context menu handling</li>
                <li>Buttons with loading states</li>
              </ul>
              
              <h5 className="mt-3">Common Automation Scenarios:</h5>
              <ul>
                <li>Click button by ID, class, or text</li>
                <li>Verify button is enabled/disabled</li>
                <li>Handle button click events</li>
                <li>Wait for button to be clickable</li>
                <li>Handle double-click actions</li>
              </ul>
              
              <h5 className="mt-3">Locator Strategies:</h5>
              <pre className="bg-light p-3 rounded">
{`// By ID
driver.findElement(By.id("submitBtn")).click()

// By Text
driver.findElement(By.xpath("//button[text()='Submit']")).click()

// By Class
driver.findElement(By.className("btn-primary")).click()

// Double Click
Actions actions = new Actions(driver);
actions.doubleClick(button).perform();`}
              </pre>
            </div>
          </div>
        </div>

        <div className="exercise-section">
          <h3>Interactive Examples</h3>
          
          <div className="exercise-demo">
            <h5>Primary Button</h5>
            <button
              className="btn btn-primary me-2"
              id="primaryBtn"
              onClick={handleClick}
            >
              Primary Button
            </button>
            <p>Clicked: <strong>{clickCount}</strong> times</p>
          </div>

          <div className="exercise-demo">
            <h5>Secondary Button</h5>
            <button
              className="btn btn-secondary me-2"
              id="secondaryBtn"
              onClick={handleClick}
            >
              Secondary Button
            </button>
          </div>

          <div className="exercise-demo">
            <h5>Success Button</h5>
            <button
              className="btn btn-success me-2"
              id="successBtn"
              onClick={handleClick}
            >
              Success Button
            </button>
          </div>

          <div className="exercise-demo">
            <h5>Disabled Button</h5>
            <button
              className="btn btn-primary"
              id="disabledBtn"
              disabled
            >
              Disabled Button
            </button>
            <p className="text-muted">This button cannot be clicked</p>
          </div>

          <div className="exercise-demo">
            <h5>Double Click Button</h5>
            <button
              className="btn btn-warning me-2"
              id="doubleClickBtn"
              onDoubleClick={handleDoubleClick}
            >
              Double Click Me
            </button>
            <p>Double clicked: <strong>{doubleClickCount}</strong> times</p>
          </div>

          <div className="exercise-demo">
            <h5>Right Click Button</h5>
            <button
              className="btn btn-info me-2"
              id="rightClickBtn"
              onContextMenu={handleRightClick}
            >
              Right Click Me
            </button>
            <p>Right clicked: <strong>{rightClickCount}</strong> times</p>
          </div>

          <div className="exercise-demo">
            <h5>Button with Loading State</h5>
            <button
              className="btn btn-primary me-2"
              id="loadingBtn"
              onClick={handleLoadingClick}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Loading...
                </>
              ) : (
                'Click for Loading'
              )}
            </button>
            <p className="text-muted">Button shows loading state for 2 seconds</p>
          </div>

          <div className="exercise-demo">
            <h5>Button Group</h5>
            <div className="btn-group" role="group">
              <button type="button" className="btn btn-outline-primary" id="btn1">Button 1</button>
              <button type="button" className="btn btn-outline-primary" id="btn2">Button 2</button>
              <button type="button" className="btn btn-outline-primary" id="btn3">Button 3</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Button;


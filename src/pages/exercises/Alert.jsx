import { useState } from 'react';
import Navbar from '../../components/Navbar';
import { toast } from 'react-toastify';

const Alert = () => {
  const [alertMessage, setAlertMessage] = useState('');

  const showJavaScriptAlert = () => {
    window.alert('This is a JavaScript Alert!\nYou can automate this using driver.switchTo().alert()');
  };

  const showJavaScriptConfirm = () => {
    const result = window.confirm('This is a JavaScript Confirm Dialog!\nDo you want to proceed?');
    if (result) {
      toast.success('You clicked OK');
    } else {
      toast.info('You clicked Cancel');
    }
  };

  const showJavaScriptPrompt = () => {
    const result = window.prompt('This is a JavaScript Prompt!\nEnter your name:');
    if (result) {
      toast.success(`You entered: ${result}`);
    } else {
      toast.info('You cancelled the prompt');
    }
  };

  const showBootstrapAlert = (type) => {
    setAlertMessage(`Bootstrap ${type} alert - This can be automated using standard locators`);
  };

  return (
    <>
      <Navbar />
      <div className="container my-5">
        <h1 className="mb-4">Alert Exercise</h1>
        
        <div className="exercise-section">
          <h3>Documentation</h3>
          <div className="card mb-4">
            <div className="card-body">
              <h5>What you'll learn:</h5>
              <ul>
                <li>Handling JavaScript alert() dialogs</li>
                <li>Working with confirm() dialogs</li>
                <li>Handling prompt() dialogs</li>
                <li>Interacting with Bootstrap alert messages</li>
                <li>Auto-dismissing alerts</li>
              </ul>
              
              <h5 className="mt-3">Common Automation Scenarios:</h5>
              <ul>
                <li>Switch to alert using driver.switchTo().alert()</li>
                <li>Accept (OK) alert</li>
                <li>Dismiss (Cancel) alert</li>
                <li>Get alert text</li>
                <li>Send text to prompt alert</li>
              </ul>
              
              <h5 className="mt-3">Locator Strategies:</h5>
              <pre className="bg-light p-3 rounded">
{`// Switch to alert
Alert alert = driver.switchTo().alert();

// Get alert text
String alertText = alert.getText();

// Accept alert (OK)
alert.accept();

// Dismiss alert (Cancel)
alert.dismiss();

// Send text to prompt
alert.sendKeys("Your text here");
alert.accept();`}
              </pre>
            </div>
          </div>
        </div>

        <div className="exercise-section">
          <h3>Interactive Examples</h3>
          
          <div className="exercise-demo">
            <h5>JavaScript Alert</h5>
            <button
              className="btn btn-primary me-2"
              id="jsAlertBtn"
              onClick={showJavaScriptAlert}
            >
              Show JavaScript Alert
            </button>
            <p className="text-muted">Opens a native browser alert dialog</p>
          </div>

          <div className="exercise-demo">
            <h5>JavaScript Confirm</h5>
            <button
              className="btn btn-warning me-2"
              id="jsConfirmBtn"
              onClick={showJavaScriptConfirm}
            >
              Show JavaScript Confirm
            </button>
            <p className="text-muted">Opens a confirm dialog with OK/Cancel options</p>
          </div>

          <div className="exercise-demo">
            <h5>JavaScript Prompt</h5>
            <button
              className="btn btn-info me-2"
              id="jsPromptBtn"
              onClick={showJavaScriptPrompt}
            >
              Show JavaScript Prompt
            </button>
            <p className="text-muted">Opens a prompt dialog to enter text</p>
          </div>

          <div className="exercise-demo">
            <h5>Bootstrap Alerts</h5>
            <button
              className="btn btn-success me-2 mb-2"
              onClick={() => showBootstrapAlert('Success')}
            >
              Success Alert
            </button>
            <button
              className="btn btn-danger me-2 mb-2"
              onClick={() => showBootstrapAlert('Danger')}
            >
              Danger Alert
            </button>
            <button
              className="btn btn-warning me-2 mb-2"
              onClick={() => showBootstrapAlert('Warning')}
            >
              Warning Alert
            </button>
            <button
              className="btn btn-info me-2 mb-2"
              onClick={() => showBootstrapAlert('Info')}
            >
              Info Alert
            </button>
            
            {alertMessage && (
              <div className="alert alert-success alert-dismissible fade show mt-3" role="alert" id="bootstrapAlert">
                {alertMessage}
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setAlertMessage('')}
                ></button>
              </div>
            )}
          </div>

          <div className="exercise-demo">
            <h5>Static Bootstrap Alerts (for automation)</h5>
            <div className="alert alert-primary" role="alert" id="staticAlertPrimary">
              This is a primary alert - Use ID "staticAlertPrimary" to locate
            </div>
            <div className="alert alert-secondary" role="alert" id="staticAlertSecondary">
              This is a secondary alert - Use ID "staticAlertSecondary" to locate
            </div>
            <div className="alert alert-success" role="alert" id="staticAlertSuccess">
              This is a success alert - Use ID "staticAlertSuccess" to locate
            </div>
            <div className="alert alert-danger" role="alert" id="staticAlertDanger">
              This is a danger alert - Use ID "staticAlertDanger" to locate
            </div>
          </div>

          <div className="alert alert-info">
            <h5>Testing Tips:</h5>
            <ul>
              <li>Always switch to alert before interacting with it</li>
              <li>Use try-catch blocks for alert handling</li>
              <li>Wait for alert to appear before switching</li>
              <li>For Bootstrap alerts, use standard locators (ID, class, XPath)</li>
              <li>Handle alert timeout scenarios</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Alert;


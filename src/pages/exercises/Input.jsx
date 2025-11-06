import { useState } from 'react';
import Navbar from '../../components/Navbar';

const Input = () => {
  const [textValue, setTextValue] = useState('');
  const [emailValue, setEmailValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');
  const [numberValue, setNumberValue] = useState('');
  const [textareaValue, setTextareaValue] = useState('');

  return (
    <>
      <Navbar />
      <div className="container my-5">
        <h1 className="mb-4">Input Fields Exercise</h1>
        
        <div className="exercise-section">
          <h3>Documentation</h3>
          <div className="card mb-4">
            <div className="card-body">
              <h5>What you'll learn:</h5>
              <ul>
                <li>How to interact with different types of input fields</li>
                <li>Handling text, email, password, number, and textarea inputs</li>
                <li>Working with disabled and readonly inputs</li>
                <li>Input validation scenarios</li>
              </ul>
              
              <h5 className="mt-3">Common Automation Scenarios:</h5>
              <ul>
                <li>Enter text into input fields</li>
                <li>Clear input fields</li>
                <li>Verify input values</li>
                <li>Handle disabled/readonly inputs</li>
                <li>Validate input formats (email, number)</li>
              </ul>
              
              <h5 className="mt-3">Locator Strategies:</h5>
              <pre className="bg-light p-3 rounded">
{`// By ID
driver.findElement(By.id("username"))

// By Name
driver.findElement(By.name("email"))

// By XPath
driver.findElement(By.xpath("//input[@type='text']"))

// By CSS Selector
driver.findElement(By.cssSelector("input.form-control"))`}
              </pre>
            </div>
          </div>
        </div>

        <div className="exercise-section">
          <h3>Interactive Examples</h3>
          
          <div className="exercise-demo">
            <h5>Text Input</h5>
            <input
              type="text"
              className="form-control mb-3"
              id="textInput"
              placeholder="Enter text here"
              value={textValue}
              onChange={(e) => setTextValue(e.target.value)}
            />
            <p>Current value: <strong>{textValue || '(empty)'}</strong></p>
          </div>

          <div className="exercise-demo">
            <h5>Email Input</h5>
            <input
              type="email"
              className="form-control mb-3"
              id="emailInput"
              placeholder="Enter email"
              value={emailValue}
              onChange={(e) => setEmailValue(e.target.value)}
            />
            <p>Current value: <strong>{emailValue || '(empty)'}</strong></p>
          </div>

          <div className="exercise-demo">
            <h5>Password Input</h5>
            <input
              type="password"
              className="form-control mb-3"
              id="passwordInput"
              placeholder="Enter password"
              value={passwordValue}
              onChange={(e) => setPasswordValue(e.target.value)}
            />
            <p>Characters entered: <strong>{passwordValue.length}</strong></p>
          </div>

          <div className="exercise-demo">
            <h5>Number Input</h5>
            <input
              type="number"
              className="form-control mb-3"
              id="numberInput"
              placeholder="Enter number"
              value={numberValue}
              onChange={(e) => setNumberValue(e.target.value)}
              min="0"
              max="100"
            />
            <p>Current value: <strong>{numberValue || '(empty)'}</strong></p>
          </div>

          <div className="exercise-demo">
            <h5>Textarea</h5>
            <textarea
              className="form-control mb-3"
              id="textareaInput"
              rows="4"
              placeholder="Enter multiple lines of text"
              value={textareaValue}
              onChange={(e) => setTextareaValue(e.target.value)}
            ></textarea>
            <p>Characters: <strong>{textareaValue.length}</strong></p>
          </div>

          <div className="exercise-demo">
            <h5>Disabled Input</h5>
            <input
              type="text"
              className="form-control mb-3"
              id="disabledInput"
              value="This input is disabled"
              disabled
            />
            <p className="text-muted">This field cannot be edited</p>
          </div>

          <div className="exercise-demo">
            <h5>Readonly Input</h5>
            <input
              type="text"
              className="form-control mb-3"
              id="readonlyInput"
              value="This input is readonly"
              readOnly
            />
            <p className="text-muted">This field appears editable but cannot be changed</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Input;


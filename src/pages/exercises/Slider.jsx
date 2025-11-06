import { useState } from 'react';
import Navbar from '../../components/Navbar';

const Slider = () => {
  const [sliderValue, setSliderValue] = useState(50);
  const [rangeStart, setRangeStart] = useState(25);
  const [rangeEnd, setRangeEnd] = useState(75);
  const [volume, setVolume] = useState(50);

  return (
    <>
      <Navbar />
      <div className="container my-5">
        <h1 className="mb-4">Slider Exercise</h1>
        
        <div className="exercise-section">
          <h3>Documentation</h3>
          <div className="card mb-4">
            <div className="card-body">
              <h5>What you'll learn:</h5>
              <ul>
                <li>Interacting with range sliders</li>
                <li>Setting slider values programmatically</li>
                <li>Reading slider values</li>
                <li>Handling min/max constraints</li>
              </ul>
              
              <h5 className="mt-3">Common Automation Scenarios:</h5>
              <ul>
                <li>Move slider to specific value</li>
                <li>Get current slider value</li>
                <li>Verify slider min/max values</li>
                <li>Drag slider incrementally</li>
              </ul>
              
              <h5 className="mt-3">Locator Strategies:</h5>
              <pre className="bg-light p-3 rounded">
{`// Using Actions class
Actions actions = new Actions(driver);
WebElement slider = driver.findElement(By.id("slider"));

// Move slider by offset
actions.dragAndDropBy(slider, 50, 0).perform();

// Move slider to specific value
int min = Integer.parseInt(slider.getAttribute("min"));
int max = Integer.parseInt(slider.getAttribute("max"));
int targetValue = 75;
int currentValue = Integer.parseInt(slider.getAttribute("value"));
int offset = ((targetValue - min) * slider.getSize().getWidth()) / (max - min);
actions.dragAndDropBy(slider, offset, 0).perform();

// Get current value
String value = slider.getAttribute("value");`}
              </pre>
            </div>
          </div>
        </div>

        <div className="exercise-section">
          <h3>Interactive Examples</h3>
          
          <div className="exercise-demo">
            <h5>Basic Slider (0-100)</h5>
            <input
              type="range"
              className="form-range"
              id="basicSlider"
              min="0"
              max="100"
              value={sliderValue}
              onChange={(e) => setSliderValue(e.target.value)}
            />
            <div className="d-flex justify-content-between">
              <span>0</span>
              <span className="fw-bold">Current Value: {sliderValue}</span>
              <span>100</span>
            </div>
          </div>

          <div className="exercise-demo">
            <h5>Range Slider (Dual Handle)</h5>
            <div className="mb-3">
              <label className="form-label">Start: {rangeStart}</label>
              <input
                type="range"
                className="form-range"
                id="rangeStart"
                min="0"
                max="100"
                value={rangeStart}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  if (val < rangeEnd) {
                    setRangeStart(val);
                  }
                }}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">End: {rangeEnd}</label>
              <input
                type="range"
                className="form-range"
                id="rangeEnd"
                min="0"
                max="100"
                value={rangeEnd}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  if (val > rangeStart) {
                    setRangeEnd(val);
                  }
                }}
              />
            </div>
            <p>Range: <strong>{rangeStart} - {rangeEnd}</strong></p>
          </div>

          <div className="exercise-demo">
            <h5>Volume Control Slider</h5>
            <div className="d-flex align-items-center">
              <span className="me-2">🔇</span>
              <input
                type="range"
                className="form-range flex-grow-1"
                id="volumeSlider"
                min="0"
                max="100"
                value={volume}
                onChange={(e) => setVolume(e.target.value)}
              />
              <span className="ms-2">🔊</span>
            </div>
            <p className="text-center mt-2">Volume: <strong>{volume}%</strong></p>
          </div>

          <div className="exercise-demo">
            <h5>Slider with Steps</h5>
            <input
              type="range"
              className="form-range"
              id="stepSlider"
              min="0"
              max="100"
              step="10"
              defaultValue="50"
            />
            <div className="d-flex justify-content-between">
              <span>0</span>
              <span className="text-muted">Step: 10</span>
              <span>100</span>
            </div>
            <p className="text-muted">This slider moves in steps of 10</p>
          </div>

          <div className="exercise-demo">
            <h5>Vertical Slider</h5>
            <div className="d-flex justify-content-center">
              <input
                type="range"
                className="form-range"
                id="verticalSlider"
                orient="vertical"
                min="0"
                max="100"
                defaultValue="50"
                style={{ width: '20px', height: '200px', writingMode: 'bt-lr' }}
              />
            </div>
            <p className="text-center text-muted">Vertical orientation slider</p>
          </div>

          <div className="alert alert-info">
            <h5>Testing Tips:</h5>
            <ul>
              <li>Use Actions class with dragAndDropBy() for slider movement</li>
              <li>Calculate offset based on target value and slider width</li>
              <li>Verify slider value after moving</li>
              <li>Handle min/max constraints</li>
              <li>Test step increments if applicable</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Slider;


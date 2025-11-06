import { useState } from 'react';
import Navbar from '../../components/Navbar';

const Radio = () => {
  const [selectedGender, setSelectedGender] = useState('');
  const [selectedExperience, setSelectedExperience] = useState('beginner');
  const [selectedAge, setSelectedAge] = useState('');

  return (
    <>
      <Navbar />
      <div className="container my-5">
        <h1 className="mb-4">Radio Button Exercise</h1>
        
        <div className="exercise-section">
          <h3>Documentation</h3>
          <div className="card mb-4">
            <div className="card-body">
              <h5>What you'll learn:</h5>
              <ul>
                <li>Selecting radio buttons in a group</li>
                <li>Handling pre-selected radio buttons</li>
                <li>Verifying radio button state (selected/not selected)</li>
                <li>Working with conditional radio buttons</li>
              </ul>
              
              <h5 className="mt-3">Common Automation Scenarios:</h5>
              <ul>
                <li>Select radio button by value or label</li>
                <li>Verify radio button is selected</li>
                <li>Handle radio button groups</li>
                <li>Check if radio button is enabled/disabled</li>
              </ul>
              
              <h5 className="mt-3">Locator Strategies:</h5>
              <pre className="bg-light p-3 rounded">
{`// By ID
driver.findElement(By.id("male")).click()

// By Value
driver.findElement(By.xpath("//input[@value='male']")).click()

// By Label Text
driver.findElement(By.xpath("//label[text()='Male']/input")).click()

// Check if selected
boolean isSelected = driver.findElement(By.id("male")).isSelected();`}
              </pre>
            </div>
          </div>
        </div>

        <div className="exercise-section">
          <h3>Interactive Examples</h3>
          
          <div className="exercise-demo">
            <h5>Gender Selection (Radio Group 1)</h5>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="gender"
                id="male"
                value="male"
                checked={selectedGender === 'male'}
                onChange={(e) => setSelectedGender(e.target.value)}
              />
              <label className="form-check-label" htmlFor="male">
                Male
              </label>
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="gender"
                id="female"
                value="female"
                checked={selectedGender === 'female'}
                onChange={(e) => setSelectedGender(e.target.value)}
              />
              <label className="form-check-label" htmlFor="female">
                Female
              </label>
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="gender"
                id="other"
                value="other"
                checked={selectedGender === 'other'}
                onChange={(e) => setSelectedGender(e.target.value)}
              />
              <label className="form-check-label" htmlFor="other">
                Other
              </label>
            </div>
            <p className="mt-2">Selected: <strong>{selectedGender || 'None'}</strong></p>
          </div>

          <div className="exercise-demo">
            <h5>Experience Level (Pre-selected)</h5>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="experience"
                id="beginner"
                value="beginner"
                checked={selectedExperience === 'beginner'}
                onChange={(e) => setSelectedExperience(e.target.value)}
              />
              <label className="form-check-label" htmlFor="beginner">
                Beginner
              </label>
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="experience"
                id="intermediate"
                value="intermediate"
                checked={selectedExperience === 'intermediate'}
                onChange={(e) => setSelectedExperience(e.target.value)}
              />
              <label className="form-check-label" htmlFor="intermediate">
                Intermediate
              </label>
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="experience"
                id="advanced"
                value="advanced"
                checked={selectedExperience === 'advanced'}
                onChange={(e) => setSelectedExperience(e.target.value)}
              />
              <label className="form-check-label" htmlFor="advanced">
                Advanced
              </label>
            </div>
            <p className="mt-2">Selected: <strong>{selectedExperience}</strong></p>
          </div>

          <div className="exercise-demo">
            <h5>Age Group</h5>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="age"
                id="age1"
                value="18-25"
                checked={selectedAge === '18-25'}
                onChange={(e) => setSelectedAge(e.target.value)}
              />
              <label className="form-check-label" htmlFor="age1">
                18-25
              </label>
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="age"
                id="age2"
                value="26-35"
                checked={selectedAge === '26-35'}
                onChange={(e) => setSelectedAge(e.target.value)}
              />
              <label className="form-check-label" htmlFor="age2">
                26-35
              </label>
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="age"
                id="age3"
                value="36-50"
                checked={selectedAge === '36-50'}
                onChange={(e) => setSelectedAge(e.target.value)}
              />
              <label className="form-check-label" htmlFor="age3">
                36-50
              </label>
            </div>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="age"
                id="age4"
                value="50+"
                checked={selectedAge === '50+'}
                onChange={(e) => setSelectedAge(e.target.value)}
              />
              <label className="form-check-label" htmlFor="age4">
                50+
              </label>
            </div>
            <p className="mt-2">Selected: <strong>{selectedAge || 'None'}</strong></p>
          </div>

          <div className="exercise-demo">
            <h5>Disabled Radio Button</h5>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="disabled"
                id="disabledRadio"
                disabled
              />
              <label className="form-check-label text-muted" htmlFor="disabledRadio">
                Disabled Option
              </label>
            </div>
            <p className="text-muted">This radio button cannot be selected</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Radio;


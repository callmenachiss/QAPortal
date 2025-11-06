import { useState } from 'react';
import Navbar from '../../components/Navbar';

const Dropdown = () => {
  const [singleSelect, setSingleSelect] = useState('');
  const [multiSelect, setMultiSelect] = useState([]);
  const [searchableSelect, setSearchableSelect] = useState('');

  const fruits = ['Apple', 'Banana', 'Orange', 'Grapes', 'Mango', 'Pineapple'];
  const countries = ['India', 'USA', 'UK', 'Canada', 'Australia', 'Germany', 'France'];

  const handleMultiSelect = (e) => {
    const selected = Array.from(e.target.selectedOptions, option => option.value);
    setMultiSelect(selected);
  };

  return (
    <>
      <Navbar />
      <div className="container my-5">
        <h1 className="mb-4">Dropdown Exercise</h1>
        
        <div className="exercise-section">
          <h3>Documentation</h3>
          <div className="card mb-4">
            <div className="card-body">
              <h5>What you'll learn:</h5>
              <ul>
                <li>Selecting options from single-select dropdowns</li>
                <li>Handling multi-select dropdowns</li>
                <li>Working with searchable/autocomplete dropdowns</li>
                <li>Dealing with disabled options</li>
              </ul>
              
              <h5 className="mt-3">Common Automation Scenarios:</h5>
              <ul>
                <li>Select option by visible text</li>
                <li>Select option by value</li>
                <li>Select option by index</li>
                <li>Handle multi-select scenarios</li>
                <li>Verify selected option</li>
              </ul>
              
              <h5 className="mt-3">Locator Strategies:</h5>
              <pre className="bg-light p-3 rounded">
{`// By ID
Select select = new Select(driver.findElement(By.id("dropdown")));

// Select by visible text
select.selectByVisibleText("Option 1");

// Select by value
select.selectByValue("value1");

// Select by index
select.selectByIndex(0);

// Get selected option
String selected = select.getFirstSelectedOption().getText();`}
              </pre>
            </div>
          </div>
        </div>

        <div className="exercise-section">
          <h3>Interactive Examples</h3>
          
          <div className="exercise-demo">
            <h5>Single Select Dropdown</h5>
            <select
              className="form-select mb-3"
              id="singleSelect"
              value={singleSelect}
              onChange={(e) => setSingleSelect(e.target.value)}
            >
              <option value="">Choose an option</option>
              <option value="option1">Option 1</option>
              <option value="option2">Option 2</option>
              <option value="option3">Option 3</option>
              <option value="option4">Option 4</option>
            </select>
            <p>Selected: <strong>{singleSelect || 'None'}</strong></p>
          </div>

          <div className="exercise-demo">
            <h5>Multi-Select Dropdown</h5>
            <select
              className="form-select mb-3"
              id="multiSelect"
              multiple
              size="5"
              value={multiSelect}
              onChange={handleMultiSelect}
            >
              {fruits.map((fruit, index) => (
                <option key={index} value={fruit}>{fruit}</option>
              ))}
            </select>
            <p>Hold Ctrl/Cmd to select multiple options</p>
            <p>Selected: <strong>{multiSelect.length > 0 ? multiSelect.join(', ') : 'None'}</strong></p>
          </div>

          <div className="exercise-demo">
            <h5>Searchable Dropdown</h5>
            <input
              type="text"
              className="form-control mb-3"
              id="searchableSelect"
              list="countries"
              placeholder="Type to search..."
              value={searchableSelect}
              onChange={(e) => setSearchableSelect(e.target.value)}
            />
            <datalist id="countries">
              {countries.map((country, index) => (
                <option key={index} value={country} />
              ))}
            </datalist>
            <p>Selected: <strong>{searchableSelect || 'None'}</strong></p>
          </div>

          <div className="exercise-demo">
            <h5>Dropdown with Disabled Options</h5>
            <select
              className="form-select mb-3"
              id="disabledSelect"
            >
              <option value="">Choose an option</option>
              <option value="enabled1">Enabled Option 1</option>
              <option value="disabled" disabled>Disabled Option</option>
              <option value="enabled2">Enabled Option 2</option>
              <option value="disabled2" disabled>Another Disabled Option</option>
            </select>
            <p className="text-muted">Some options are disabled and cannot be selected</p>
          </div>

          <div className="exercise-demo">
            <h5>Large Dropdown List</h5>
            <select
              className="form-select mb-3"
              id="largeSelect"
            >
              <option value="">Select a number</option>
              {Array.from({ length: 20 }, (_, i) => (
                <option key={i + 1} value={i + 1}>Option {i + 1}</option>
              ))}
            </select>
            <p className="text-muted">Dropdown with many options to scroll through</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dropdown;


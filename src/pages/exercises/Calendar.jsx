import { useState } from 'react';
import DatePicker from 'react-datepicker';
import Navbar from '../../components/Navbar';
import 'react-datepicker/dist/react-datepicker.css';

const Calendar = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [dateRange, setDateRange] = useState([null, null]);
  const [startDate, endDate] = dateRange;
  const [timePicker, setTimePicker] = useState(null);

  // Disable weekends
  const isWeekday = (date) => {
    const day = date.getDay();
    return day !== 0 && day !== 6;
  };

  // Disable past dates
  const minDate = new Date();

  return (
    <>
      <Navbar />
      <div className="container my-5">
        <h1 className="mb-4">Calendar Exercise</h1>
        
        <div className="exercise-section">
          <h3>Documentation</h3>
          <div className="card mb-4">
            <div className="card-body">
              <h5>What you'll learn:</h5>
              <ul>
                <li>Interacting with date pickers</li>
                <li>Selecting dates from calendar</li>
                <li>Handling date range selection</li>
                <li>Working with disabled dates</li>
                <li>Time picker interactions</li>
              </ul>
              
              <h5 className="mt-3">Common Automation Scenarios:</h5>
              <ul>
                <li>Click on date picker to open calendar</li>
                <li>Select specific date</li>
                <li>Navigate between months/years</li>
                <li>Select date range</li>
                <li>Verify selected date</li>
              </ul>
              
              <h5 className="mt-3">Locator Strategies:</h5>
              <pre className="bg-light p-3 rounded">
{`// Click date picker
driver.findElement(By.id("datePicker")).click();

// Select date by clicking
driver.findElement(By.xpath("//td[contains(@class,'day') and text()='15']")).click();

// Navigate to next month
driver.findElement(By.className("next")).click();

// Get selected date
String date = driver.findElement(By.id("datePicker")).getAttribute("value");

// Using JavaScript
JavascriptExecutor js = (JavascriptExecutor) driver;
js.executeScript("document.getElementById('datePicker').value='2024-01-15'");`}
              </pre>
            </div>
          </div>
        </div>

        <div className="exercise-section">
          <h3>Interactive Examples</h3>
          
          <div className="exercise-demo">
            <h5>Basic Date Picker</h5>
            <label htmlFor="basicDatePicker" className="form-label">Select Date:</label>
            <DatePicker
              id="basicDatePicker"
              className="form-control"
              selected={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              dateFormat="MM/dd/yyyy"
              placeholderText="Click to select date"
            />
            {selectedDate && (
              <p className="mt-2">Selected: <strong>{selectedDate.toLocaleDateString()}</strong></p>
            )}
          </div>

          <div className="exercise-demo">
            <h5>Date Range Picker</h5>
            <label className="form-label">Select Date Range:</label>
            <DatePicker
              id="dateRangePicker"
              className="form-control"
              selectsRange={true}
              startDate={startDate}
              endDate={endDate}
              onChange={(update) => setDateRange(update)}
              isClearable={true}
              dateFormat="MM/dd/yyyy"
              placeholderText="Select start and end date"
            />
            {startDate && endDate && (
              <p className="mt-2">
                Range: <strong>{startDate.toLocaleDateString()}</strong> to{' '}
                <strong>{endDate.toLocaleDateString()}</strong>
              </p>
            )}
          </div>

          <div className="exercise-demo">
            <h5>Date Picker with Min Date</h5>
            <label htmlFor="minDatePicker" className="form-label">Select Date (No Past Dates):</label>
            <DatePicker
              id="minDatePicker"
              className="form-control"
              selected={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              minDate={minDate}
              dateFormat="MM/dd/yyyy"
              placeholderText="Only future dates allowed"
            />
            <p className="text-muted mt-2">Past dates are disabled</p>
          </div>

          <div className="exercise-demo">
            <h5>Date Picker with Disabled Weekends</h5>
            <label htmlFor="weekdayPicker" className="form-label">Select Date (Weekdays Only):</label>
            <DatePicker
              id="weekdayPicker"
              className="form-control"
              selected={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              filterDate={isWeekday}
              dateFormat="MM/dd/yyyy"
              placeholderText="Weekends are disabled"
            />
            <p className="text-muted mt-2">Weekends (Saturday & Sunday) cannot be selected</p>
          </div>

          <div className="exercise-demo">
            <h5>Date and Time Picker</h5>
            <label htmlFor="dateTimePicker" className="form-label">Select Date and Time:</label>
            <DatePicker
              id="dateTimePicker"
              className="form-control"
              selected={timePicker}
              onChange={(date) => setTimePicker(date)}
              showTimeSelect
              timeFormat="HH:mm"
              timeIntervals={15}
              dateFormat="MM/dd/yyyy hh:mm aa"
              placeholderText="Select date and time"
            />
            {timePicker && (
              <p className="mt-2">Selected: <strong>{timePicker.toLocaleString()}</strong></p>
            )}
          </div>

          <div className="exercise-demo">
            <h5>Month Picker</h5>
            <label htmlFor="monthPicker" className="form-label">Select Month:</label>
            <DatePicker
              id="monthPicker"
              className="form-control"
              selected={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              dateFormat="MMMM yyyy"
              showMonthYearPicker
              placeholderText="Select month"
            />
            {selectedDate && (
              <p className="mt-2">Selected: <strong>{selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</strong></p>
            )}
          </div>

          <div className="exercise-demo">
            <h5>Year Picker</h5>
            <label htmlFor="yearPicker" className="form-label">Select Year:</label>
            <DatePicker
              id="yearPicker"
              className="form-control"
              selected={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              dateFormat="yyyy"
              showYearPicker
              placeholderText="Select year"
            />
            {selectedDate && (
              <p className="mt-2">Selected Year: <strong>{selectedDate.getFullYear()}</strong></p>
            )}
          </div>

          <div className="alert alert-info">
            <h5>Testing Tips:</h5>
            <ul>
              <li>Click on date picker input to open calendar</li>
              <li>Navigate months using next/previous buttons</li>
              <li>Click on specific date to select</li>
              <li>For date ranges, click start date then end date</li>
              <li>Use JavaScript to set date value directly if needed</li>
              <li>Verify disabled dates cannot be selected</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Calendar;


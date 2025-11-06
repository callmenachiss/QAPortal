import { useState } from 'react';
import Navbar from '../../components/Navbar';
import { toast } from 'react-toastify';

const Form = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    gender: '',
    country: '',
    skills: [],
    experience: '',
    bio: '',
    agree: false
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSkillChange = (skill) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone) {
      newErrors.phone = 'Phone is required';
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone must be 10 digits';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.country) newErrors.country = 'Country is required';
    if (!formData.agree) newErrors.agree = 'You must agree to terms';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error('Please fix validation errors');
      return;
    }
    setErrors({});
    setSubmitted(true);
    toast.success('Form submitted successfully!');
    console.log('Form Data:', formData);
  };

  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      gender: '',
      country: '',
      skills: [],
      experience: '',
      bio: '',
      agree: false
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <>
      <Navbar />
      <div className="container my-5">
        <h1 className="mb-4">Form Exercise</h1>
        
        <div className="exercise-section">
          <h3>Documentation</h3>
          <div className="card mb-4">
            <div className="card-body">
              <h5>What you'll learn:</h5>
              <ul>
                <li>Filling out complete forms</li>
                <li>Handling different input types</li>
                <li>Form validation</li>
                <li>Submitting and resetting forms</li>
              </ul>
              
              <h5 className="mt-3">Common Automation Scenarios:</h5>
              <ul>
                <li>Fill all form fields</li>
                <li>Select radio buttons and checkboxes</li>
                <li>Select dropdown options</li>
                <li>Submit form</li>
                <li>Verify validation messages</li>
                <li>Reset form</li>
              </ul>
              
              <h5 className="mt-3">Locator Strategies:</h5>
              <pre className="bg-light p-3 rounded">
{`// Fill text input
driver.findElement(By.id("firstName")).sendKeys("John");

// Select radio button
driver.findElement(By.id("male")).click();

// Select checkbox
driver.findElement(By.id("skill1")).click();

// Select dropdown
Select select = new Select(driver.findElement(By.id("country")));
select.selectByVisibleText("India");

// Submit form
driver.findElement(By.id("submitBtn")).click();

// Reset form
driver.findElement(By.id("resetBtn")).click();`}
              </pre>
            </div>
          </div>
        </div>

        <div className="exercise-section">
          <h3>Interactive Examples</h3>
          
          <div className="exercise-demo">
            <h5>Complete Registration Form</h5>
            <form id="registrationForm" onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="firstName" className="form-label">First Name *</label>
                  <input
                    type="text"
                    className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                  {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                </div>
                <div className="col-md-6 mb-3">
                  <label htmlFor="lastName" className="form-label">Last Name *</label>
                  <input
                    type="text"
                    className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                  {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label htmlFor="email" className="form-label">Email *</label>
                  <input
                    type="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>
                <div className="col-md-6 mb-3">
                  <label htmlFor="phone" className="form-label">Phone *</label>
                  <input
                    type="tel"
                    className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10 digits"
                  />
                  {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label">Password *</label>
                <input
                  type="password"
                  className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                />
                {errors.password && <div className="invalid-feedback">{errors.password}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Gender *</label>
                <div>
                  <div className="form-check form-check-inline">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="gender"
                      id="male"
                      value="male"
                      checked={formData.gender === 'male'}
                      onChange={handleChange}
                    />
                    <label className="form-check-label" htmlFor="male">Male</label>
                  </div>
                  <div className="form-check form-check-inline">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="gender"
                      id="female"
                      value="female"
                      checked={formData.gender === 'female'}
                      onChange={handleChange}
                    />
                    <label className="form-check-label" htmlFor="female">Female</label>
                  </div>
                  <div className="form-check form-check-inline">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="gender"
                      id="other"
                      value="other"
                      checked={formData.gender === 'other'}
                      onChange={handleChange}
                    />
                    <label className="form-check-label" htmlFor="other">Other</label>
                  </div>
                </div>
                {errors.gender && <div className="text-danger">{errors.gender}</div>}
              </div>

              <div className="mb-3">
                <label htmlFor="country" className="form-label">Country *</label>
                <select
                  className={`form-select ${errors.country ? 'is-invalid' : ''}`}
                  id="country"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                >
                  <option value="">Select Country</option>
                  <option value="india">India</option>
                  <option value="usa">USA</option>
                  <option value="uk">UK</option>
                  <option value="canada">Canada</option>
                  <option value="australia">Australia</option>
                </select>
                {errors.country && <div className="invalid-feedback">{errors.country}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Skills</label>
                <div>
                  {['Java', 'Python', 'JavaScript', 'Selenium', 'Cypress'].map(skill => (
                    <div key={skill} className="form-check form-check-inline">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id={`skill-${skill}`}
                        checked={formData.skills.includes(skill)}
                        onChange={() => handleSkillChange(skill)}
                      />
                      <label className="form-check-label" htmlFor={`skill-${skill}`}>
                        {skill}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="bio" className="form-label">Bio</label>
                <textarea
                  className="form-control"
                  id="bio"
                  name="bio"
                  rows="3"
                  value={formData.bio}
                  onChange={handleChange}
                  placeholder="Tell us about yourself"
                ></textarea>
              </div>

              <div className="mb-3 form-check">
                <input
                  type="checkbox"
                  className={`form-check-input ${errors.agree ? 'is-invalid' : ''}`}
                  id="agree"
                  name="agree"
                  checked={formData.agree}
                  onChange={handleChange}
                />
                <label className="form-check-label" htmlFor="agree">
                  I agree to terms and conditions *
                </label>
                {errors.agree && <div className="invalid-feedback">{errors.agree}</div>}
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary" id="submitBtn">
                  Submit
                </button>
                <button type="button" className="btn btn-secondary" id="resetBtn" onClick={handleReset}>
                  Reset
                </button>
              </div>

              {submitted && (
                <div className="alert alert-success mt-3">
                  Form submitted successfully!
                </div>
              )}
            </form>
          </div>

          <div className="alert alert-info">
            <h5>Testing Tips:</h5>
            <ul>
              <li>Fill all required fields before submitting</li>
              <li>Verify validation messages appear for invalid inputs</li>
              <li>Test form submission with valid data</li>
              <li>Test form reset functionality</li>
              <li>Verify checkbox and radio button selections</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Form;


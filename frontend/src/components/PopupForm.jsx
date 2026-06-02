import React, { useState } from 'react';
import api from '../api/axios';
import './PopupForm.css';

const PopupForm = ({ closePopup }) => {
  const [formData, setFormData] = useState({
    parent_name: '',
    location: '',
    child_name: '',
    email: '',
    assigned_class: 'Nursery',
    phone_number: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const validateForm = () => {
    let tempErrors = {};
    if (!formData.parent_name.trim()) tempErrors.parent_name = "This field is required";
    if (!formData.location.trim()) tempErrors.location = "This field is required";
    if (!formData.child_name.trim()) tempErrors.child_name = "This field is required";

    if (!formData.email.trim()) {
      tempErrors.email = "This field is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = "Invalid email";
    }

    if (!formData.phone_number.trim()) {
      tempErrors.phone_number = "This field is required";
    } else if (!/^\d{10}$/.test(formData.phone_number.replace(/\s+/g, ''))) {
      tempErrors.phone_number = "Incorrect phone number";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const response = await api.post('/api/register', formData);
      if (response.status === 201 || response.status === 200) {
        setSuccess(true);
        setFormData({
          parent_name: '',
          location: '',
          child_name: '',
          email: '',
          assigned_class: 'Nursery',
          phone_number: '',
          message: ''
        });

        setTimeout(() => {
          closePopup();
        }, 3000);
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.detail) {
        if (Array.isArray(err.response.data.detail)) {
          setServerError("Please check the form for errors.");
        } else {
          setServerError(err.response.data.detail);
        }
      } else {
        setServerError("Server connection failed. Please ensure the backend server is running.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="popup-overlay">
      <div className="popup-content zoom-in">
        <button className="close-btn" onClick={closePopup}>&times;</button>

        {success ? (
          <div className="success-message fade-in">
            <div className="success-icon">✓</div>
            <h2>Registration Successful</h2>
          </div>
        ) : (
          <div className="form-container fade-in">
            <h2 className="popup-heading">Welcome to Academic Year 2026- 2027 Registrations</h2>
            <h3 className="popup-subheading">Enquiry form for Admission</h3>

            {serverError && <div className="server-error-message">{serverError}</div>}

            <form onSubmit={handleSubmit} className="enquiry-form" noValidate>
              <div className="form-group">
                <label>Parent Name*</label>
                <input
                  type="text"
                  name="parent_name"
                  value={formData.parent_name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={errors.parent_name ? 'input-error' : ''}
                />
                {errors.parent_name && <span className="field-error">{errors.parent_name}</span>}
              </div>

              <div className="form-group">
                <label>Location*</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Your Location"
                  className={errors.location ? 'input-error' : ''}
                />
                {errors.location && <span className="field-error">{errors.location}</span>}
              </div>

              <div className="form-group">
                <label>Name of the Child*</label>
                <input
                  type="text"
                  name="child_name"
                  value={formData.child_name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={errors.child_name ? 'input-error' : ''}
                />
                {errors.child_name && <span className="field-error">{errors.child_name}</span>}
              </div>

              <div className="form-group">
                <label>Email address*</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email address"
                  className={errors.email ? 'input-error' : ''}
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label>Class*</label>
                <select name="assigned_class" value={formData.assigned_class} onChange={handleChange}>
                  <option value="Daycare">Daycare</option>
                  <option value="Junior-PreKG">Junior-PreKG</option>
                  <option value="Senior-PreKG">Senior-PreKG</option>
                  <option value="LKG">LKG</option>
                  <option value="UKG">UKG</option>
                </select>
              </div>

              <div className="form-group">
                <label>Enter you phone number*</label>
                <input
                  type="text"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleChange}
                  placeholder="Tel: +06 51 42 44 12"
                  className={errors.phone_number ? 'input-error' : ''}
                />
                {errors.phone_number && <span className="field-error">{errors.phone_number}</span>}
              </div>

              <div className="form-group full-width">
                <label>Write your message below</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Your Message"
                ></textarea>
              </div>

              <div className="form-group full-width button-container">
                <button type="submit" disabled={loading} className="submit-btn">
                  {loading ? (
                    <div className="btn-content">
                      <span className="spinner"></span>
                      Submitting...
                    </div>
                  ) : 'Submit form'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default PopupForm;

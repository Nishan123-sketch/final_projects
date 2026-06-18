import { useEffect, useState } from 'react';

function Contact() {
  // Form state stores user input values.
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  // Saved feedback list is displayed from localStorage.
  const [savedFeedback, setSavedFeedback] = useState([]);
  const [success, setSuccess] = useState('');

  // Load saved feedback when the page opens.
  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem('feedbackList')) || [];

    setSavedFeedback(data);
  }, []);

  // Update form values when user types.
  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  // Save new feedback after form validation.
  function handleSubmit(e) {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.message
    ) {
      alert('Please fill all fields.');
      return;
    }

    const newFeedback = {
      ...form,
      date: new Date().toLocaleString()
    };

    const updatedFeedback = [
      newFeedback,
      ...savedFeedback
    ];

    setSavedFeedback(updatedFeedback);

    localStorage.setItem(
      'feedbackList',
      JSON.stringify(updatedFeedback)
    );

    setForm({
      name: '',
      email: '',
      message: ''
    });

    setSuccess('Feedback saved successfully!');

    setTimeout(() => {
      setSuccess('');
    }, 2500);
  }

  // Delete only one selected feedback item.
  function deleteFeedback(indexToDelete) {
    const updatedFeedback =
      savedFeedback.filter(
        (_, index) => index !== indexToDelete
      );

    setSavedFeedback(updatedFeedback);

    localStorage.setItem(
      'feedbackList',
      JSON.stringify(updatedFeedback)
    );
  }

  // Delete all feedback after user confirmation.
  function clearAllFeedback() {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete all feedback?'
    );

    if (confirmDelete) {
      localStorage.removeItem('feedbackList');
      setSavedFeedback([]);
    }
  }

  return (
    <section className="contact-premium-page">
      <div className="contact-hero">
        <div>
          <p className="contact-badge">
            Contact & Feedback
          </p>

          <h1>Share Your Feedback</h1>

          <p>
            This page demonstrates React useState,
            useEffect, localStorage, form handling,
            validation, and dynamic rendering.
          </p>
        </div>

        <div className="contact-summary">
          <h2>{savedFeedback.length}</h2>
          <p>Total Feedback Saved</p>
        </div>
      </div>

      <div className="contact-premium-layout">

        <form
          className="premium-form-card"
          onSubmit={handleSubmit}
        >
          <h2>Send Feedback</h2>

          <p className="form-subtitle">
            Enter your information below.
          </p>

          {success && (
            <div className="success-message">
              {success}
            </div>
          )}

          <label>Name</label>

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />

          <label>Email</label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />

          <label>Message</label>

          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Write your feedback..."
          />

          <button
            type="submit"
            className="submit-btn"
          >
            Save Feedback
          </button>
        </form>

        <div className="premium-feedback-card">

          <div className="feedback-header">
            <div>
              <h2>Saved Feedback</h2>
              <p>Stored using localStorage</p>
            </div>

            {savedFeedback.length > 0 && (
              <button
                className="clear-all-btn"
                onClick={clearAllFeedback}
              >
                Delete All
              </button>
            )}
          </div>

          {savedFeedback.length === 0 ? (
            <div className="empty-feedback">
              <h3>No Feedback Yet</h3>
              <p>
                Submit the form to display
                feedback here.
              </p>
            </div>
          ) : (
            <div className="feedback-list">
              {/* Display saved feedback dynamically. */}
              {savedFeedback.map((item, index) => (
                <div
                  className="premium-feedback-item"
                  key={index}
                >
                  <div className="avatar">
                    {item.name
                      .charAt(0)
                      .toUpperCase()}
                  </div>

                  <div className="feedback-content">
                    <h3>{item.name}</h3>

                    <small>{item.email}</small>

                    <p>{item.message}</p>

                    <span>{item.date}</span>

                    <div
                      style={{
                        marginTop: '16px'
                      }}
                    >
                      <button
                        className="delete-btn"
                        onClick={() =>
                          deleteFeedback(index)
                        }
                      >
                        Delete Feedback
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}

export default Contact;
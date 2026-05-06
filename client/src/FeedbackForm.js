import React, { useState } from "react";
function FeedbackForm() {
  const [form, setForm] = useState({
    name: "", roll: "", course: "", subject: "",
    rating: "", teaching: "Good", facility: "",
    comment: "", anonymous: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (data.success) {
        alert("Feedback submitted successfully!");

        setForm({
          name: "", roll: "", course: "", subject: "",
          rating: "", teaching: "Good", facility: "",
          comment: "", anonymous: false
        });
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div style={formCardStyle}>
      <div style={formHeaderStyle}>
        <h2 style={{ margin: 0, fontSize: '24px' }}>Share Your Feedback</h2>
        <p style={{ color: '#64748b', marginTop: '8px', fontSize: '14px' }}>
          Help us improve your learning experience
        </p>
      </div>

      {/* ✅ ADDED onSubmit */}
      <form style={formGridStyle} onSubmit={handleSubmit}>
        
        <div style={inputGroupStyle}>
          <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Full Name" style={minimalInputStyle} disabled={form.anonymous}/>
          <input type="text" name="roll" value={form.roll} onChange={handleChange} placeholder="Roll Number" style={minimalInputStyle} disabled={form.anonymous}/>
        </div>

        <div style={inputGroupStyle}>
          <input type="text" name="course" value={form.course} onChange={handleChange} placeholder="Course Name*" required style={minimalInputStyle} />
          <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="Subject*" required style={minimalInputStyle} />
        </div>

        <div style={inputGroupStyle}>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Overall Rating</label>
            <select name="rating" value={form.rating} onChange={handleChange} required style={minimalInputStyle}>
              <option value="">Choose...</option>
              <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
              <option value="4">⭐⭐⭐⭐ Very Good</option>
              <option value="3">⭐⭐⭐ Good</option>
              <option value="2">⭐⭐ Average</option>
              <option value="1">⭐ Poor</option>
            </select>
          </div>

          <div style={{ flex: 1 }}>
            <label style={labelStyle}>Teaching Quality</label>
            <select name="teaching" value={form.teaching} onChange={handleChange} style={minimalInputStyle}>
              <option value="Good">Good</option>
              <option value="Average">Average</option>
              <option value="Poor">Poor</option>
            </select>
          </div>
        </div>

        <div>
          <label style={labelStyle}>Facilities Quality</label>
          <div style={radioGroupStyle}>
            {['Excellent', 'Good', 'Average'].map(option => (
              <label key={option} style={radioLabelStyle}>
                <input type="radio" name="facility" value={option} checked={form.facility === option} onChange={handleChange} />
                {option}
              </label>
            ))}
          </div>
        </div>

        <textarea name="comment" value={form.comment} onChange={handleChange} placeholder="Anything else you'd like to tell us?" rows="3" style={{ ...minimalInputStyle, resize: 'none' }}></textarea>

        <label style={checkboxContainerStyle}>
          <input type="checkbox" name="anonymous" checked={form.anonymous} onChange={handleChange} />
          <span>Submit anonymously</span>
        </label>

        <button type="submit" style={submitButtonStyle}>Send Feedback</button>
      </form>
    </div>
  );
}

// styles unchanged...

const formCardStyle = {
  width: '100%',
  maxWidth: '600px',
  backgroundColor: '#ffffff',
  borderRadius: '20px',
  padding: '40px',
};

const formHeaderStyle = {
  textAlign: 'center',
  marginBottom: '32px'
};

const formGridStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '24px'
};

const inputGroupStyle = {
  display: 'flex',
  gap: '16px',
  flexWrap: 'wrap'
};

const labelStyle = {
  fontSize: '13px',
  fontWeight: '600',
};

const minimalInputStyle = {
  flex: 1,
  padding: '12px',
};

const radioGroupStyle = {
  display: 'flex',
  gap: '20px'
};

const radioLabelStyle = {
  display: 'flex',
  gap: '8px'
};

const checkboxContainerStyle = {
  display: 'flex',
  gap: '10px'
};

const submitButtonStyle = {
  padding: '16px',
  backgroundColor: '#2563eb',
  color: 'white',
  border: 'none'
};

export default FeedbackForm;
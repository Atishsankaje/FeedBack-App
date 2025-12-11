import React, { useState, useEffect } from "react";
import FeedbackForm from "./FeedbackForm";
import FeedbackList from "./FeedbackList";

function App() {
  const [feedbacks, setFeedbacks] = useState([]);

  const fetchFeedbacks = async () => {
    const res = await fetch("http://localhost:5000/feedback");
    const data = await res.json();
    setFeedbacks(data);
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Feedback Form</h1>
      <FeedbackForm onSubmit={fetchFeedbacks} />
      <FeedbackList feedbacks={feedbacks} />
    </div>
  );
}

export default App;

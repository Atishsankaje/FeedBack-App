import React from "react";

function FeedbackList({ feedbacks }) {
  return (
    <div>
      <h2>Feedback List</h2>
      {feedbacks.length === 0 ? (
        <p>No feedback yet.</p>
      ) : (
        <ul>
          {feedbacks.map((fb) => (
            <li key={fb.id}>
              <strong>{fb.name}</strong> ({fb.email}): {fb.message}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default FeedbackList;

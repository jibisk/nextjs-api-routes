import { useState, Fragment } from "react";
import { buildFeedbackPath, extractFeedback } from "../api/feedback";

function FeedbackPage(props) {
  const [feedbackData, setFeedbackData] = useState([]);

  function loadFeedbackHandler(id) {
    fetch(`/api/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setFeedbackData(data.feedback);
      }); 
  }

  return (
    <Fragment>
    {feedbackData && <p>{feedbackData.email}</p>}
    <ul>
      {props.feedbackItem.map((item) => (
        <li key={item.id}>
          {item.feedbacktext} 
          <button onClick={loadFeedbackHandler.bind(null, item.id)}>
            Show Details
          </button>
        </li>
      ))}
    </ul>
  </Fragment>
  );
}

export async function getStaticProps() {
  const filePath = buildFeedbackPath();
  const data = extractFeedback(filePath);
  return {
    props: {
      feedbackItem: data,
    },
  };
}
export default FeedbackPage;

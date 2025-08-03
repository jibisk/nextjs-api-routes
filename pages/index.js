import { useRef,useState } from "react";

function HomePage() {

const [feedbackItem, setFeedbackItem] = useState([])
  
  const emailInputRef = useRef();
  const feedbackInputRef = useRef();

  function submitFormHandler(event) {
    event.preventDefault();
    const enteredEmail = emailInputRef.current.value;
    const enteredFeedback = feedbackInputRef.current.value;

    const reqBody = {
      email: enteredEmail,
      feedbacktext: enteredFeedback,
    };

    fetch("/api/feedback", {
      method: "POST",
      body: JSON.stringify(reqBody),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => response.json())
      .then((data) => console.log(data));
  }
  function loadFeedbackHandler() {
    fetch("/api/feedback")
      .then((response) => response.json())
      .then((data) => setFeedbackItem(data.feedback));

      
  }

  return (
    <div>
      <h1>The Home Page</h1>
      <form>
        <div>
          <label htmlFor="email">Email</label>
          <input type="email" id="email" ref={emailInputRef} />
        </div>
        <div>
          <label htmlFor="feedback">Feedabck</label>
          <textarea id="feedback" rows="5" ref={feedbackInputRef}></textarea>
        </div>
        <div>
          <button onClick={submitFormHandler}>Send</button>
        </div>
      </form>
      <button onClick={loadFeedbackHandler}>Load</button>
      <ul>
      { feedbackItem.map( item => <li key={item.id}>{item.email} - {item.feedbacktext}</li>)}
      </ul>
    </div>
  );
}

export default HomePage;

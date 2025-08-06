import { useEffect, useState } from "react";
import "./Quote.css";
const Quote_URL = "https://api.api-ninjas.com/v1/quotes";
const Quote = () => {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");

  const fetchQuote = async () => {
    try {
      const response = await fetch(Quote_URL, {
        headers: {
          "X-Api-Key": process.env.REACT_APP_API_KEY,
        },
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch quote");
      }

      const quoteData = data[0];
      setQuote(quoteData.quote);
      setAuthor(quoteData.author || "Unknown");
    } catch (error) {
      console.error("Error fetching quote:", error);
      setQuote(
        "Our Appologies(ᵕ—ᴗ—), we are unable to fetch a quote at this time."
      );
      setAuthor("");
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <>
      <h1 className="quote-title">Random Quote Generator</h1>
      <div className="quote-container">
        <p className="quote-text">"{quote}"</p>
        <p className="quote-author">- {author}</p>
        <div className="quote-btns">
          <button onClick={fetchQuote} className="quote-button">
            New Quote
          </button>
          <button
            className="quote-button share-button"
            onClick={() =>
              navigator.share({ title: "Random Quote", text: quote })
            }
          >
            Share
          </button>
        </div>
      </div>
    </>
  );
};

export default Quote;

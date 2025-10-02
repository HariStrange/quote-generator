const quotes = [
  {
    text: "Code is read much more often than it is written. Therefore, prioritize clarity.",
    author: "Guido van Rossum (Creator of Python)",
  },
  {
    text: "The only limit to our realization of tomorrow will be our doubts of today.",
    author: "Franklin D. Roosevelt",
  },
  {
    text: "The best time to plant a tree was 20 years ago. The second best time is now.",
    author: "Chinese Proverb",
  },
  {
    text: "Perfection is achieved not when there is nothing more to add, but rather when there is nothing more to take away.",
    author: "Antoine de Saint-Exupéry",
  },
  {
    text: "Time is the scarcest resource and unless it is managed, nothing else can be managed.",
    author: "Peter Drucker",
  },
  {
    text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    author: "Martin Fowler",
  },
  {
    text: "The secret of getting ahead is getting started. The secret of getting started is breaking your complex overwhelming tasks into small manageable tasks, and then start on the first one.",
    author: "Mark Twain",
  },
  {
    text: "The most dangerous phrase in the language is, 'We've always done it this way.'",
    author: "Grace Hopper (Computer Pioneer)",
  },
  {
    text: "We must use time as a tool, not as a couch.",
    author: "John F. Kennedy",
  },
  {
    text: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson",
  },
];

function getrandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

function displayQuote() {
  const quote = getrandomQuote();
  const quoteElement = document.getElementById("quote");
  quoteElement.innerHTML = `${quote.text} ~ ${quote.author}`;
}

const quoteButton = document.getElementById("generate-btn");

quoteButton.addEventListener("click", displayQuote);

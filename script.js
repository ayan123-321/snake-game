const quotes = [
  "Good design makes the next step obvious.",
  "Small details make a website feel trustworthy.",
  "A clear page beats a crowded page every time.",
  "Useful, fast, and calm is a strong design brief."
];

const quote = document.querySelector("#quote");
const quoteButton = document.querySelector("#quoteButton");

quoteButton.addEventListener("click", () => {
  const currentIndex = quotes.indexOf(quote.textContent);
  const nextIndex = (currentIndex + 1) % quotes.length;

  quote.textContent = quotes[nextIndex];
});

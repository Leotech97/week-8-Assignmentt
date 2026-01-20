const adviceList = [
  { id: 1, text: "Start before you feel ready." },
  { id: 2, text: "Consistency beats motivation." },
  { id: 3, text: "Done is better than perfect." },
  { id: 4, text: "Focus on progress, not speed." },
  { id: 5, text: "Learn by building real things." },
  { id: 6, text: "Small steps add up fast." },
  { id: 7, text: "Ask questions early." },
  { id: 8, text: "Take breaks, not burnout." },
  { id: 9, text: "Ship, then improve." },
  { id: 10, text: "Compare less, create more." },
  { id: 11, text: "Discipline creates freedom." },
  { id: 12, text: "Fail fast, learn faster." },
  { id: 13, text: "Master the basics first." },
  { id: 14, text: "Clarity comes from action." },
  { id: 15, text: "Protect your focus." },
  { id: 16, text: "Growth feels uncomfortable." },
  { id: 17, text: "One task at a time." },
  { id: 18, text: "Show up every day." },
  { id: 19, text: "Feedback is a gift." },
  { id: 20, text: "Keep going—you’re closer than you think." }
];

function newAdvice() {
  const random = adviceList[Math.floor(Math.random() * adviceList.length)];
  document.getElementById('advice').textContent = `“${random.text}”`;
  document.getElementById('advice-id').textContent = `ADVICE #${random.id}`;
}
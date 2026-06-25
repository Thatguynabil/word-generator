const WORD_BANK = ["lorem","ipsum","dolor","sit","amet","consectetur","adipiscing","elit","sed","do",
  "eiusmod","tempor","incididunt","ut","labore","et","dolore","magna","aliqua","enim",
  "ad","minim","veniam","quis","nostrud","exercitation","ullamco","laboris","nisi","aliquip",
  "ex","ea","commodo","consequat","duis","aute","irure","in","reprehenderit","voluptate",
  "velit","esse","cillum","fugiat","nulla","pariatur","excepteur","sint","occaecat","cupidatat",
  "non","proident","sunt","culpa","qui","officia","deserunt","mollit","anim","id","est",
  "laborum","sed","perspiciatis","unde","omnis","iste","natus","error","voluptatem","accusantium"];

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomWord() {
  return WORD_BANK[randomInt(0, WORD_BANK.length - 1)];
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function generateWords(count) {
  const words = [];
  for (let i = 0; i < count; i++) words.push(randomWord());
  words[0] = capitalize(words[0]);
  return words.join(" ") + ".";
}

function generateSentence() {
  const length = randomInt(6, 14);
  const words = [];
  for (let i = 0; i < length; i++) words.push(randomWord());
  words[0] = capitalize(words[0]);
  return words.join(" ") + ".";
}

function generateSentences(count) {
  const sentences = [];
  for (let i = 0; i < count; i++) sentences.push(generateSentence());
  return sentences.join(" ");
}

function generateParagraph() {
  const sentenceCount = randomInt(4, 8);
  return generateSentences(sentenceCount);
}

function generateParagraphs(count) {
  const paragraphs = [];
  for (let i = 0; i < count; i++) paragraphs.push(generateParagraph());
  return paragraphs;
}

function render(type, count) {
  const output = document.getElementById("output");
  output.innerHTML = "";

  if (type === "words") {
    const p = document.createElement("p");
    p.textContent = generateWords(count);
    output.appendChild(p);
  } else if (type === "sentences") {
    const p = document.createElement("p");
    p.textContent = generateSentences(count);
    output.appendChild(p);
  } else {
    generateParagraphs(count).forEach(text => {
      const p = document.createElement("p");
      p.textContent = text;
      output.appendChild(p);
    });
  }
}

document.getElementById("generateBtn").addEventListener("click", function (e) {
  e.preventDefault();
  let count = parseInt(document.getElementById("num").value, 10);
  if (isNaN(count) || count < 1) count = 1;
  if (count > 99) count = 99;
  const type = document.getElementById("type").value;
  render(type, count);
});

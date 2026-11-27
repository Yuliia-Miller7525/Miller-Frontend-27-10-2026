const votes = [
  { emoji: "\u{1FA76}", count: 0 },
  { emoji: "\u{1FA77}", count: 0 },
  { emoji: "\u{1FA75}", count: 0 },
  { emoji: "\u{1F90D}", count: 0 },
  { emoji: "\u{1F9E1}", count: 0 },
];

const voting = document.getElementById("voting");

votes.forEach(function (item) {
  const itemElement = document.createElement("div");
  const emojiElement = document.createElement("button");
  const countElement = document.createElement("p");

  itemElement.classList.add("voting__item");
  emojiElement.classList.add("voting__emoji");
  countElement.classList.add("voting__count");

  emojiElement.textContent = item.emoji;
  countElement.textContent = item.count;

  itemElement.append(emojiElement);
  itemElement.append(countElement);
  voting.append(itemElement);

  emojiElement.addEventListener("click", function () {
    item.count++;
    countElement.textContent = item.count;
  });
});

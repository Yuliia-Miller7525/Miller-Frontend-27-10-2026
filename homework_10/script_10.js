function generateList(array) {
  const ulElement = document.createElement("ul");

  array.forEach(function (item) {
    const liElement = document.createElement("li");

    if (Array.isArray(item)) {
      liElement.append(generateList(item));
    } else {
      liElement.textContent = item;
    }

    ulElement.append(liElement);
  });

  return ulElement;
}

const array = [1, 2, [1.1, 1.2, 1.3], 3];

document.body.append(generateList(array));

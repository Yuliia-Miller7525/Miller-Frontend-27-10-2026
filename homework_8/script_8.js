function getName() {
  const name = prompt("Введіть ваше ім'я:");

  if (name === null || name === "") {
    alert("Ім'я не може бути порожнім!");
    return getName();
  }

  return name;
}

function getAge() {
  const age = prompt("Введіть ваш вік:");

  if (
    age === null ||
    age === "" ||
    Number.isNaN(Number(age)) ||
    Number(age) < 18
  ) {
    alert("Введіть коректний вік (від 18 років)!");
    return getAge();
  }

  return Number(age);
}

function getCarBrand() {
  const brand = prompt("Введіть марку вашої машини:");

  if (brand === null || brand === "") {
    alert("Поле не може бути порожнім!");
    return getCarBrand();
  }

  return brand;
}

function getCarModel() {
  const model = prompt("Введіть модель вашої машини:");

  if (model === null || model === "") {
    alert("Поле не може бути порожнім!");
    return getCarModel();
  }

  return model;
}

function getCarYear() {
  const carYear = prompt("Введіть випуску вашої машини");

  if (carYear === null || carYear === "" || Number.isNaN(Number(carYear))) {
    alert("Введіть коректний рік випуску!");
    return getCarYear();
  }

  return Number(carYear);
}

function getCarColor() {
  const carColor = prompt("Введіть колір вашої машини");

  if (carColor === null || carColor === "") {
    alert("Поле не може бути порожнім!");
    return getCarColor();
  }

  return carColor;
}

function getCarTransmission() {
  const carTransmission = prompt("Введіть коробку передач вашої машини");

  if (carTransmission === null || carTransmission === "") {
    alert("Поле не може бути порожнім!");
    return getCarTransmission();
  } else if (carTransmission !== "автомат" && carTransmission !== "механіка") {
    alert("Зазначте автомат або механіка!");
    return getCarTransmission();
  }

  return carTransmission;
}

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  showInfo() {
    console.log(`Ім'я: ${this.name}, вік: ${this.age}`);
  }
}

class Car {
  constructor(brand, model, year, color, transmission) {
    this.brand = brand;
    this.model = model;
    this.year = year;
    this.color = color;
    this.transmission = transmission;
    this.owner = null;
  }

  showInfo() {
    console.log(
      `Марка: ${this.brand}, модель: ${this.model}, рік випуску: ${this.year}, колір: ${this.color}, коробка передач: ${this.transmission}, власник: ${this.owner ? this.owner.name : "Власника немає"}`,
    );
  }

  assignOwner(person) {
    this.owner = person;
  }
}

const person = new Person(getName(), getAge());

const car = new Car(
  getCarBrand(),
  getCarModel(),
  getCarYear(),
  getCarColor(),
  getCarTransmission(),
);

car.assignOwner(person);

person.showInfo();

car.showInfo();

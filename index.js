// === State ===
/* array for bank, odd numbers, and even numbers*/

const evenOrOdd = {
  bank: [],
  odds: [],
  evens: [],
};

/*function that checks if a number is even */
function isEven(num) {
  return num % 2 === 0;
}

/*function that checks if a number is odd */
function isOdd(num) {
  return num % 2 !== 0;
}

/*function that adds number to the bank*/
function addNum(num) {
  evenOrOdd.bank.push(num);
  render();
}

/*function that takes first number from bank, checks if it's even or odd and moves it */
function sortOne() {
  if (evenOrOdd.bank.length === 0) {
    return;
  }
  const firstNum = evenOrOdd.bank.shift();
  if (isOdd(firstNum)) {
    evenOrOdd.odds.push(firstNum);
  } else {
    evenOrOdd.evens.push(firstNum);
  }
  render();
}

/*function that takes all numbers from bank, checks if it's even or odd and moves it */
function sortAll() {
  while (evenOrOdd.bank.length > 0) {
    const firstNum = evenOrOdd.bank.shift();

    if (isOdd(firstNum)) {
      evenOrOdd.odds.push(firstNum);
    } else {
      evenOrOdd.evens.push(firstNum);
    }
  }
  render();
}

/* Function that submits the numbers entered*/
function NumberForm() {
  const $form = document.createElement("form");
  $form.innerHTML = `
  <label>
  Add a number to the bank
  <input name="number" />
  </label>
  <button>Add number</button>
  <button type="button" id="sort1">Sort 1</button>
  <button type="button" id="sortAll">Sort All</button>
  `;

  const $sortOneButton = $form.querySelector("#sort1");

  const $sortAllButton = $form.querySelector("#sortAll");

  $sortOneButton.addEventListener("click", sortOne);
  $sortAllButton.addEventListener("click", sortAll);

  $form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData($form);
    const number = Number(data.get("number"));
    addNum(number);
  });
  return $form;
}

function NumberList(title, numbers) {
  const $section = document.createElement("section");

  const $heading = document.createElement("h2");
  $heading.textContent = title;

  const $numbers = document.createElement("p");
  $numbers.textContent = numbers.join(", ");

  $section.append($heading, $numbers);

  return $section;
}

/**Putting it all together */

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
  <h1>Odds and Evens</h1>
  <NumberForm></NumberForm>
  <Bank></Bank>
  <Odds></Odds>
  <Evens></Evens>
  `;

  $app.querySelector("NumberForm").replaceWith(NumberForm());
  $app.querySelector("Bank").replaceWith(NumberList("Bank", evenOrOdd.bank));
  $app.querySelector("Odds").replaceWith(NumberList("Odds", evenOrOdd.odds));
  $app.querySelector("Evens").replaceWith(NumberList("Evens", evenOrOdd.evens));
}

render();

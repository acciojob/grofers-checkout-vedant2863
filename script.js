const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
  // get all price elements
  const prices = document.querySelectorAll(".price");

  let total = 0;

  // calculate sum
  prices.forEach(price => {
    total += Number(price.textContent);
  });

  // create new row
  const table = document.querySelector("table");
  const newRow = document.createElement("tr");

  const cell = document.createElement("td");
  cell.colSpan = 2; // span across both columns
  cell.textContent = total;

  newRow.appendChild(cell);
  table.appendChild(newRow);
};

getSumBtn.addEventListener("click", getSum);
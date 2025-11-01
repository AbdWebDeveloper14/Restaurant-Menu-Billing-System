
document.title = "Restaurant Menu Billing System"
document.body.style.fontFamily = "Poppins, Arial";
document.body.style.textAlign = "center";
document.body.style.background = "#f2f2f2";
document.body.style.padding = "30px";

const heading = document.createElement("h1");
heading.textContent = "Restaurant Menu Billing System";
heading.style.color = "#222";
document.body.appendChild(heading);

const menuData = {
  "Add Items": [
    { name: "Zinger Burger", price: 450 },
    { name: "Beef Burger", price: 500 },
    { name: "Chicken Roll", price: 200 },
    { name: "Shawarma", price: 250 }
  ],
  "Soft Drinks": [
    { name: "Coke", price: 100 },
    { name: "Pepsi", price: 100 },
    { name: "7Up", price: 100 }
  ],
  "Fries": [
    { name: "Regular Fries", price: 120 },
    { name: "Cheese Fries", price: 180 }
  ],
  "Dessert": [
    { name: "Ice Cream", price: 200 },
    { name: "Brownie", price: 250 }
  ],
  "Extra Items": [
    { name: "Ketchup", price: 20 },
    { name: "Mayo Dip", price: 30 },
    { name: "Garlic Sauce", price: 40 }
  ]
};

const table = document.createElement("table");
Object.assign(table.style, {
  margin: "auto",
  borderCollapse: "collapse",
  width: "90%",
  background: "#fff",
  boxShadow: "0 0 10px rgba(0,0,0,0.2)",
  textAlign: "center"
});


const headerRow = document.createElement("tr");
Object.keys(menuData).forEach(cat => {
  const th = document.createElement("th");
  th.textContent = cat;
  Object.assign(th.style, {
    border: "1px solid #ccc",
    padding: "10px",
    background: "#4CAF50",
    color: "white"
  });
  headerRow.appendChild(th);
});
table.appendChild(headerRow);


const maxItems = Math.max(...Object.values(menuData).map(arr => arr.length));


function createColumns(callback) {
  for (let i = 0; i < maxItems; i++) {
    const tr = document.createElement("tr");
    Object.values(menuData).forEach(items => {
      const td = document.createElement("td");
      td.style.border = "1px solid #ccc";
      td.style.padding = "8px";

     
      callback(td, items[i]);
      tr.appendChild(td);
    });
    table.appendChild(tr);
  }
}


function addCheckbox(cell, item) {
  if (item) {
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = item.name;
    checkbox.dataset.price = item.price;

    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(` ${item.name} - Rs.${item.price}`));
    cell.appendChild(label);
  } else {
    cell.textContent = "-";
  }
}

createColumns(addCheckbox);
document.body.appendChild(table);

const btn = document.createElement("button");
btn.textContent = "Create Bill";
Object.assign(btn.style, {
  marginTop: "20px",
  padding: "10px 20px",
  fontSize: "16px",
  border: "none",
  borderRadius: "5px",
  background: "#4CAF50",
  color: "white",
  cursor: "pointer"
});
document.body.appendChild(btn);


function calculateBill(callback) {
  const selected = [...document.querySelectorAll("input[type='checkbox']:checked")];
  const billItems = selected.map(i => ({
    name: i.value,
    price: parseInt(i.dataset.price)
  }));

  const total = billItems.reduce((sum, i) => sum + i.price, 0);
  callback(billItems, total);
}


function displayBill(items, total) {
  const billDiv = document.createElement("div");
  Object.assign(billDiv.style, {
    marginTop: "25px",
    padding: "20px",
    background: "#fff",
    border: "1px solid #ccc",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)"
  });

  const itemList = items.map(i => `${i.name} - Rs.${i.price}`).join("<br>");
  billDiv.innerHTML = `<h2>Your Bill</h2>${itemList}<hr><h3>Total: Rs.${total}</h3>`;
  document.body.appendChild(billDiv);
}


btn.onclick = () => {
  calculateBill(displayBill);
};

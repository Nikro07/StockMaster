let inventory = [];

function addItem() {
    const name = document.getElementById("itemName").value;
    const stock = parseInt(document.getElementById("itemStock").value);
    const limit = parseInt(document.getElementById("stockLimit").value);

    if (!name || isNaN(stock) || isNaN(limit)) {
        alert("Fill all fields");
        return;
    }

    let inventory = JSON.parse(localStorage.getItem("inventory")) || [];

    inventory.push({ name, stock, limit });

    localStorage.setItem("inventory", JSON.stringify(inventory));

    renderTable();
}

function renderTable() {
    let inventory = JSON.parse(localStorage.getItem("inventory")) || [];

    const table = document.getElementById("inventoryTable");
    table.innerHTML = "";

    inventory.forEach((item, index) => {
        let status = item.stock <= item.limit ? "LOW" : "OK";
        let statusClass = item.stock <= item.limit ? "low" : "ok";

        let row = `
        <tr>
            <td>${item.name}</td>
            <td>${item.stock}</td>
            <td>${item.limit}</td>
            <td class="${statusClass}">${status}</td>
            <td>
                <button onclick="alertSupplier(${index})">Alert</button>
                <button onclick="removeItem(${index})">Remove</button>
            </td>
        </tr>
        `;

        table.innerHTML += row;
    });
}

function alertSupplier(index) {
    alert(`Supplier alerted for ${inventory[index].name}`);
}

function removeItem(index) {
    let inventory = JSON.parse(localStorage.getItem("inventory")) || [];

    inventory.splice(index, 1);

    localStorage.setItem("inventory", JSON.stringify(inventory));

    renderTable();
}

function generateReport() {
    let total = inventory.length;
    let lowStock = inventory.filter(i => i.stock <= i.limit).length;

    document.getElementById("report").textContent =
        `Total Items: ${total} | Low Stock: ${lowStock}`;

    showNotification();
}   

function showNotification() {
    const notif = document.getElementById("notification");
    notif.classList.add("show");

    setTimeout(() => {
        notif.classList.remove("show");
    }, 3000);
}
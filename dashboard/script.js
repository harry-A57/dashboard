// ===============================
// Dark Mode
// ===============================
document.getElementById("themeBtn").addEventListener("click", function () {

    document.body.classList.toggle("dark");

});


// ===============================
// Search Transactions
// ===============================
function searchTransactions() {

    let input = document.getElementById("searchInput");
    let filter = input.value.toUpperCase();

    let table = document.getElementById("transactionTable");
    let tr = table.getElementsByTagName("tr");

    for (let i = 1; i < tr.length; i++) {

        let td = tr[i].getElementsByTagName("td")[1];

        if (td) {

            let txt = td.textContent || td.innerText;

            if (txt.toUpperCase().indexOf(filter) > -1) {
                tr[i].style.display = "";
            } else {
                tr[i].style.display = "none";
            }

        }

    }

}


// ===============================
// Money Transfer
// ===============================
document.getElementById("transferForm").addEventListener("submit", function (e) {

    e.preventDefault();

    let receiver = document.getElementById("receiver").value.trim();
    let amount = parseFloat(document.getElementById("amount").value);

    let message = document.getElementById("transferMessage");

    message.innerHTML = "⏳ Processing Transfer...";
    message.style.color = "blue";

    setTimeout(function () {

        if (receiver === "" || isNaN(amount) || amount <= 0) {

            message.innerHTML = "❌ Transfer Failed! Enter valid details.";
            message.style.color = "red";

        } else {

            message.innerHTML = "✅ ₹" + amount + " transferred successfully to " + receiver;
            message.style.color = "green";

            document.getElementById("transferForm").reset();

        }

    }, 2000);

});


// ===============================
// Finance Chart
// ===============================
const ctx = document.getElementById("financeChart");

new Chart(ctx, {

    type: "bar",

    data: {

        labels: ["Income", "Expenses"],

        datasets: [{

            label: "Amount (₹)",

            data: [50000, 18000],

            backgroundColor: [
                "#22c55e",
                "#ef4444"
            ]

        }]

    },

    options: {

        responsive: true,

        plugins: {

            legend: {

                display: true

            }

        }

    }

});
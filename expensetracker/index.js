/* =====================================================
   EXPENSE TRACKER & FINANCIAL DASHBOARD

   Technologies:
   - HTML
   - CSS
   - Vanilla JavaScript
   - LocalStorage

===================================================== */


/* =====================================================
   DOM ELEMENTS
===================================================== */

const transactionForm =
    document.getElementById("transactionForm");

const descriptionInput =
    document.getElementById("description");

const amountInput =
    document.getElementById("amount");

const typeInput =
    document.getElementById("type");

const categoryInput =
    document.getElementById("category");

const dateInput =
    document.getElementById("date");

const paymentMethodInput =
    document.getElementById("paymentMethod");

const submitBtn =
    document.getElementById("submitBtn");

const cancelEditBtn =
    document.getElementById("cancelEditBtn");


const transactionTable =
    document.getElementById("transactionTable");

const emptyMessage =
    document.getElementById("emptyMessage");


const searchInput =
    document.getElementById("searchInput");

const typeFilter =
    document.getElementById("typeFilter");

const categoryFilter =
    document.getElementById("categoryFilter");

const sortFilter =
    document.getElementById("sortFilter");


const totalIncome =
    document.getElementById("totalIncome");

const totalExpenses =
    document.getElementById("totalExpenses");

const balance =
    document.getElementById("balance");

const monthlyBudget =
    document.getElementById("monthlyBudget");


const budgetSpent =
    document.getElementById("budgetSpent");

const budgetRemaining =
    document.getElementById("budgetRemaining");

const budgetProgress =
    document.getElementById("budgetProgress");

const budgetPercentage =
    document.getElementById("budgetPercentage");


const setBudgetBtn =
    document.getElementById("setBudgetBtn");


const categoryAnalysis =
    document.getElementById("categoryAnalysis");

const financialStatistics =
    document.getElementById("financialStatistics");


const clearHistoryBtn = null;

const exportBtn =
    document.getElementById("exportBtn");


/* =====================================================
   APPLICATION STATE
===================================================== */

let transactions =
    JSON.parse(
        localStorage.getItem("transactions")
    ) || [];


let budget =
    Number(
        localStorage.getItem("monthlyBudget")
    ) || 0;


let editingId = null;


/* =====================================================
   INITIALIZE APPLICATION
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        /*
            Set today's date
        */

        dateInput.value =
            getTodayDate();


        /*
            Display application
        */

        updateDashboard();

    }
);


/* =====================================================
   FORM SUBMIT
===================================================== */

transactionForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        /*
            Get values
        */

        const description =
            descriptionInput.value.trim();

        const amount =
            Number(amountInput.value);

        const type =
            typeInput.value;

        const category =
            categoryInput.value;

        const date =
            dateInput.value;

        const paymentMethod =
            paymentMethodInput.value;


        /*
            Validation
        */

        if (!description) {

            alert(
                "Please enter a description."
            );

            return;

        }


        if (!amount || amount <= 0) {

            alert(
                "Please enter a valid amount."
            );

            return;

        }


        if (!date) {

            alert(
                "Please select a date."
            );

            return;

        }


        /*
            EDIT EXISTING TRANSACTION
        */

        if (editingId !== null) {

            updateTransaction(
                editingId,
                description,
                amount,
                type,
                category,
                date,
                paymentMethod
            );

        }


        /*
            ADD NEW TRANSACTION
        */

        else {

            addTransaction(
                description,
                amount,
                type,
                category,
                date,
                paymentMethod
            );

        }


        /*
            Reset form
        */

        resetForm();

    }
);


/* =====================================================
   ADD TRANSACTION
===================================================== */

function addTransaction(
    description,
    amount,
    type,
    category,
    date,
    paymentMethod
) {

    const transaction = {

        id: Date.now(),

        description: description,

        amount: amount,

        type: type,

        category: category,

        date: date,

        paymentMethod: paymentMethod

    };


    transactions.push(transaction);


    saveTransactions();


    updateDashboard();

}


/* =====================================================
   UPDATE TRANSACTION
===================================================== */

function updateTransaction(
    id,
    description,
    amount,
    type,
    category,
    date,
    paymentMethod
) {

    transactions =
        transactions.map(
            function (transaction) {

                if (
                    transaction.id === id
                ) {

                    return {

                        ...transaction,

                        description:
                            description,

                        amount:
                            amount,

                        type:
                            type,

                        category:
                            category,

                        date:
                            date,

                        paymentMethod:
                            paymentMethod

                    };

                }


                return transaction;

            }
        );


    saveTransactions();


    updateDashboard();

}


/* =====================================================
   DELETE TRANSACTION
===================================================== */

function deleteTransaction(id) {

    const transaction =
        transactions.find(
            function (item) {

                return item.id === id;

            }
        );


    if (!transaction) {

        return;

    }


    const confirmed =
        confirm(
            `Delete "${transaction.description}"?`
        );


    if (!confirmed) {

        return;

    }


    transactions =
        transactions.filter(
            function (item) {

                return item.id !== id;

            }
        );


    saveTransactions();


    updateDashboard();

}


/* =====================================================
   EDIT TRANSACTION
===================================================== */

function editTransaction(id) {

    const transaction =
        transactions.find(
            function (item) {

                return item.id === id;

            }
        );


    if (!transaction) {

        return;

    }


    /*
        Fill form
    */

    descriptionInput.value =
        transaction.description;

    amountInput.value =
        transaction.amount;

    typeInput.value =
        transaction.type;

    categoryInput.value =
        transaction.category;

    dateInput.value =
        transaction.date;

    paymentMethodInput.value =
        transaction.paymentMethod;


    /*
        Set editing mode
    */

    editingId =
        transaction.id;


    submitBtn.textContent =
        "Update Transaction";


    cancelEditBtn.classList.remove(
        "hidden"
    );


    /*
        Scroll to form
    */

    transactionForm.scrollIntoView({
        behavior: "smooth"
    });

}


/* =====================================================
   CANCEL EDIT
===================================================== */

cancelEditBtn.addEventListener(
    "click",
    function () {

        resetForm();

    }
);


/* =====================================================
   RESET FORM
===================================================== */

function resetForm() {

    transactionForm.reset();


    dateInput.value =
        getTodayDate();


    editingId = null;


    submitBtn.textContent =
        "Add Transaction";


    cancelEditBtn.classList.add(
        "hidden"
    );

}


/* =====================================================
   SAVE TRANSACTIONS
===================================================== */

function saveTransactions() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}


/* =====================================================
   SAVE BUDGET
===================================================== */

function saveBudget() {

    localStorage.setItem(
        "monthlyBudget",
        budget.toString()
    );

}


/* =====================================================
   UPDATE ENTIRE DASHBOARD
===================================================== */

function updateDashboard() {

    updateSummary();

    updateBudget();

    displayTransactions();

    updateCategoryAnalysis();

    updateStatistics();

}


/* =====================================================
   SUMMARY CALCULATIONS
===================================================== */

function updateSummary() {

    const income =
        transactions
            .filter(
                function (transaction) {

                    return transaction.type === "income";

                }
            )
            .reduce(
                function (total, transaction) {

                    return total +
                        transaction.amount;

                },
                0
            );


    const expenses =
        transactions
            .filter(
                function (transaction) {

                    return transaction.type === "expense";

                }
            )
            .reduce(
                function (total, transaction) {

                    return total +
                        transaction.amount;

                },
                0
            );


    const currentBalance =
        income - expenses;


    totalIncome.textContent =
        formatCurrency(income);


    totalExpenses.textContent =
        formatCurrency(expenses);


    balance.textContent =
        formatCurrency(currentBalance);


    monthlyBudget.textContent =
        formatCurrency(budget);

}


/* =====================================================
   FILTER TRANSACTIONS
===================================================== */

function getFilteredTransactions() {

    const search =
        searchInput.value
            .trim()
            .toLowerCase();


    const type =
        typeFilter.value;


    const category =
        categoryFilter.value;


    const sort =
        sortFilter.value;


    let result =
        [...transactions];


    /*
        SEARCH
    */

    if (search) {

        result =
            result.filter(
                function (transaction) {

                    return (

                        transaction.description
                            .toLowerCase()
                            .includes(search)

                        ||

                        transaction.category
                            .toLowerCase()
                            .includes(search)

                        ||

                        transaction.paymentMethod
                            .toLowerCase()
                            .includes(search)

                    );

                }
            );

    }


    /*
        TYPE FILTER
    */

    if (type !== "all") {

        result =
            result.filter(
                function (transaction) {

                    return transaction.type === type;

                }
            );

    }


    /*
        CATEGORY FILTER
    */

    if (category !== "all") {

        result =
            result.filter(
                function (transaction) {

                    return transaction.category === category;

                }
            );

    }


    /*
        SORT
    */

    if (sort === "newest") {

        result.sort(
            function (a, b) {

                return new Date(b.date) -
                    new Date(a.date);

            }
        );

    }


    else if (sort === "oldest") {

        result.sort(
            function (a, b) {

                return new Date(a.date) -
                    new Date(b.date);

            }
        );

    }


    else if (sort === "high") {

        result.sort(
            function (a, b) {

                return b.amount -
                    a.amount;

            }
        );

    }


    else if (sort === "low") {

        result.sort(
            function (a, b) {

                return a.amount -
                    b.amount;

            }
        );

    }


    else if (sort === "az") {

        result.sort(
            function (a, b) {

                return a.description
                    .localeCompare(
                        b.description
                    );

            }
        );

    }


    return result;

}


/* =====================================================
   DISPLAY TRANSACTIONS
===================================================== */

function displayTransactions() {

    const filtered =
        getFilteredTransactions();


    transactionTable.innerHTML =
        "";


    if (filtered.length === 0) {

        emptyMessage.classList.remove(
            "hidden"
        );

        return;

    }


    emptyMessage.classList.add(
        "hidden"
    );


    filtered.forEach(
        function (transaction) {

            const row =
                document.createElement("tr");


            const amountClass =
                transaction.type === "income"
                    ? "income-text"
                    : "expense-text";


            const amountSign =
                transaction.type === "income"
                    ? "+"
                    : "-";


            const badgeClass =
                transaction.type === "income"
                    ? "income-badge"
                    : "expense-badge";


            const typeText =
                transaction.type
                    .charAt(0)
                    .toUpperCase()
                +
                transaction.type
                    .slice(1);


            row.innerHTML = `

                <td>
                    ${escapeHTML(
                        transaction.description
                    )}
                </td>

                <td>

                    <span
                        class="type-badge ${badgeClass}"
                    >
                        ${typeText}
                    </span>

                </td>

                <td>
                    ${escapeHTML(
                        transaction.category
                    )}
                </td>

                <td
                    class="${amountClass}"
                >
                    ${amountSign}
                    ${formatCurrency(
                        transaction.amount
                    )}
                </td>

                <td>
                    ${formatDisplayDate(
                        transaction.date
                    )}
                </td>

                <td>
                    ${escapeHTML(
                        transaction.paymentMethod
                    )}
                </td>

                <td>

                    <button
                        class="action-btn edit-btn"
                        onclick="editTransaction(${transaction.id})"
                    >
                        Edit
                    </button>

                    <button
                        class="action-btn delete-btn"
                        onclick="deleteTransaction(${transaction.id})"
                    >
                        Delete
                    </button>

                </td>

            `;


            transactionTable.appendChild(row);

        }
    );

}


/* =====================================================
   FILTER EVENT LISTENERS
===================================================== */

searchInput.addEventListener(
    "input",
    displayTransactions
);


typeFilter.addEventListener(
    "change",
    displayTransactions
);


categoryFilter.addEventListener(
    "change",
    displayTransactions
);


sortFilter.addEventListener(
    "change",
    displayTransactions
);


/* =====================================================
   BUDGET
===================================================== */

setBudgetBtn.addEventListener(
    "click",
    function () {

        const value =
            prompt(
                "Enter your monthly budget:"
            );


        if (value === null) {

            return;

        }


        const amount =
            Number(value);


        if (isNaN(amount) || amount < 0) {

            alert(
                "Please enter a valid budget."
            );

            return;

        }


        budget = amount;


        saveBudget();


        updateDashboard();

    }
);


/* =====================================================
   UPDATE BUDGET
===================================================== */

function updateBudget() {

    const expenses =
        transactions
            .filter(
                function (transaction) {

                    return transaction.type === "expense";

                }
            )
            .reduce(
                function (total, transaction) {

                    return total +
                        transaction.amount;

                },
                0
            );


    const remaining =
        budget - expenses;


    budgetSpent.textContent =
        formatCurrency(expenses);


    budgetRemaining.textContent =
        formatCurrency(
            Math.max(remaining, 0)
        );


    if (budget <= 0) {

        budgetProgress.style.width =
            "0%";

        budgetPercentage.textContent =
            "No budget set.";

        return;

    }


    let percentage =
        (expenses / budget) * 100;


    /*
        Limit visual bar to 100%
    */

    const progress =
        Math.min(
            percentage,
            100
        );


    budgetProgress.style.width =
        `${progress}%`;


    budgetPercentage.textContent =
        `${percentage.toFixed(1)}% used`;

}


/* =====================================================
   CATEGORY ANALYSIS
===================================================== */

function updateCategoryAnalysis() {

    const expenses =
        transactions.filter(
            function (transaction) {

                return transaction.type === "expense";

            }
        );


    const totalExpenses =
        expenses.reduce(
            function (total, transaction) {

                return total +
                    transaction.amount;

            },
            0
        );


    if (expenses.length === 0) {

        categoryAnalysis.innerHTML =
            "<p>No expense data available.</p>";

        return;

    }


    /*
        Group expenses by category
    */

    const categoryTotals = {};


    expenses.forEach(
        function (transaction) {

            if (
                !categoryTotals[
                    transaction.category
                ]
            ) {

                categoryTotals[
                    transaction.category
                ] = 0;

            }


            categoryTotals[
                transaction.category
            ] += transaction.amount;

        }
    );


    /*
        Convert object to array
        and sort
    */

    const sortedCategories =
        Object.entries(
            categoryTotals
        )
        .sort(
            function (a, b) {

                return b[1] - a[1];

            }
        );


    categoryAnalysis.innerHTML =
        "";


    sortedCategories.forEach(
        function ([category, amount]) {

            const percentage =
                totalExpenses === 0
                    ? 0
                    : (
                        amount /
                        totalExpenses
                    ) * 100;


            const row =
                document.createElement("div");


            row.className =
                "category-row";


            row.innerHTML = `

                <div class="category-header">

                    <span class="category-name">
                        ${escapeHTML(category)}
                    </span>

                    <span class="category-amount">
                        ${formatCurrency(amount)}
                        (${percentage.toFixed(1)}%)
                    </span>

                </div>

                <div class="category-progress">

                    <div
                        class="category-progress-bar"
                        style="width: ${percentage}%"
                    ></div>

                </div>

            `;


            categoryAnalysis.appendChild(row);

        }
    );

}


/* =====================================================
   FINANCIAL STATISTICS
===================================================== */

function updateStatistics() {

    const expenses =
        transactions.filter(
            function (transaction) {

                return transaction.type === "expense";

            }
        );


    const income =
        transactions.filter(
            function (transaction) {

                return transaction.type === "income";

            }
        );


    /*
        Average expense
    */

    const averageExpense =
        expenses.length === 0
            ? 0
            : expenses.reduce(
                function (total, transaction) {

                    return total +
                        transaction.amount;

                },
                0
            ) / expenses.length;


    /*
        Highest expense
    */

    const highestExpense =
        expenses.length === 0
            ? null
            : expenses.reduce(
                function (highest, transaction) {

                    return transaction.amount >
                        highest.amount
                        ? transaction
                        : highest;

                }
            );


    /*
        Lowest expense
    */

    const lowestExpense =
        expenses.length === 0
            ? null
            : expenses.reduce(
                function (lowest, transaction) {

                    return transaction.amount <
                        lowest.amount
                        ? transaction
                        : lowest;

                }
            );


    /*
        Number of transactions
    */

    const transactionCount =
        transactions.length;


    /*
        Income count
    */

    const incomeCount =
        income.length;


    /*
        Expense count
    */

    const expenseCount =
        expenses.length;


    /*
        Build HTML
    */

    financialStatistics.innerHTML = `

        <div class="stat-row">

            <span class="stat-label">
                Total Transactions
            </span>

            <span class="stat-value">
                ${transactionCount}
            </span>

        </div>


        <div class="stat-row">

            <span class="stat-label">
                Income Transactions
            </span>

            <span class="stat-value">
                ${incomeCount}
            </span>

        </div>


        <div class="stat-row">

            <span class="stat-label">
                Expense Transactions
            </span>

            <span class="stat-value">
                ${expenseCount}
            </span>

        </div>


        <div class="stat-row">

            <span class="stat-label">
                Average Expense
            </span>

            <span class="stat-value">
                ${formatCurrency(
                    averageExpense
                )}
            </span>

        </div>


        <div class="stat-row">

            <span class="stat-label">
                Highest Expense
            </span>

            <span class="stat-value">

                ${
                    highestExpense
                        ? formatCurrency(
                            highestExpense.amount
                        )
                        : "$0.00"
                }

            </span>

        </div>


        <div class="stat-row">

            <span class="stat-label">
                Lowest Expense
            </span>

            <span class="stat-value">

                ${
                    lowestExpense
                        ? formatCurrency(
                            lowestExpense.amount
                        )
                        : "$0.00"
                }

            </span>

        </div>

    `;

}


/* =====================================================
   EXPORT CSV
===================================================== */

exportBtn.addEventListener(
    "click",
    exportCSV
);


function exportCSV() {

    if (transactions.length === 0) {

        alert(
            "There are no transactions to export."
        );

        return;

    }


    const headers = [

        "Description",
        "Type",
        "Category",
        "Amount",
        "Date",
        "Payment Method"

    ];


    const rows =
        transactions.map(
            function (transaction) {

                return [

                    transaction.description,

                    transaction.type,

                    transaction.category,

                    transaction.amount,

                    transaction.date,

                    transaction.paymentMethod

                ];

            }
        );


    const csvContent = [

        headers,

        ...rows

    ]
    .map(
        function (row) {

            return row
                .map(
                    function (value) {

                        return `"${String(value)
                            .replace(/"/g, '""')}"`;

                    }
                )
                .join(",");

        }
    )
    .join("\n");


    const blob =
        new Blob(
            [csvContent],
            {
                type: "text/csv;charset=utf-8;"
            }
        );


    const url =
        URL.createObjectURL(blob);


    const link =
        document.createElement("a");


    link.href = url;

    link.download =
        "expense-report.csv";


    document.body.appendChild(link);


    link.click();


    document.body.removeChild(link);


    URL.revokeObjectURL(url);

}


/* =====================================================
   UTILITY FUNCTIONS
===================================================== */


/*
    Format currency
*/

function formatCurrency(amount) {

    return new Intl.NumberFormat(
        "en-US",
        {
            style: "currency",
            currency: "USD"
        }
    ).format(amount);

}


/*
    Today's date
*/

function getTodayDate() {

    const today =
        new Date();


    const year =
        today.getFullYear();


    const month =
        String(
            today.getMonth() + 1
        ).padStart(2, "0");


    const day =
        String(
            today.getDate()
        ).padStart(2, "0");


    return `${year}-${month}-${day}`;

}


/*
    Display date
*/

function formatDisplayDate(date) {

    return new Date(
        date + "T00:00:00"
    ).toLocaleDateString(
        "en-US",
        {
            year: "numeric",
            month: "short",
            day: "numeric"
        }
    );

}


/*
    Protect HTML output
*/

function escapeHTML(value) {

    const div =
        document.createElement("div");

    div.textContent =
        value;

    return div.innerHTML;

}
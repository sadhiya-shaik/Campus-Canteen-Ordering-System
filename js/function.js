
// FUNCTION DETAILS

function showFunction(type) {

    const details = document.getElementById("functionDetails");
    const output = document.getElementById("functionOutput");

    output.innerHTML = "";

    if (type === "declaration") {

        details.innerHTML = `
            <h3>Function Declaration (Named Function)</h3>

            <p>
            <b>Definition:</b> A function defined using the
            function keyword followed by a function name.
            </p>

            <p>
            <b>Use Case:</b> Calculating the total amount
            of items in a shopping cart.
            </p>

            <h4>Example Code:</h4>

            <pre>
function calculateTotal(price, quantity) {
    return price * quantity;
}

console.log(calculateTotal(100, 2));
            </pre>

            <button onclick="showOutput('declaration')">
                Show Output
            </button>
        `;
    }

    else if (type === "expression") {

        details.innerHTML = `
            <h3>Function Expression</h3>

            <p>
            <b>Definition:</b> A function assigned to a variable.
            It can be named or anonymous.
            </p>

            <p>
            <b>Use Case:</b> Calculating GST on the shopping
            cart amount.
            </p>

            <h4>Example Code:</h4>

            <pre>
const calculateGST = function(amount) {
    return amount * 0.05;
};

console.log(calculateGST(500));
            </pre>

            <button onclick="showOutput('expression')">
                Show Output
            </button>
        `;
    }

    else if (type === "arrow") {

        details.innerHTML = `
            <h3>Arrow Function</h3>

            <p>
            <b>Definition:</b> A shorter way of writing
            function expressions using the arrow (=>) syntax.
            </p>

            <p>
            <b>Use Case:</b> Calculating discounts or performing
            simple mathematical operations.
            </p>

            <h4>Example Code:</h4>

            <pre>
const calculateDiscount = (amount) => amount * 0.10;

console.log(calculateDiscount(500));
            </pre>

            <button onclick="showOutput('arrow')">
                Show Output
            </button>
        `;
    }

    else if (type === "anonymous") {

        details.innerHTML = `
            <h3>Anonymous Function</h3>

            <p>
            <b>Definition:</b> A function without a name,
            commonly used as a callback or event handler.
            </p>

            <p>
            <b>Use Case:</b> Executing an operation when
            a user clicks a button.
            </p>

            <h4>Example Code:</h4>

            <pre>
document.getElementById("orderBtn")
.addEventListener("click", function() {
    console.log("Order button clicked");
});
            </pre>

            <button onclick="showOutput('anonymous')">
                Show Output
            </button>
        `;
    }

    else if (type === "iife") {

        details.innerHTML = `
            <h3>Immediately Invoked Function Expression (IIFE)</h3>

            <p>
            <b>Definition:</b> A function that executes
            immediately after it is defined.
            </p>

            <p>
            <b>Use Case:</b> Initializing the canteen
            application when the page loads.
            </p>

            <h4>Example Code:</h4>

            <pre>
(function() {
    console.log("Canteen Application Initialized");
})();
            </pre>

            <button onclick="showOutput('iife')">
                Show Output
            </button>
        `;
    }
}


// FUNCTION OUTPUTS

function showOutput(type) {

    const output = document.getElementById("functionOutput");

    let result;

    if (type === "declaration") {

        function calculateTotal(price, quantity) {
            return price * quantity;
        }

        result = calculateTotal(100, 2);

    }

    else if (type === "expression") {

        const calculateGST = function(amount) {
            return amount * 0.05;
        };

        result = calculateGST(500);

    }

    else if (type === "arrow") {

        const calculateDiscount = (amount) => amount * 0.10;

        result = calculateDiscount(500);

    }

    else if (type === "anonymous") {

        let message = "";

        const orderHandler = function() {
            message = "Order button clicked";
        };

        orderHandler();

        result = message;

    }

    else if (type === "iife") {

        let message = (function() {
            return "Canteen Application Initialized";
        })();

        result = message;

    }

    output.innerHTML = `
        <h4>Actual Output:</h4>
        <pre>${result}</pre>
    `;
}


function showTrigger(type) {

    let content = document.getElementById("triggerDetails");

    if (type === "click") {

        content.innerHTML = `
            <h2>1. click()</h2>

            <p><b>Definition:</b> Programmatically triggers
            the click action on an HTML element.</p>

            <p><b>Use Case:</b> Automatically triggering
            the Add to Cart button.</p>

            <h3>Syntax:</h3>

            <pre>document.getElementById("cartBtn").click();</pre>

            <h3>Active Example:</h3>

            <button id="cartBtn"
            onclick="document.getElementById('triggerResult').innerHTML =
            'Add to Cart button clicked!'">
                Add to Cart
            </button>

            <button onclick="document.getElementById('cartBtn').click()">
                Trigger Click
            </button>

            <p id="triggerResult"></p>
        `;
    }


    else if (type === "dispatch") {

        content.innerHTML = `
            <h2>2. dispatchEvent()</h2>

            <p><b>Definition:</b> Dispatches an event
            to an HTML element programmatically.</p>

            <p><b>Use Case:</b> Triggering an event
            after adding an item to the cart.</p>

            <h3>Syntax:</h3>

            <pre>
const event = new Event("itemAdded");
document.getElementById("cart").dispatchEvent(event);
            </pre>

            <h3>Active Example:</h3>

            <button onclick="runDispatch()">
                Dispatch Event
            </button>

            <p id="triggerResult"></p>
        `;

    }


    else if (type === "custom") {

        content.innerHTML = `
            <h2>3. Custom Events</h2>

            <p><b>Definition:</b> Custom events are
            user-defined events created to communicate
            application-specific actions.</p>

            <p><b>Use Case:</b> Notifying different
            application sections when an order is placed.</p>

            <h3>Syntax:</h3>

            <pre>
const orderEvent = new CustomEvent("orderPlaced", {
    detail: {
        orderId: 101,
        status: "Success"
    }
});

document.dispatchEvent(orderEvent);
            </pre>

            <h3>Active Example:</h3>

            <button onclick="runCustomEvent()">
                Place Order
            </button>

            <p id="triggerResult"></p>
        `;

    }

}


// DISPATCH EVENT EXAMPLE

function runDispatch() {

    const cart = document.createElement("div");

    cart.addEventListener("itemAdded", function() {

        document.getElementById("triggerResult").innerHTML =
            "Cart updated successfully!";

    });

    const event = new Event("itemAdded");

    cart.dispatchEvent(event);

}


// CUSTOM EVENT EXAMPLE

function runCustomEvent() {

    document.addEventListener("orderPlaced", function(event) {

        document.getElementById("triggerResult").innerHTML =
            "Order ID: " + event.detail.orderId +
            " | Status: " + event.detail.status;

    }, { once: true });

    const orderEvent = new CustomEvent("orderPlaced", {

        detail: {
            orderId: 101,
            status: "Success"
        }

    });

    document.dispatchEvent(orderEvent);

}

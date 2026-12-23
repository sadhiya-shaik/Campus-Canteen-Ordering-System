
// VARIABLES FUNCTION

function showVariables() {

    document.getElementById("variableOutput").innerHTML = `

        <h4>1. var</h4>

        <pre>
var canteenName="Campus Canteen";

console.log(canteenName);

        </pre>

        <p><b>Description:</b>
        var is used to declare variables.
        It can be redeclared and updated.
        It has function scope.</p>

        <hr>

        <h4>2. let</h4>

        <pre>
let cartItems = 5;

console.log(cartItems);
        </pre>

        <p><b>Description:</b>
        let is used to declare variables.
        It can be updated but cannot be redeclared
        in the same scope. It has block scope.</p>

        <hr>

        <h4>3. const</h4>

        <pre>
const gstRate = 5;

console.log(gstRate);
        </pre>

        <p><b>Description:</b>
        const is used to declare variables.
        Its value cannot be reassigned.
        It has block scope.</p>
    `;
}


// SCOPE FUNCTION

function showScope() {

    document.getElementById("scopeOutput").innerHTML = `

        <h4>1. Global Scope</h4>

        <pre>
const canteenName = "RGUKT Canteen";

function displayCanteen() {
    console.log(canteenName);
}

displayCanteen();
        </pre>

        <p><b>Description:</b>
        A global variable is declared outside
        a function. It can be accessed from
        different parts of its accessible scope.</p>

        <hr>

        <h4>2. Local Scope</h4>

        <pre>
function calculateBill() {
    let total = 500;

    console.log(total);
}

calculateBill();
        </pre>

        <p><b>Description:</b>
        A local variable is declared inside
        a function. It can be accessed only
        within that function.</p>

        <hr>

        <h4>3. Block Scope</h4>

        <pre>
if (true) {
    let discount = 50;
    const gst = 5;
    console.log(discount);
    console.log(gst);
}
        </pre>

        <p><b>Description:</b>
        A block-scoped variable is declared
        inside a block using let or const.
        It can be accessed only within that block.</p>
    `;
}

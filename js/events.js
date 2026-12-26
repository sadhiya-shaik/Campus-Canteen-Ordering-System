
function showEvent(type) {

    let content = document.getElementById("event-content");

    if (type === "mouse") {

        content.innerHTML = `
            <h2>Mouse Events</h2>
            <p>Mouse events occur when a user interacts using a mouse.</p>

            <h3>1. Click</h3>
            <p>Occurs when an element is clicked.</p>
            <button onclick="showMessage('Button is clicked!')">Click Me</button>

            <h3>2. Double Click</h3>
            <p>Occurs when an element is double-clicked.</p>
            <button ondblclick="showMessage('Button is double-clicked!')">Double Click Me</button>

            <h3>3. Mouse Over</h3>
            <p>Occurs when the pointer enters an element.</p>
            <button onmouseover="showMessage('Mouse is over the button!')">Move Mouse Here</button>

            <h3>4. Mouse Out</h3>
            <p>Occurs when the pointer leaves an element.</p>
            <button onmouseout="showMessage('Mouse left the button!')">Move Mouse Away</button>

            <h3>5. Mouse Down</h3>
            <p>Occurs when a mouse button is pressed.</p>
            <button onmousedown="showMessage('Mouse button is pressed!')">Press Me</button>

            <h3>6. Mouse Up</h3>
            <p>Occurs when a mouse button is released.</p>
            <button onmouseup="showMessage('Mouse button is released!')">Release Me</button>

            <h3>7. Mouse Move</h3>
            <p>Occurs when the pointer moves over an element.</p>
            <div onmousemove="showMessage('Mouse is moving!')"
            style="background:lightblue;padding:25px;cursor:pointer;">
                Move your mouse inside this box
            </div>

            <p id="result"></p>
        `;
    }

    else if (type === "keyboard") {

        content.innerHTML = `
            <h2>Keyboard Events</h2>

            <h3>1. Key Down</h3>
            <p>Occurs when a keyboard key is pressed.</p>
            <input type="text" onkeydown="showMessage('Key pressed: ' + event.key)"
            placeholder="Press any key">

            <h3>2. Key Up</h3>
            <p>Occurs when a keyboard key is released.</p>
            <input type="text" onkeyup="showMessage('Key released: ' + event.key)"
            placeholder="Type something">

            <p id="result"></p>
        `;
    }

    else if (type === "form") {

        content.innerHTML = `
            <h2>Form Events</h2>

            <h3>1. Submit</h3>
            <p>Occurs when a form is submitted.</p>
            <form onsubmit="showMessage('Form submitted!'); return false;">
                <input type="text" placeholder="Enter your name" required>
                <button type="submit">Submit</button>
            </form>

            <h3>2. Input</h3>
            <p>Occurs whenever the input value changes.</p>
            <input type="text" oninput="showMessage('You typed: ' + this.value)"
            placeholder="Type something">

            <h3>3. Change</h3>
            <p>Occurs when a value is changed and committed.</p>
            <select onchange="showMessage('Selected: ' + this.value)">
                <option value="">Select Food</option>
                <option value="Pizza">Pizza</option>
                <option value="Burger">Burger</option>
                <option value="Sandwich">Sandwich</option>
            </select>

            <h3>4. Focus</h3>
            <p>Occurs when an element receives focus.</p>
            <input type="text" onfocus="showMessage('Input field focused!')"
            placeholder="Click inside">

            <h3>5. Blur</h3>
            <p>Occurs when an element loses focus.</p>
            <input type="text" onblur="showMessage('Input field lost focus!')"
            placeholder="Click here, then outside">

            <p id="result"></p>
        `;
    }

    else if (type === "window") {

        content.innerHTML = `
            <h2>Window and Document Events</h2>

            <h3>1. Load</h3>
            <p>Occurs when the page and its dependent resources finish loading.</p>
            <button onclick="showMessage('Page loaded successfully!')">
                Check Load Message
            </button>

            <h3>2. DOMContentLoaded</h3>
            <p>Occurs when HTML parsing is complete.</p>
            <button onclick="showMessage('HTML document is ready!')">
                Check Document
            </button>

            <h3>3. Resize</h3>
            <p>Occurs when the browser window is resized.</p>
            <p>Resize your browser window to see the message.</p>

            <h3>4. Scroll</h3>
            <p>Occurs when the document is scrolled.</p>
            <div style="height:250px;background:lightblue;padding:15px;">
                Scroll inside the page to test the scroll event.
            </div>

            <p id="result"></p>
        `;

        window.onresize = function() {
            showMessage("Browser window resized!");
        };

        window.onscroll = function() {
            showMessage("Page is scrolling!");
        };

        return;
    }

    window.onresize = null;
    window.onscroll = null;
}

// Function to display messages
function showMessage(message) {

    let result = document.getElementById("result");

    if (result) {
        result.innerHTML = message;
    }
}
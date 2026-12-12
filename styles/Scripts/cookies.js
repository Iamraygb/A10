// Reference: https://www.w3schools.com/js/js_cookies.asp

// Function to create and save a cookie
function setCookie(color) {

    // Save the cookie for one day
    document.cookie = "favoriteColor=" +
        encodeURIComponent(color) + "; max-age=86400";
}

// Function to retrieve the saved cookie
function getCookie() {

    // Separate the cookies stored in the browser
    let cookies = document.cookie.split(";");

    // Check each cookie for the favorite color
    for (let i = 0; i < cookies.length; i++) {

        let cookie = cookies[i].trim();

        if (cookie.startsWith("favoriteColor=")) {

            let value = cookie.substring("favoriteColor=".length);

            return decodeURIComponent(value);
        }
    }

    // Return an empty string if no cookie is found
    return "";
}

// Check if the visitor already has a saved cookie
function checkCookie() {

    let color = getCookie();

    let result = document.getElementById("result");

    // Display the saved color if the cookie exists
    if (color != "") {

        result.textContent = "Your favorite color is " + color + ".";

    } else {

        // Ask the visitor to enter a favorite color
        color = prompt("What is your favorite color?");

        if (color != null && color.trim() != "") {

            setCookie(color.trim());

            result.textContent =
                "Your color has been saved. Refresh the page to see it.";

        } else {

            result.textContent =
                "No color was entered. Refresh the page to try again.";
        }
    }
}

// Run the function when the page loads
checkCookie();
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
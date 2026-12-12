// Reference: https://www.w3schools.com/js/js_cookies.asp

// Function to create and save a cookie
function setCookie(color) {

    // Save the cookie for one day
    document.cookie = "favoriteColor=" +
        encodeURIComponent(color) + "; max-age=86400";
}
function validateName() {

    const previousName = "admin";

    const userName = document.getElementById("username").value.trim();

    if (userName === previousName || userName === "faculty") {
        alert("Name is correct. Login successful");
    }
    else {
        alert("Incorrect name. Login unsuccessful");
    }
}
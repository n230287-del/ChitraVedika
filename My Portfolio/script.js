function darkMode() {
    document.body.classList.toggle("dark");

    let button = document.querySelector("header button");

    if (document.body.classList.contains("dark")) {
        button.innerText = "Light Mode";
    } else {
        button.innerText = "Dark Mode";
    }
}

console.log("Welcome to my portfolio website!");
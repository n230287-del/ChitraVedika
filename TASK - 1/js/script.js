
let movies = [
    ["Anaganaga Oka Raju", "AnaganagaOkaRaju.jfif"],
    ["Irumudi", "Irumudi_.jfif"],
    ["Lenin", "Lenin.jfif"],
    ["Mana Shankara Varaprasad", "ManaShankaraVaraprasad.jfif"]
];

let box = document.getElementById("movieContainer");

movies.forEach(function(movie) {
    box.innerHTML += `
        <div class="movie-card">
            <img src="images/${movie[1]}" alt="${movie[0]}">
            <h3>${movie[0]}</h3>
            <p>Telugu Movie | ₹150</p>
            <button onclick="addTicket()">Select Ticket</button>
        </div>`;
});

let count = 0;

function addTicket() {
    count++;
    document.getElementById("cartCount").innerHTML =
        "Tickets Selected: " + count;
}

let hour = new Date().getHours();

document.getElementById("greeting").innerHTML =
    hour < 12 ? "Good Morning!" :
    hour < 17 ? "Good Afternoon!" : "Good Evening!";

document.getElementById("year").innerHTML =
    new Date().getFullYear();

document.getElementById("theme").onclick = function() {
    document.body.classList.toggle("light");
};

document.getElementById("contactForm").onsubmit = function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name.length < 3 || !email.includes("@") || message.length < 10) {
        alert("Please enter valid details!");
    } else {
        document.getElementById("formMessage").innerHTML =
            "Thank you for contacting ChitraVedika!";
    }
};

document.getElementById("top").onclick = function() {
    window.scrollTo({top: 0, behavior: "smooth"});
};

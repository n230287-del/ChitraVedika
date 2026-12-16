
// Alert
document.getElementById("alertBtn").addEventListener("click", function() {
    alert("Welcome to Chitravedika!");
});

// Confirm
document.getElementById("confirmBtn").addEventListener("click", function() {

    let choice = confirm("Do you want to continue?");

    if (choice) {
        alert("Enjoy watching movies!");
    } else {
        alert("Thank you!");
    }
});

// Prompt
document.getElementById("promptBtn").addEventListener("click", function() {

    let name = prompt("Enter your name:");

    if (name != null && name.trim() != "") {
        document.getElementById("message").innerHTML =
        "Welcome to Chitravedika, " + name;
    } else {
        alert("Please enter your name.");
    }
});

// Individual movie music controls
let musicButtons = document.querySelectorAll(".musicBtn");

musicButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let audioId = button.getAttribute("data-audio");
        let music = document.getElementById(audioId);

        if (music.paused) {

            // Stop other movie music
            document.querySelectorAll("audio").forEach(function(a) {
                if (a !== music) {
                    a.pause();
                }
            });

            music.play().then(function() {
                button.textContent = "Music Off";
            }).catch(function() {
                alert("Unable to play music. Check the audio file.");
            });

        } else {
            music.pause();
            button.textContent = "Music On";
        }

    });

});
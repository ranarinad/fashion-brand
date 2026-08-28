let count = 0;

document.querySelectorAll(".add").forEach(button => {

    button.onclick = () => {

        count++;

        document.querySelectorAll("#cart")
            .forEach(cart => cart.textContent = count);

        button.textContent = "Added ✓";
    };

});


let form = document.getElementById("form");

if (form) {

    form.onsubmit = function (e) {

        e.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let message = document.getElementById("message").value;
        let result = document.getElementById("result");

        if (!name || !email || !message) {

            result.textContent = "Please fill all fields.";
            result.style.color = "red";

        } else {

            result.textContent = "Message sent successfully!";
            result.style.color = "green";

            form.reset();
        }
    };
}
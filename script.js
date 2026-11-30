const buttons = document.querySelectorAll(".toggle-btn");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const description =
            button.nextElementSibling;

        description.classList.toggle("open");

        if (description.classList.contains("open")) {
            button.textContent = "Show Less";
        } else {
            button.textContent = "Read More";
        }
    });
});

const navItem = document.querySelectorAll(".nav_bar li")

navItem.forEach(function(item) {
    item.addEventListener("click", function(event) {
        event.preventDefault()
        navItem.forEach(function(item) {

            item.classList.remove("active")
        })
        this.classList.add("active")
    })
})

function toggleNumber(id, number) {

    const element = document.getElementById(id);
    const button = element.nextElementSibling;
    const icon = button.querySelector("i");

    if (element.textContent.includes("•")) {

        element.textContent = number;

        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");

    } else {

        element.textContent = "•".repeat(number.length);

        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");

    }
}
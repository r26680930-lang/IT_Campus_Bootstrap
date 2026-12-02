
const buttons = document.querySelectorAll(".details-btn");

const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDate = document.getElementById("modalDate");
const modalDescription = document.getElementById("modalDescription");
const modalStatus = document.getElementById("modalStatus");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const title = button.dataset.title;
        const category = button.dataset.category;
        const date = button.dataset.date;
        const description = button.dataset.description;
        const status = button.dataset.status;

        modalTitle.textContent = title;
        modalCategory.textContent = category;
        modalDate.textContent = date;
        modalDescription.textContent = description;
        modalStatus.textContent = status;

        const modal = new bootstrap.Modal(
            document.getElementById("detailsModal")
        );

        modal.show();
    });
});
console.log("Сайт успешно загружен!");

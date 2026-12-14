const projects = [
    {
        category: "water",
        number: "01/водоснабжение",
        image: "img/inj.jpeg",
        title: "Инженерные сети жилого комплекса",
        description: "Комплекс работ по организации системы водоснабжения объекта."
    },
    {
        category: "water",
        number: "02/водоснабжение",
        image: "img/waterr.jpeg",
        title: "Водоснабжение производственного объекта",
        description: "Проектирование и монтаж системы водоснабжения."
    },
    {
        category: "sewerage",
        number: "01/водоотведение",
        image: "img/wat.jpeg",
        title: "Система водоотведения",
        description: "Организация инженерных сетей водоотведения."
    },
    {
        category: "gas",
        number: "01/газоснабжение",
        image: "img/gass.jpeg",
        title: "Система газоснабжения",
        description: "Монтаж инженерной системы газоснабжения объекта."
    }
];

let currentCategory = "water";
let currentIndex = 0;

const categoryButtons = document.querySelectorAll(".projects__category");

const projectNumber = document.querySelector("#project-number");
const projectImage = document.querySelector("#project-image");
const projectCounter = document.querySelector("#project-counter");
const projectTitle = document.querySelector("#project-title");
const projectDescription = document.querySelector("#project-description");

function getCategoryProjects() {
    return projects.filter(project =>
        project.category === currentCategory
    );
}

function showProject() {
    const categoryProjects = getCategoryProjects();

    const project = categoryProjects[currentIndex];

    projectNumber.textContent = project.number;
    projectImage.src = project.image;
    projectImage.alt = project.title;

    projectCounter.textContent =
        `Проект ${currentIndex + 1} из ${categoryProjects.length}`;

    projectTitle.textContent = project.title;
    projectDescription.textContent = project.description;
}
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentCategory = button.dataset.category;
        currentIndex = 0;
        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });
        button.classList.add("active");
        showProject();
    });
});
document.querySelector("#project-prev").addEventListener("click", () => {
    const categoryProjects = getCategoryProjects();
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = categoryProjects.length - 1;
    }
    showProject();
});
document.querySelector("#project-next").addEventListener("click", () => {
    const categoryProjects = getCategoryProjects();

    currentIndex++;

    if (currentIndex >= categoryProjects.length) {
        currentIndex = 0;
    }

    showProject();
});
showProject();

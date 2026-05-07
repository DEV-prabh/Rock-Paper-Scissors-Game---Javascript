const container = document.querySelector("#container");

function createGrid(size) {

    // clear old grid
    container.innerHTML = "";

    // calculate square size
    const squareSize = 960 / size;

    // create squares
    for (let i = 0; i < size * size; i++) {

        const square = document.createElement("div");

        square.classList.add("square");

        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        // hover effect
        square.addEventListener("mouseover", () => {
            square.style.backgroundColor = "black";
        });

        container.appendChild(square);
    }
}

// default 16x16 grid
createGrid(16);
const resizeBtn = document.querySelector("#resizeBtn");

resizeBtn.addEventListener("click", () => {

    let newSize = prompt("Enter grid size (max 100)");

    if (newSize > 100) {
        newSize = 100;
    }

    createGrid(newSize);
});
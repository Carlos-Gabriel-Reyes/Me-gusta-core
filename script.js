const likeButtons = document.querySelectorAll(".like");

likeButtons.forEach(button => {
    button.addEventListener("click", () => {
    const post = button.closest(".feed");
    const counter = post.querySelector(".contadordelikes");

    let likesactuales = parseInt(counter.textContent);
    likesactuales++;

    counter.textContent = `${likesactuales} likes`;
    });
});

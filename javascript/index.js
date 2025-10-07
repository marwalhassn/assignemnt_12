const btn_add = document.querySelector("#button_add");

btn_add.addEventListener("click", () => {
    const box = document.createElement("div");
    box.className = "box";
    box.textContent = "JS";

    const closeBtn = document.createElement("button");
    closeBtn.textContent = "X";
    closeBtn.className = "close-btn";

    
    closeBtn.addEventListener("click", () => {
        box.remove();
    });

    box.appendChild(closeBtn);
    document.body.appendChild(box);

    // Auto-remove after 10 seconds
    setTimeout(() => {
        if (document.body.contains(box)) {
            box.remove();
        }
    }, 10000);
});


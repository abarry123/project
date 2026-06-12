function addCard(){
    console.log("JS is connected");
    const form = document.getElementById("event-form");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const title = document.getElementById("ftitle").value;
        const description = document.getElementById("description").value;
        const image = document.getElementById("image").value;

        const container = document.getElementById("event-container");

        const card = document.createElement("div");
        card.classList.add("event-card");

        card.innerHTML = `
            <img src="${image}" alt="Event Image">
            <h2>${title}</h2>
            <p>${description}</p>
        `;

        container.appendChild(card);

        form.reset();

        
});
}
addCard();

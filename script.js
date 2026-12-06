
function button1() { 
    alert("you've been FISHED");
}

function button2() { 
    alert(`what time is it? it's fish time ${new Date()}`);
}

function button3() { 
    alert("you should go to your local aquarium and appreciate the fish")
}

const guestbookEntries = [];

function submitEntry() {
    const nameInput = document.getElementById("user");
    const messageInput = document.getElementById("msg");
    const name = nameInput.value.trim();
    const message = messageInput.value.trim();

    if (!name) return;

    guestbookEntries.push({ name, message });
    displayEntries();

    nameInput.value = "";
    messageInput.value = "";
}

function displayEntries() {
    const container = document.getElementById("guestbook-entries");
    container.replaceChildren();

    guestbookEntries.forEach(({ name, message }) => {
        const entry = document.createElement("p");
        entry.textContent = message ? `${name}: ${message}` : name;
        container.appendChild(entry);
    });
}
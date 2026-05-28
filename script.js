const myLibrary = [];

function Book(title, author, pages, read, readClass) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.readClass = readClass;
    this.id = crypto.randomUUID();
    this.status = "new";
}

function addBookToLibrary(title, author, pages, read, readClass) {
    const book = new Book(title, author, pages, read, readClass);
    myLibrary.push(book);
}

addBookToLibrary("A Game of Thrones", "George R. R. Martin", 694, "Not read yet");
addBookToLibrary("Thursday Murder Club", "Richard Osman", 384, "Read");
addBookToLibrary("Anxious People", "Frederik Backman", 352, "Not read yet");


function displayBooks(myLibrary) {
    const bookContainer = document.querySelector(".book-container");
    const fragment = document.createDocumentFragment();

    for (const item of myLibrary) {
        if (item.status === "new") {
            const card = document.createElement("div");
            card.classList.add("card");

            const cardTitle = document.createElement("h3");
            cardTitle.textContent = item.title;
            const cardAuthor = document.createElement("h4");
            cardAuthor.textContent = item.author;
            const cardPages = document.createElement("p");
            cardPages.classList.add("pages");
            cardPages.textContent = `${item.pages} pages`;
            const cardRead = document.createElement("p");
            cardRead.classList.add("read", item.readClass);
            cardRead.textContent = item.read;
            const readBubble = document.createElement("div");
            readBubble.classList.add("read-bubble");
            readBubble.append(cardRead);

            card.append(readBubble, cardTitle, cardAuthor, cardPages);
            fragment.append(card);

            item.status = "existing";
        }
    }
    bookContainer.prepend(fragment);
};

const sidebar = document.querySelector(".sidebar");
const container = document.querySelector(".container");

const closeBtn = document.querySelector(".close-btn");
closeBtn.addEventListener("click", function (event) {
    container.classList.remove("active");
    sidebar.classList.remove("active");
})

const newBookBtn = document.querySelector(".new-book-btn");
newBookBtn.addEventListener("click", function (event) {
    container.classList.add("active");
    sidebar.classList.add("active");
})

submitBtn = document.querySelector(".submit");
submitBtn.addEventListener("click", function (event) {
    event.preventDefault();
    title = document.getElementById("book-title").value;
    author = document.getElementById("book-author").value;
    pages = document.getElementById("book-pages").value;

    const radios = document.getElementsByName("book-read");

    for (const radio of radios) {
        if (radio.checked) {
            const selectedValue = radio.value;
            if (selectedValue === "book-is-read") {
                read = "read";
                readClass = "yes";
            } else if (selectedValue === "book-not-read") {
                read = "TBR";
                readClass = "no";
            }
        }
    }
    addBookToLibrary(title, author, pages, read, readClass);
    displayBooks(myLibrary);
    clearForm();
})

function clearForm() {
    const form = document.querySelector(".new-book-form");
    form.reset();
}
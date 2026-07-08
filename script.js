class Book {
    constructor(title, author, pages, read, readClass) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.read = read;
        this.readClass = readClass;
        this.id = crypto.randomUUID();
        this.status = "new";
    }

    createCard() {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.id = this.id;

        const cardTitle = document.createElement("h3");
        cardTitle.textContent = this.title;
        const cardAuthor = document.createElement("h4");
        cardAuthor.textContent = this.author;
        const cardPages = document.createElement("p");
        cardPages.classList.add("pages");
        cardPages.textContent = `${this.pages} pages`;
        const cardRead = document.createElement("p");
        cardRead.classList.add("read", this.readClass);
        cardRead.textContent = this.read;
        const readBubble = document.createElement("div");
        readBubble.classList.add("read-bubble");
        readBubble.append(cardRead);

        card.append(readBubble, cardTitle, cardAuthor, cardPages);
        return card;
    }
}

function Library() {
    const myLibrary = [];

    const addBookToLibrary = (book) => {
        myLibrary.push(book);
    }

    const displayBooks = () => {
        const bookContainer = document.querySelector(".book-container");
        const fragment = document.createDocumentFragment();

        for (const item of myLibrary) {
            if (item.status === "new") {
                fragment.append(item.createCard());
                item.status = "existing";
            }
        }
        bookContainer.prepend(fragment);
    }

    const clearForm = () => {
        document.querySelector(".new-book-form").reset();
    }

    const sidebar = document.querySelector(".sidebar");
    const container = document.querySelector(".container");

    document.querySelector(".close-btn").addEventListener("click", (event) => {
        container.classList.remove("active");
        sidebar.classList.remove("active");
    })

    document.querySelector(".new-book-btn").addEventListener("click", (event) => {
        container.classList.add("active");
        sidebar.classList.add("active");
    })

    const authorInput = document.getElementById("book-author");
    authorInput.addEventListener("invalid", (event) => {
        authorInput.setCustomValidity("");

        if (authorInput.validity.valueMissing) {
            authorInput.setCustomValidity("Please provide the author's name.")
        }
    })

    const form = document.querySelector(".new-book-form");

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const title = document.getElementById("book-title").value;
        const author = document.getElementById("book-author").value;
        const pages = document.getElementById("book-pages").value;
        const radios = document.getElementsByName("book-read");

        let read = "";
        let readClass = "";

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
        
        let book = new Book(title, author, pages, read, readClass);
        addBookToLibrary(book);
        displayBooks();
        clearForm();
    })
}

const library = Library();
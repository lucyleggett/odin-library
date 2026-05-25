const myLibrary = [];

function Book(title, author, pages, read) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

function addBookToLibrary(title, author, pages, read) {
    const book = {
        title: title,
        author: author,
        pages: pages,
        read: read,
        _id: crypto.randomUUID(),
    }
    myLibrary.push(book);
}

const book1 = new Book("A Game of Thrones", "George R. R. Martin", 694, "Not read yet");
const book2 = new Book("Thursday Murder Club", "Richard Osman", 384, "Read");
const book3 = new Book("Anxious People", "Frederik Backman", 352, "Not read yet");

addBookToLibrary(book1.title, book1.author, book1.pages, book1.read);
addBookToLibrary(book2.title, book2.author, book2.pages, book2.read);
addBookToLibrary(book3.title, book3.author, book3.pages, book3.read);

function displayBooks(myLibrary) {
    const bookContainer = document.querySelector(".book-container");
    const fragment = document.createDocumentFragment();

    for (const item of myLibrary) {
        const card = document.createElement("div");
        card.classList.add("card");

       const cardTitle = document.createElement("h3");
       cardTitle.textContent = item.title;
       const cardAuthor = document.createElement("h4");
       cardAuthor.textContent = item.author;
       const cardPages = document.createElement("p");
       cardPages.textContent = `${item.pages} pages`;
       const cardRead = document.createElement("p");
       cardRead.textContent = item.read;

       card.append(cardTitle, cardAuthor, cardPages, cardRead);
       fragment.append(card);
    }
    bookContainer.appendChild(fragment);
};
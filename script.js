const myLibrary = [];

function Book(title, author, pages, read) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
}

const book1 = new Book("A Game of Thrones", "George R. R. Martin", 694, "Not read yet");
const book2 = new Book("Thursday Murder Club", "Richard Osman", 384, "Read");
const book3 = new Book("Anxious People", "Frederik Backman", 352, "Not read yet");

function addBookToLibrary(title, author, pages, read) {
    const book = {
        title: title,
        author: author,
        pages: pages,
        read: read
    }
    myLibrary.push(book);
}

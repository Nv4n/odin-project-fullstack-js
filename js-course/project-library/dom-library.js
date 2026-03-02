import * as lib from "./library.js";

export function displayBooks(books) {
	const bookList = document.getElementById("book-list");
	clearBookList();
	books.forEach((book) => {
		const bookItem = createBookElement(book);
		bookList.appendChild(bookItem);
	});
}

export function addBookEl(book) {
	const bookList = document.getElementById("book-list");
	const bookItem = createBookElement(book);
	bookList.appendChild(bookItem);
	lib.addBookInLibrary(book);
}

function clearBookList() {
	const bookList = document.getElementById("book-list");
	bookList.replaceChildren();
}

function removeBookEl(id, bookEl) {
	const bookList = document.getElementById("book-list");
	bookList.removeChild(bookEl);
	lib.removeBookFromLibrary(id);
}

function toggleRead(id, isReadEl) {
	const book = lib.libraryStore.find((b) => b.id === id);
	book.toggleRead();
	isReadEl.textContent = book.isRead ? "has been read" : "to be read";
}
export function createBookElement(book) {
	const bookEl = document.createElement("li");
	bookEl.id = book.id;

	const titleEl = document.createElement("h2");
	const authorEl = document.createElement("span");
	const pagesEl = document.createElement("span");
	const isReadEl = document.createElement("span");
	const removeBookBtn = document.createElement("button");
	const toggleReadBtn = document.createElement("button");

	titleEl.textContent = book.title;
	authorEl.textContent = `By ${book.author}`;
	pagesEl.textContent = `Pages: ${book.pagesCount}`;
	isReadEl.textContent = book.isRead ? "has been read" : "to be read";
	removeBookBtn.textContent = "🗑️ Delete";
	toggleReadBtn.textContent = "Toggle read";
	removeBookBtn.addEventListener("click", () => {
		removeBookEl(book.id, bookEl);
	});

	toggleReadBtn.addEventListener("click", () => {
		toggleRead(book.id, isReadEl);
	});

	bookEl.classList.add("book-card");
	bookEl.appendChild(titleEl);
	bookEl.appendChild(authorEl);
	bookEl.appendChild(pagesEl);
	bookEl.appendChild(isReadEl);
	bookEl.appendChild(removeBookBtn);
	bookEl.appendChild(toggleReadBtn);

	return bookEl;
}

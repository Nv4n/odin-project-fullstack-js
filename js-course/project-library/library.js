export const libraryStore = [];

export function Book(author, title, pagesCount, isRead) {
	this.id = crypto.randomUUID();
	this.title = title;
	this.author = author;
	this.pagesCount = pagesCount;
	this.isRead = isRead;
	this.toggleRead = function () {
		this.isRead = !this.isRead;
	};
}

export function addBookInLibrary(book) {
	libraryStore.push(book);
}

export function createBookInLibrary(author, title, pagesCount, isRead) {
	const book = new Book(author, title, pagesCount, isRead);
	libraryStore.push(book);
}

export function removeBookFromLibrary(id) {
	libraryStore.splice(
		libraryStore.findIndex((b) => b.id === id),
		1,
	);
}

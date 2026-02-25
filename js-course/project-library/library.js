export const libraryStore = [];

function Book(author, title, pagesCount, isRead) {
	this.id = crypto.randomUUID();
	this.title = title;
	this.author = author;
	this.pagesCount = pagesCount;
	this.isRead = isRead;
	this.toggleRead = function () {
		this.isRead = !this.isRead;
	};
}

export function addBookToLibrary(author, title, pagesCount, isRead) {
	const book = new Book(author, title, pagesCount, isRead);
	libraryStore.push(book);
}

export function removeBookFromLibrary(id) {
	console.log(id);

	libraryStore.splice(
		libraryStore.findIndex((b) => b.id === id),
		1,
	);
	console.log(libraryStore);
}

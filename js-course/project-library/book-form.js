import { addBookEl } from "./dom-library.js";
import { Book } from "./library.js";

export function addBookForm() {
	const dialog = document.getElementById("add-book-dialog");
	/** @type {HTMLFormElement} */
	const form = document.getElementById("book-form");
	const cancelDialog = document.getElementById("cancel-dialog");

	dialog.addEventListener("close", (e) => {
		form.reset();
	});

	form.addEventListener("submit", (e) => {
		e.preventDefault();
		const formData = new FormData(form);

		console.log([...formData]);
		const book = new Book(
			formData.get("author"),
			formData.get("title"),
			formData.get("pagesCount"),
			formData.get("isRea"),
		);
		addBookEl(book);
		form.reset();
	});

	cancelDialog.addEventListener("click", (e) => {
		dialog.close();
	});
}

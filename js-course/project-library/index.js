import * as domLib from "./dom-library.js";
import * as lib from "./library.js";

(function () {
	for (let ind = 1; ind <= 10; ind++) {
		lib.addBookToLibrary(
			`Author ${ind}`,
			`Book ${ind}`,
			Math.round(Math.random() * 1000) % 500,
			!!(Math.round(Math.random() * 10) % 2),
		);
	}
	console.log(lib.libraryStore);
	domLib.displayBooks(lib.libraryStore);
})();

const initialItems = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const itemTemplate = document.getElementById("to-do__item-template");
const itemTemplateElement = itemTemplate.content.querySelector(".to-do__item");

function loadTasks() {
	const savedTasks = localStorage.getItem("tasks");

	if (savedTasks) {
		try {
			return JSON.parse(savedTasks);
		} catch (error) {
			return initialItems;
		}
	}

	return initialItems;
}

function createItem(item) {
	const clone = itemTemplateElement.cloneNode(true);
	const textElement = clone.querySelector(".to-do__item-text");
	const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
	const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
	const editButton = clone.querySelector(".to-do__item-button_type_edit");

	textElement.textContent = item;

	let previousText = item;

	deleteButton.addEventListener("click", () => {
		clone.remove();

		const currentTasks = getTasksFromDOM();
		saveTasks(currentTasks);
	});

	duplicateButton.addEventListener("click", () => {
		const itemName = textElement.textContent;
		const newItem = createItem(itemName);

		listElement.prepend(newItem);

		const currentTasks = getTasksFromDOM();
		saveTasks(currentTasks);
	});

	editButton.addEventListener("click", () => {
		previousText = textElement.textContent;
		textElement.setAttribute("contenteditable", "true");
		textElement.focus();
	});

	textElement.addEventListener("keydown", (event) => {
		if (event.key === "Enter") {
			event.preventDefault();
			textElement.blur();
		}
	});

	textElement.addEventListener("blur", () => {
		textElement.setAttribute("contenteditable", "false");

		const editedText = textElement.textContent.trim();

		if (!editedText) {
			textElement.textContent = previousText;
		} else {
			textElement.textContent = editedText;
		}

		const currentTasks = getTasksFromDOM();
		saveTasks(currentTasks);
	});

	return clone;
}

function getTasksFromDOM() {
	const itemsNamesElements = document.querySelectorAll(".to-do__item-text");
	const tasks = [];

	itemsNamesElements.forEach((itemNameElement) => {
		tasks.push(itemNameElement.textContent);
	});

	return tasks;
}

function saveTasks(tasks) {
	localStorage.setItem("tasks", JSON.stringify(tasks));
}

const loadedTasks = loadTasks();

loadedTasks.forEach((item) => {
	const newItem = createItem(item);
	listElement.append(newItem);
});

formElement.addEventListener("submit", (event) => {
	event.preventDefault();

	const taskText = inputElement.value.trim();

	if (!taskText) {
		return;
	}

	const newItem = createItem(taskText);
	listElement.prepend(newItem);

	const currentTasks = getTasksFromDOM();
	saveTasks(currentTasks);

	inputElement.value = "";
});
// Задача 6. Вивести скільки зараз годин у Лондоні, Парижі, Сіднеї.
// Задача 7. Дано список студентів (ім’я і дата народження: у формі тексту (день.місяць.рік). Знайти найстаршого студента
// Задача 8. Визначити скільки пройшло секунд після заходу на сайт перш ніж користувач зробив рух мишкою.
// Задача  9. Користувачка планувала оформила дектретну відпустку на 200 днів (дата початку відпустки вводиться). Визначити чи відпустка вже триває і чи не закінчилась.
// Задача 10 . Дано дата виробництва йогурта (вводимо рік, місяць, день) та кількість днів придатності. Визначити чи є він придатним на даний момент.
// Задача 12. Сформувати масив з 1000 елементів від 1 до 800. Порівняти час сортування бульбашкою і  вставкою.

//========================================================================================================================================================

// Задача 1. Виводити на екран скільки хвилин користувач вже на сайті
// const startData = new Date();
// let text = prompt("щось тут напиши");
// const endData = new Date();
// const timeVisitingUsers = endData - startData;
// console.log(timeVisitingUsers);

//========================================================================================================================================================

// Задача 2. Вводимо час початку процедури (процедура триває 30хв). Визначити, чи процедура ще триває.

// const startProcedureMinutes = 1;
// const startTimeMinutes = new Date().getMinutes();

// const endTime = startTimeMinutes + startProcedureMinutes;
// setInterval(() => {
// 	const now = new Date().getMinutes();
// 	now < endTime
// 		? console.log("процедура ще триває")
// 		: console.log("процедура закінчилась");
// }, 10000);
//========================================================================================================================================================

// Задача 3. Визначити скільки залишилось до кінця робочого дня (до 17.00)

// const timeLeftToEndOfWorkday = 19;
// const currentHours = new Date().getHours();
// timeLeftToEndOfWorkday - currentHours <= 0
// 	? console.log("вітаю зміна закінчена")
// 	: console.log(
// 			`до кінця робочого дня: ${
// 				timeLeftToEndOfWorkday - currentHours
// 			} години`,
// 	  );
//========================================================================================================================================================

// Задача 4. Створити функцію, яка дозволяє визначити, чи знаходиться вказана дата і час у межах поточного тижня (від понеділка 0 год, 0хв, до неділі 23год.59хв)

// function isInCurrentWeek(dateToCheck) {
// 	const now = new Date();

// 	const dayOfWeek = now.getDay();

// 	const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;

// 	const startOfWeek = new Date(now);
// 	startOfWeek.setHours(0, 0, 0, 0);
// 	startOfWeek.setDate(now.getDate() + diffToMonday);

// 	const endOfWeek = new Date(startOfWeek);
// 	endOfWeek.setDate(startOfWeek.getDate() + 6);
// 	endOfWeek.setHours(23, 59, 59, 999);

// 	return dateToCheck >= startOfWeek && dateToCheck <= endOfWeek;
// }

// console.log(isInCurrentWeek(new Date()));
// console.log(isInCurrentWeek(new Date("2025-10-18")));
// console.log(isInCurrentWeek(new Date("2025-10-27")));

//========================================================================================================================================================

// Задача 5. При заході на сайт вітати користувача або відображати повідомлення про те,  скільки хвилин залишилось до початку робочого дня (початок о 8.00).
// function greetUserOrShowTime() {
// 	const now = new Date();

// 	const workStart = new Date();
// 	workStart.setHours(8, 0, 0, 0);
// 	const workEnd = new Date();
// 	workEnd.setHours(17, 0, 0, 0);

// 	if (now < workStart) {
// 		const diffMs = workStart - now;
// 		const diffMinutes = Math.floor(diffMs / 1000 / 60);

// 		alert(`До початку робочого дня залишилось ${diffMinutes} хвилин`);
// 	} else if (now <= workEnd) {
// 		alert("Доброго дня! Робочий день триває");
// 	} else {
// 		alert("Робочий день завершено");
// 	}
// }
// greetUserOrShowTime();

// Задача 6. Вивести скільки зараз годин у Лондоні, Парижі, Сіднеї.
// function showTimeInCities() {
// 	const now = new Date();

// 	// Отримуємо час у форматі з часовим поясом через toLocaleTimeString
// 	const londonTime = now.toLocaleTimeString("uk-UA", {
// 		timeZone: "Europe/London",
// 	});
// 	const parisTime = now.toLocaleTimeString("uk-UA", {
// 		timeZone: "Europe/Paris",
// 	});
// 	const sydneyTime = now.toLocaleTimeString("uk-UA", {
// 		timeZone: "Australia/Sydney",
// 	});

// 	console.log(`Лондон: ${londonTime}`);
// 	console.log(`Париж: ${parisTime}`);
// 	console.log(`Сідней: ${sydneyTime}`);
// }

// Задача 7. Дано список студентів (ім’я і дата народження: у формі тексту (день.місяць.рік). Знайти найстаршого студента
// const students = [
// 	{ name: "Іван", birthDate: "2000, 3, 15 " }, // 15.04.2000
// 	{ name: "Марія", birthDate: "1999, 7, 23" }, // 23.08.1999
// 	{ name: "Олександр", birthDate: "2001, 0, 1" }, // 01.01.2001
// 	{ name: "Катерина", birthDate: "2000, 11, 30" }, // 30.12.2000
// ];
// function findOldestStudent(students) {
// 	const sorted = [...students].sort((a, b) => {
// 		const [ay, am, ad] = a.birthDate
// 			.split(",")
// 			.map((x) => Number(x.trim()));
// 		const [by, bm, bd] = b.birthDate
// 			.split(",")
// 			.map((x) => Number(x.trim()));
// 		return new Date(ay, am, ad) - new Date(by, bm, bd);
// 	});

// 	const oldest = sorted[0];
// 	console.log(`Найстарший учень: ${oldest.name}`);
// 	return oldest;
// }
// findOldestStudent(students);

// Задача 8. Визначити скільки пройшло секунд після заходу на сайт перш ніж користувач зробив рух мишкою.
// function timeUntilMouseMove(callback) {
// 	let time;
// 	const startDate = new Date();
// 	document.addEventListener("mousemove", function onMove(event) {
// 		const touchDate = new Date();
// 		time = (touchDate - startDate)/1000;
// 		document.removeEventListener("mousemove", onMove);
// 		callback(time)
// 	});
// }

// timeUntilMouseMove(time => {
// 	console.log(`Мишку рухнули через ${time} секунд`);
// });

// Задача 9. Користувачка планувала оформити декретну відпустку на 200 днів (дата початку вводиться).
// Визначити чи відпустка вже триває і чи не закінчилась.
// function checkMaternityLeave(dataStartLeave, countDayLeave) {
// 	const parts = dataStartLeave.split(",").map((num) => Number(num.trim()));
// 	const [y, m, d] = parts;

// 	const startDateLeave = new Date(y, m - 1, d);

// 	const lastDateLeave = new Date(startDateLeave);
// 	lastDateLeave.setDate(startDateLeave.getDate() + countDayLeave);

// 	const currentDate = new Date();

// 	const diffDays = Math.floor(
// 		(lastDateLeave - currentDate) / 1000 / 60 / 60 / 24,
// 	);

// 	console.log("Дата початку:", startDateLeave.toDateString());
// 	console.log("Дата закінчення:", lastDateLeave.toDateString());

// 	if (diffDays < 0) {
// 		console.log(" Відпустка закінчилась");
// 	} else {
// 		console.log("Залишилось днів:", diffDays);
// 		console.log("Відпустка ще триває");
// 	}
// }
// checkMaternityLeave("2025,10,24", 251);
// Задача 10. Дано дата виробництва йогурта (вводимо рік, місяць, день) та кількість днів придатності.
// Визначити чи є він придатним на даний момент.
// function checkYogurtExpiration(manufactureDate, shelfLifeDays) {
// 	const manufacture = new Date(manufactureDate);
// 	const expirationDate = new Date(
// 		manufacture.setDate(manufacture.getDate() + shelfLifeDays),
// 	);
// 	const currentDate = new Date();
// 	currentDate > expirationDate
// 		? console.log("Йогурт прострочений")
// 		: console.log("Йогурт ще придатний");
// }
// checkYogurtExpiration("2025,10,20", 7);
// Задача 12. Сформувати масив з 1000 елементів від 1 до 800.
// Порівняти час сортування бульбашкою і вставкою.
// function createArr() {
// 	const arr = [];
// 	for (let index = 0; index < 1000; index++) {
// 		const randomNamber = Math.floor(Math.random() * 800) + 1;
// 		arr.push(randomNamber);
// 	}
// 	return arr;
// }
// const randomNamberArray = createArr();

// function insertionSort(arr) {
// 	for (let i = 1; i < arr.length; i++) {
// 		let current = arr[i];
// 		let j = i - 1;

// 		while (j >= 0 && arr[j] > current) {
// 			arr[j + 1] = arr[j];
// 			j--;
// 		}

// 		arr[j + 1] = current;
// 	}
// 	return arr;
// }

// function bubbleSort(arr) {
// 	for (let i = 0; i < arr.length - 1; i++) {
// 		for (let j = 0; j < arr.length - 1 - i; j++) {
// 			if (arr[j] > arr[j + 1]) {
// 				// обмін елементів місцями
// 				const temp = arr[j];
// 				arr[j] = arr[j + 1];
// 				arr[j + 1] = temp;
// 			}
// 		}
// 	}
// 	return arr;
// }

// function compareSortingTimes(arr) {
// 	const startDateBubbleSort = new Date();
// 	const arrayForBubble = [...arr];
// 	bubbleSort(arrayForBubble);
// 	const endDateBubbleSort = new Date();
// 	const resultTimeBubbleSort = endDateBubbleSort - startDateBubbleSort;
// 	console.log(`Час сортування бульбашкою: ${resultTimeBubbleSort} мс`);

// 	const startDateInsertionSort = new Date();
// 	const arrayForInsertion = [...arr];
// 	insertionSort(arrayForInsertion);
// 	const endDateInsertionSort = new Date();
// 	const resultTimeInsertionSort = endDateInsertionSort - startDateInsertionSort;
// 	console.log(`Час сортування вставкою: ${resultTimeInsertionSort} мс`);
// }
// compareSortingTimes(randomNamberArray);

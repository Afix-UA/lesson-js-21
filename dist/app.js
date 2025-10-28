//---- Задача 4.
//  Користувач задає місяць навчання учня (перевіряти чи є числом, чи від 1 до 12, чи не канікули) та оцінку (перевіряти чи є числом, чи від 1 до 100).
//  Вивести чи зможе він виправити оцінку (якщо оцінка погана і це не останній місяць у семестрі) .
//  Обробку усіх помилок зробити з використанням відповідних класів.
class ValidateMonth extends Error {
	constructor(message) {
		super(message);
		this.message = "Місяць має бути числом.";
		this.name = "ValidateMonth";
	}
}
class MonthRangeError extends Error {
	constructor(message) {
		super(message);
		this.message ="Місяць має бути від 1 до 12."
		this.name = "MonthRangeError";
	}
}
class GradeTypeError extends Error {
	constructor(message) {
		super(message);
		this.message = "Оцінка має бути числом.";
		this.name = "GradeTypeError";
	}
}
class GradeRangeError extends Error {
	constructor(message) {
		super(message);
		this.message = "Оцінка має бути від 1 до 100.";
		this.name = "GradeRangeError";
	}
}
class StudentGradeChecker {
	constructor(month, grade) {
		this.month = month;
		this.grade = grade;
	}

	validateMonth() {
		if (isNaN(this.month)) throw new ValidateMonth();
		if (typeof this.month !== "number") throw new ValidateMonth();
		if (this.month < 1 || this.month > 12)
			throw new RangeError();
		if ([6, 7, 8].includes(this.month))
			throw new MonthRangeError();
	}

	validateGrade() {
		if (isNaN(this.grade)) throw new GradeTypeError();
		if (this.grade < 1 || this.grade > 100)
			throw new GradeRangeError();
	}

	canImprove() {
		this.validateMonth();
		this.validateGrade();
		const isBad = this.grade < 60;
		const isLastMonth = [5, 12].includes(this.month);
		if (isBad && !isLastMonth) {
			return "Учень може виправити оцінку.";
		} else if (isBad && isLastMonth) {
			return "Пізно виправляти оцінку, семестр закінчився.";
		} else {
			return "Оцінка добра, виправляти не потрібно.";
		}
	}
}

// приклад використання:
try {
	const student = new StudentGradeChecker("8", 45);
	console.log(student.canImprove());
} catch (error) {
	console.error("Помилка:", error.message);
	console.error("Помилка:", error.name);
}


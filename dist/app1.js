// Задача 2. Створити клас Bank, у якому зберігається масив клієнтів. Виконати такі операції
// Вивести всіх простих клієнтів;
// Вивести всіх клієнтів GoldenClient;
// Знайти сумарну кількість грошей на рахунку;

const bankClients = [
	{
		firstName: "Олег",
		lastName: "Шевченко",
		status: "звичайний",
		balance: 8500,
	},
	{
		firstName: "Марія",
		lastName: "Коваленко",
		status: "голд",
		balance: 32000,
	},
	{
		firstName: "Іван",
		lastName: "Гнатюк",
		status: "звичайний",
		balance: 4100,
	},
	{
		firstName: "Наталія",
		lastName: "Мельник",
		status: "голд",
		balance: 27800,
	},
	{
		firstName: "Андрій",
		lastName: "Бондар",
		status: "звичайний",
		balance: 9500,
	},
	{
		firstName: "Світлана",
		lastName: "Романюк",
		status: "голд",
		balance: 36000,
	},
	{
		firstName: "Юрій",
		lastName: "Кравчук",
		status: "звичайний",
		balance: 7200,
	},
	{
		firstName: "Катерина",
		lastName: "Лисенко",
		status: "звичайний",
		balance: 5300,
	},
	{
		firstName: "Дмитро",
		lastName: "Онищенко",
		status: "голд",
		balance: 41500,
	},
	{
		firstName: "Вікторія",
		lastName: "Петренко",
		status: "звичайний",
		balance: 6800,
	},
];
// { firstName: "Олег", lastName: "Шевченко", status: "звичайний", balance: 8500 },
class Bank {
	constructor(bankClients) {
		this.bankClients = [...bankClients];
	}
	getRegularClients() {
		return this.bankClients.filter(
			(client) => client.status === "звичайний",
		);
	}
	getGoldenClients() {
		return this.bankClients.filter((client) => client.status === "голд");
	}
	getTotalBalance() {
		return this.bankClients.reduce(
			(acc, client) => (acc += client.balance),
			0,
		);
	}
}

const bank = new Bank(bankClients);
console.log("Загальна сума на рахунках:", bank.getTotalBalance());
console.log("звичайний:", bank.getRegularClients());
console.log("голд:", bank.getGoldenClients());

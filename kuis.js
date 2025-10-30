class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }

    calculateBonus() {
        return 0;
    }
}

class FullTimeEmployee extends Employee {
    calculateBonus() {
        return this.salary * 0.10; 
    }
}

class ContractEmployee extends Employee {
    calculateBonus() {
        return this.salary * 0.05;
    }
}

const Budi = new FullTimeEmployee("Budi", 8000000);
const Sita = new ContractEmployee("Sita", 6000000);

console.log("Bonus Budi:", Budi.calculateBonus());
console.log("Bonus Sita:", Sita.calculateBonus());

const total = Budi.calculateBonus() + Sita.calculateBonus();
console.log("Total Bonus:", total);
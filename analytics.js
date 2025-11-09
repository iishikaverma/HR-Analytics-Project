const fs = require("fs");
const rawData = fs.readFileSync('./employees.json' , "utf-8");
const employeeData = JSON.parse(rawData);

//Sort all employees based on their salary, from highest to lowest.
const salarySorted = employeeData.sort((x, y) => y.salary - x.salary);

//Ignore employees who have fewer than 3 years of experience, as they are still in training.
const eligibleEmployees = employeeData.filter(emp => emp.experience >= 3);

/*For the remaining employees, create a summary list containing:
    -name
    -department
    -annual performance bonus*/
const bonusSummary = eligibleEmployees.map(emp => {
    return {
        name: emp.name,
        department: emp.department,
        bonus: Math.round(emp.salary * 0.10 * emp.experience)
    };
});

//Compute the total salary expenditure for all experienced employees combined.
const totalExpSalary = eligibleEmployees.reduce((sum, emp) => sum + emp.salary, 0);

//Display
console.log(" Employees Sorted by Salary:");
console.table(salarySorted);

console.log("\n Summary for Experienced Employees (with Bonus):");
console.table(bonusSummary);

console.log(`\n Total Salary Spent on Experienced Staff: ₹${totalExpSalary}`);

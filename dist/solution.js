const multiplyValue = (number, multiplier) => {
    if (multiplier !== undefined) {
        return number * multiplier;
    }
    return number * 2;
};
const processInput = (value) => {
    if (typeof value === "string") {
        value = value.trimStart();
        value = value.trimEnd();
        return (value.toLowerCase());
    }
    else if (typeof value === "number") {
        return (value * 10);
    }
    else if (value == true) {
        return ("Active");
    }
    else {
        return ("Inactive");
    }
};
const formatCoordinate = (args) => {
    const [latitude, longitude, locationName] = args;
    return ("Location: " + locationName + "(" + latitude + ", " + longitude + ")");
};
const concatenateArrays = (...arr) => {
    const result = [];
    for (const v of arr) {
        for (const r of v) {
            result.push(r);
        }
    }
    return result;
};
const getPopularCourses = (courses, minStudents) => {
    const newCourses = [];
    for (let course of courses) {
        if (course.isPublished == true) {
            if (course.students >= minStudents) {
                newCourses.push(course);
            }
        }
    }
    return newCourses;
};
class Employee {
    name;
    _baseSalary;
    constructor(name, _baseSalary) {
        this.name = name;
        this._baseSalary = _baseSalary;
    }
    get baseSalary() {
        return this._baseSalary;
    }
    getDetails() {
        return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`;
    }
}
class Manager extends Employee {
    department;
    constructor(name, baseSalary, department) {
        super(name, baseSalary);
        this.department = department;
    }
    getRoleInfo() {
        return `Manager of ${this.department}: ${this.name}`;
    }
}
const validateAgeAsync = (age) => {
    return new Promise((resolve, reject) => {
        if (age >= 18) {
            setTimeout(() => {
                resolve("Access Granted");
            }, 1000);
        }
        else {
            reject(new Error("Access Denied: Must be 18 or older"));
        }
    });
};
const pluckValues = (items, key) => {
    return items.map((item) => item[key]);
};
export {};

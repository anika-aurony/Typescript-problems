const multiplyValue = (number: number, multiplier?: number) => {
    if (multiplier !== undefined) {
        return number * multiplier;
    }
    return number * 2;
}


const processInput = (value: string | number | boolean) => {
    if (typeof value === "string") {
        value = value.trimStart();
        value = value.trimEnd();
        return (value.toLowerCase());
    } else if (typeof value === "number") {
        return (value * 10);
    } else
        if (value == true) {
            return ("Active")
        } else {
            return ("Inactive")
        }
}


const formatCoordinate = (args: readonly [latitude: number, longitude: number, locationName: string]): string => {
    const [latitude, longitude, locationName] = args
    return ("Location: " + locationName + "(" + latitude + ", " + longitude + ")");
}


const concatenateArrays = <T>(...arr: T[][]): T[] => {
    const result: T[] = [];
    for (const v of arr) {
        for (const r of v) {
            result.push(r);
        }
    }

    return result;
}


interface Course {
    title: string;
    students: number;
    isPublished: boolean;
}

const getPopularCourses = (courses: Course[], minStudents: number) => {
    const newCourses: Course[] = []
    for (let course of courses) {
        if (course.isPublished == true) {
            if (course.students >= minStudents) {
                newCourses.push(course);
            }
        }
    }
    return newCourses;
}


class Employee{
    
    constructor(protected name : string,
    private _baseSalary: number){

    }

    get baseSalary():number{
        return this._baseSalary
    }

    getDetails(){
        return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`
    } 
}

class Manager extends Employee{
    constructor(name:string, baseSalary:number, private department: string ){
    super(name, baseSalary)
    }

    getRoleInfo(): string{
        return `Manager of ${this.department}: ${this.name}`
    }
}

const validateAgeAsync = (age: number): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (age >= 18) {
      setTimeout(() => {
        resolve("Access Granted");
      }, 1000);
    } else {
      reject(new Error("Access Denied: Must be 18 or older"));
    }
  });
};

const pluckValues =<T, K extends keyof T>(items: T[], key: K): T[K][] => {
    return items.map((item)=>item[key]);
}



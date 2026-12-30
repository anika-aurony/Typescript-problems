Practical example of combining Union (|) and Intersection (&) types in TypeScript.


In typescript union and intersection both are powerful features. It helps us to create custom reusable types.

A union type (|) allows a value one of a several types.

An intersection type (&) combine multiple type.

Practicle example of combining these two features:

Suppose, in a company employee can be either a developer or a designer but all employees have some common informations.

So, common information of an employee:

type Employee = {
    name: string;
    id: number;
}

Different role of employee"

type Developer = {
    skills: string[];
}

type Designer = {
    tools: string[];
}

Now we can combine these using union and intersections:

type Staff = Employee & (Developer | Designer)

const developer : Staff ={
    name: "Anika";
    id: 123;
    skills: [React]
} 
The core differences between type aliases and interface in typescript

In typescript, we have two ways to define custom type. Those are type alias and interface. Both are similar but not same.

A type alias allows us to create a custom name for types.
For example,
type Name = string;
type Address = { street: string; road: number}

An interface defines the structure of an object, including its properties and methods.
Fro example,
interface User {
    name: string;
    age: number;
    action: () => void;
}

Interface is generally connected to objects whereas type alias is more connected to literals, unions,tuples, primitives.

We cannot creates interface using primitives and unions. But type alias can be created using primitives and unions.
Examples:
type Id = number;
type Role = "admin" | "member";

Type alias can be use in interface.
Example:
interface User {
    id: Id; ---> type alias in interface
    name: string;
    role: "admin" | "member" ----> union in interface
}

Interfaces support inheritance using extends. We can do the same thing in type alias using intersection. Symbol of intersection is &.

Example of interface:
interface Animal{
    species: string;
}

interface Cat extends Animal{
    breed: string;
}

const cat: Cat ={
    species: "Felix";
    breed: "Persian";
}

Example for type alias:
type Vehicle ={
    brand: string;
}

type Car = Vehicle & {
    model: string;
}

const car: Car = {
    model: "Corolla";
    brand: "Toyota";
}

We cannot redeclare type alias but if we redeclare interface then it will merge.

We use interfaces when defining object structures.
We use type aliases when working with unions, tuples.
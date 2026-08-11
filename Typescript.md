    behind the scenes
    
    1. code
    2. lesser(scan the code and break in the chunks) these chunks are called tokens
    3.parser (AST) - converts the code into a help of AST (Abstract Syntax Tree)
    4.Binder - binds the AST to the symbol table
    5. Type Checker - checks the types of the code and ensures that they are correct
    6. transformer - transforms the code into a different format (e.g. JavaScript)

    npm i typescript  --save-dev
    npm i @types/node --save-dev
    npm i ts-node --save-dev
    creating tsconfig.json file : npx tsc --init
    for run use : npx nodemon


    type inference : i Will decide the type of the variable based on the value assigned to it
    type annotation : i will explicitly tell the type of the variable

    Primitives : number, string, boolean, null, undefined, symbol, bigint
    tuples : fixed length array with different types, example : let person: [string, number] = ['John', 30];
    enums : a way to define a set of named constants, example : enum Color { Red, Green, Blue };
    any : a type that can hold any value, example : let value: any = 5; value = 'Hello'; value = true;
    unknown : a type that can hold any value but requires type checking before using it, example : let value: unknown = 5; if (typeof value === 'string') { console.log(value.toUpperCase()); }
    union : a type that can hold multiple types, example : let value: string | number = 'Hello'; value = 5;
1. Encapsulation
  > Encapsulation is the process of wrapping data (variables) and methods (functions) into a single unit (class) and restricting direct access to the data by making it private. Access to the data is provided through public getter and setter methods.

  class BankAccount {
    private int balance;   // Hidden data

    public void deposit(int amount) {
        balance += amount;
    }

    public int getBalance() {
        return balance;
    }
} 

    public class Main {
    public static void main(String[] args) {

        BankAccount account = new BankAccount();

        account.deposit(5000);

        System.out.println(account.getBalance());
    }
}


2. Abstraction 
  > Abstraction is the process of hiding the implementation details and showing only the essential features or functionality to the user.

  abstract class Vehicle{
    abstract void start();
    
    void stop(){
        System.out.print("Vehicle Stopped");
    }
}

  class Car extends Vehicle{
  
    void start(){
        System.out.print("Vehicle Started");
    }
}
  class Main {
    public static void main(String[] args) {
        Car c1 = new Car();
        c1.start();
    }
}

3. Inheritance
  > Inheritance is the process by which one class acquires the properties (variables) and behaviors (methods) of another class.

  class Animal {
    void eat() {
        System.out.println("Animal is eating");
    }
}

  class Dog extends Animal {
    void bark() {
        System.out.println("Dog is barking");
    }
}

  public class Main {
    public static void main(String[] args) {
        Dog dog = new Dog();
        dog.eat(); // Inherited method
        dog.bark(); // Subclass method
    }
}

3. Polymorphism
  > Polymorphism is the ability of an object to take on many forms. It allows methods to do different things based on the object it is acting upon.

  class Animal {
    void sound() {
        System.out.println("Animal makes a sound");
    }
}

  class Dog extends Animal {
    void sound() {
        System.out.println("Dog barks");
    }
}

  class Cat extends Animal {
    void sound() {
        System.out.println("Cat meows");
    }
}

  public class Main {
    public static void main(String[] args) {
        Animal myDog = new Dog();
        Animal myCat = new Cat();

        myDog.sound(); // Dog barks
        myCat.sound(); // Cat meows
    }
}

4. compile time polymorphism (static polymorphism)
   > It is achieved using Method Overloading.The compiler decides which method to call before the program runs. So it is called Compile-Time Polymorphism.
    
    class Calculator {

    int add(int a, int b) {
        return a + b;
    }

    int add(int a, int b, int c) {
        return a + b + c;
    }
}

    public class Main {

    public static void main(String[] args) {

        Calculator c = new Calculator();

        System.out.println(c.add(10,20));
        System.out.println(c.add(10,20,30));
    }
}

4.  Run-Time Polymorphism(Dynamic Polymorphism)
    Method Overriding means , Child class provides its own implementation of the parent's method.

    class Animal {

    void sound(){
        System.out.println("Animal makes sound");
    }
}

    class Dog extends Animal {

    @Override
    void sound(){
        System.out.println("Dog barks");
    }
}

    class Cat extends Animal {

    @Override
    void sound(){
        System.out.println("Cat meows");
    }
}

   public class Main {

    public static void main(String[] args) {

        Animal a;

        a = new Dog();
        a.sound();

        a = new Cat();
        a.sound();
    }
}

# Design Patterns

1. module pattern(IIFE)

let BankAccount = (function() {
    let balance = 0; // private variable

    function deposit(amount) {
        balance += amount;
    }

    function getBalance() {
        return balance;
    }

    return {
        deposit: deposit,
        getBalance: getBalance
    };
})();

2. Factory function Pattern

function createProduct(name , price){
    let stock = 10;
    return {
        name , price, buy(qty){
            if(qty <= stock){
                stock -= qty;
                console.log(`Bought ${qty} ${name}(s)`);
            } else {
                console.log(`Not enough stock for ${name}`);
            }
        }
    }
}

const product1 = createProduct("Laptop", 1000);
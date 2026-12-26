import type {JavaFile} from './project';

export type ConceptExample = { files: JavaFile[]; expected: string; input?: string };

function program(code: string, expected: string, input?: string): ConceptExample {
    return {files:[{name:'Main.java',code:code.trim()+'\n'}],expected,input};
}
function main(body: string, expected: string, members='', imports='', input?: string) {
    return program(`${imports?imports+'\n\n':''}public class Main {
    public static void main(String[] args) {
${body.split('\n').map(line=>'        '+line).join('\n')}
    }${members?'\n\n'+members.split('\n').map(line=>'    '+line).join('\n'):''}
}`,expected,input);
}
const print=(expression:string,expected:string)=>main('System.out.println('+expression+');',expected);
const util='import java.util.*;';
const streams=util+'\nimport java.util.stream.Collectors;';
const exampleProjects: Record<string,ConceptExample[]> = {
    'hello-java': [
        main('greet();','Hello','public static void greet() {\n    System.out.println("Hello");\n}'),
        main('System.out.println("Inside Main");','Inside Main'),
        main('showMessage();','No object needed','static void showMessage() {\n    System.out.println("No object needed");\n}'),
        main('sayHello();','Hello','static void sayHello() {\n    System.out.println("Hello");\n}'),
        main('System.out.println("Java starts here.");','Java starts here.'),
        main('String name = "Charlie";\nSystem.out.println(name);','Charlie'),
        main('String[] names = {"Charlie", "Alex"};\nSystem.out.println(names[0]);\nSystem.out.println(names[1]);','Charlie\nAlex'),
        main('System.out.println(args.length);','0'),
        program('public class Main {\n    public static void main(String[] args) {\n        // Simulate the arguments of: java Main Charlie Canada\n        showArguments(new String[]{"Charlie", "Canada"});\n    }\n    static void showArguments(String[] args) {\n        System.out.println(args[0]);\n        System.out.println(args[1]);\n    }\n}','Charlie\nCanada'),
        main('System.out.println("Hello");\nSystem.out.println("Java");','Hello\nJava'),
    ],
    'jp-clean-code': [
        main('System.out.println("First");\nSystem.out.println("Second");','First\nSecond'),
        main('int stockQuantity = 10;\nSystem.out.println(stockQuantity);','10'),
        main('int addedQuantity = 20;\nSystem.out.println(addedQuantity);','20'),
        main('int stockQuantity = 10;\nint addedQuantity = 20;\nint totalStock = stockQuantity + addedQuantity;\nSystem.out.println(totalStock);','30'),
        main('int totalStock = 30;\nSystem.out.println("Stock: " + totalStock);','Stock: 30'),
        main('int totalStock = 30;\nSystem.out.println("Total stock: " + totalStock);','Total stock: 30'),
        main('int stockQuantity = 10;\nSystem.out.println(calculateStock(stockQuantity, 20));','30','static int calculateStock(int stock, int added) {\n    return stock + added;\n}'),
        main('System.out.println("Stock: " + (10 + 20));\nSystem.out.println("Stock: " + 10 + 20);','Stock: 30\nStock: 1020'),
        main('System.out.println(MAX_STOCK);','100','static final int MAX_STOCK = 100;'),
        main('int stockQuantity = 25;\nint addedQuantity = 15;\nint totalStock = stockQuantity + addedQuantity;\nSystem.out.println("Stock: " + totalStock);','Stock: 40'),
    ],
    'jp-arithmetic': [
        main('System.out.println(8 + 2);\nSystem.out.println(8 - 2);\nSystem.out.println(8 * 2);\nSystem.out.println(8 / 2);','10\n6\n16\n4'),
        main('double average = 5.0 / 2;\nSystem.out.println(average);','2.5'),
        print('"Total: " + (2 + 3)','Total: 5'),
    ],
    'jp-types': [
        main('int age = 38;\nSystem.out.println(age);','38'),
        main('byte small = 20;\nshort medium = 1000;\nint quantity = 50000;\nlong large = 3000000000L;\nSystem.out.println(large);','3000000000'),
        main('float weight = 75.5F;\ndouble height = 1.76;\nSystem.out.println(weight);\nSystem.out.println(height);','75.5\n1.76'),
        main("char grade = 'A';\nString name = \"Alex\";\nSystem.out.println(grade);\nSystem.out.println(name);",'A\nAlex'),
        main('boolean active = true;\nSystem.out.println(active);','true'),
        main('int age = 38;\nInteger boxed = age;\nSystem.out.println(boxed.getClass().getSimpleName());','Integer'),
        main('Integer boxed = 38;\nint unboxed = boxed;\nSystem.out.println(unboxed);','38'),
        main('List<Integer> ages = List.of(18, 38);\nInteger missing = null;\nSystem.out.println(ages.get(1));\nSystem.out.println(missing);','38\nnull','',util),
    ],
    'jp-var': [
        main('var inferredAge = 38;\nSystem.out.println(inferredAge + 2);','40'),
        main('Integer age = 38;\nvar inferredAge = 38;\nvar boxed = Integer.valueOf(38);\nSystem.out.println(boxed.getClass().getSimpleName());','Integer'),
        main('Float rate = 38F;\nvar inferredRate = 38F;\nSystem.out.println(inferredRate + 2F);','40.0'),
        main('var quantity = 38;\nvar rate = 38F;\nvar average = 38.0;\nvar large = 38L;\nSystem.out.println(quantity);\nSystem.out.println(rate);\nSystem.out.println(average);\nSystem.out.println(large);','38\n38.0\n38.0\n38'),
        main('var inferredAge = 38;\nvar inferredRate = 38F;\nvar average = 38.0;\nSystem.out.println(inferredAge + 2);\nSystem.out.println(inferredRate + 2F);\nSystem.out.println(average + 2);','40\n40.0\n40.0'),
        main('var quantity = 10;\nquantity = 20;\n// quantity = "twenty"; // compilation error\nSystem.out.println(quantity);','20'),
        main('// var number; // compilation error\n// var number = null; // compilation error\nInteger number = null;\nSystem.out.println(number);','null'),
        main('var name = "Alex";\nSystem.out.println(name);','Alex','// Fields need an explicit type.\nstatic String school = "Academy";'),
        main('var name = "Alex";\nlong studentId = 123456789L;\nSystem.out.println(name + ": " + studentId);','Alex: 123456789'),
    ],
    'jp-casting': [
        main('int count = 100;\nlong total = count;\nSystem.out.println(total);','100'),
        main('double total = 9.75;\nint whole = (int) total;\nSystem.out.println(whole);','9'),
        main('int stock = 10;\nstock += 5;\nSystem.out.println(stock);','15'),
    ],
    'jp-boolean': [
        main('boolean active = true;\nboolean paid = false;\nSystem.out.println(active && paid);\nSystem.out.println(active || paid);','false\ntrue'),
        main('boolean blocked = false;\nSystem.out.println(!blocked);','true'),
        main('System.out.println(18 >= 18);\nSystem.out.println(3 == 4);','true\nfalse'),
    ],
    'jp-string': [
        main('String text = String.valueOf(38);\nSystem.out.println(text + " years");','38 years'),
        main('int[] numbers = new int[2];\nSystem.out.println(numbers[0]);\nSystem.out.println(active);','0\nfalse','static boolean active;'),
        main('System.out.println(name == null);','true','static String name;'),
    ],
    'jp-scanner': [
        main('Scanner scanner = new Scanner(System.in);\nString name = scanner.nextLine();\nSystem.out.println("Hello " + name);','Hello Maya','','import java.util.Scanner;','Maya\n'),
        main('Scanner scanner = new Scanner(System.in);\nString city = scanner.nextLine();\nSystem.out.println(city);','Toronto','','import java.util.Scanner;','Toronto\n'),
        main('Scanner scanner = new Scanner(System.in);\nSystem.out.println("What is your name?");\nString name = scanner.nextLine();\nSystem.out.println("Welcome, " + name);','What is your name?\nWelcome, Alex','','import java.util.Scanner;','Alex\n'),
        main('Scanner scanner = new Scanner(System.in);\nString name = scanner.nextLine();\nSystem.out.println(name);','Alex Smith','','import java.util.Scanner;','Alex Smith\n'),
        main('Scanner scanner = new Scanner(System.in);\nString firstName = scanner.next();\nString lastName = scanner.next();\nSystem.out.println(firstName);\nSystem.out.println(lastName);','Alex\nSmith','','import java.util.Scanner;','Alex Smith\n'),
        main('Scanner scanner = new Scanner(System.in);\nint age = scanner.nextInt();\nSystem.out.println("Next year: " + (age + 1));','Next year: 26','','import java.util.Scanner;','25\n'),
        main('Scanner scanner = new Scanner(System.in).useLocale(Locale.US);\ndouble salary = scanner.nextDouble();\nSystem.out.println(salary);','1500.5','','import java.util.Locale;\nimport java.util.Scanner;','1500.50\n'),
        main('Scanner scanner = new Scanner(System.in);\nscanner.useLocale(Locale.US);\ndouble price = scanner.nextDouble();\nSystem.out.println(price);','12.5','','import java.util.Locale;\nimport java.util.Scanner;','12.50\n'),
        main('Scanner scanner = new Scanner(System.in);\nint age = scanner.nextInt();\nString remainder = scanner.nextLine();\nSystem.out.println("Remainder: [" + remainder + "]");\nString name = scanner.nextLine();\nSystem.out.println("Name: " + name);','Remainder: []\nName: Maya','','import java.util.Scanner;','25\nMaya\n'),
        main('Scanner scanner = new Scanner(System.in);\nif (scanner.hasNextInt()) {\n    int age = scanner.nextInt();\n    System.out.println("Age: " + age);\n} else {\n    System.out.println("Please enter a whole number.");\n}','Please enter a whole number.','','import java.util.Scanner;','abc\n'),
        main('Scanner scanner = new Scanner(System.in).useLocale(Locale.US);\nString name = scanner.nextLine();\nint age = scanner.nextInt();\ndouble salary = scanner.nextDouble();\nSystem.out.println(name + ", " + age + ", " + salary);','Maya, 25, 1500.0','','import java.util.Locale;\nimport java.util.Scanner;','Maya\n25\n1500\n'),
        main('Scanner scanner = new Scanner(System.in);\nString message = scanner.nextLine();\nSystem.out.println(message);\nscanner.close();','Thank you','','import java.util.Scanner;','Thank you\n'),
    ],
    'jp-reference': [
        main('int original = 10;\nint copy = original;\ncopy = 20;\nSystem.out.println(original);','10'),
        main('Box first = new Box();\nBox second = first;\nsecond.value = 20;\nSystem.out.println(first.value);','20','static class Box { int value = 10; }'),
        main('Box first = new Box();\nBox second = new Box();\nsecond.value = 20;\nSystem.out.println(first.value);','10','static class Box { int value = 10; }'),
    ],
    'jp-mutable': [
        main('String name = "alex";\nname.toUpperCase();\nSystem.out.println(name);\nname = name.toUpperCase();\nSystem.out.println(name);','alex\nALEX'),
        main('StringBuilder text = new StringBuilder("Java");\ntext.append(" developer");\nSystem.out.println(text);','Java developer'),
        main('StringBuilder builder = new StringBuilder("Hello");\nString message = builder.toString();\nSystem.out.println(message);','Hello'),
    ],
    'jp-debug': [
        main('// Put a breakpoint on the next line in Eclipse.\nint total = add(2, 3);\nSystem.out.println(total);','5','static int add(int a, int b) {\n    return a + b;\n}'),
        main('StringBuilder reference = new StringBuilder("Java");\nSystem.out.println(reference);','Java'),
        main('StringBuilder reference = new StringBuilder("Java");\nreference = null;\n// The object may now be eligible for GC.\nSystem.out.println(reference == null);','true'),
    ],
    'jp-conditions': [
        main('int age = 20;\nif (age >= 18) {\n    System.out.println("Adult");\n}','Adult'),
        main('int age = 15;\nif (age >= 18) {\n    System.out.println("Adult");\n} else {\n    System.out.println("Minor");\n}','Minor'),
        main('save(-5);','Invalid quantity','static void save(int quantity) {\n    if (quantity <= 0) {\n        System.out.println("Invalid quantity");\n        return;\n    }\n    System.out.println("Saved");\n}'),
    ],
    'jp-switch': [
        main('Status status = Status.ACTIVE;\nSystem.out.println(status);','ACTIVE','enum Status { ACTIVE, INACTIVE }'),
        main('int option = 1;\nString label = switch (option) {\n    case 1 -> "Start";\n    default -> "Exit";\n};\nSystem.out.println(label);','Start'),
        main('int option = 1;\nswitch (option) {\n    case 1 -> System.out.println("One");\n    case 2 -> System.out.println("Two");\n    default -> System.out.println("Other");\n}','One'),
    ],
    'jp-instanceof': [
        main('Object value = "Java";\nif (value instanceof String) {\n    String text = (String) value;\n    System.out.println(text.length());\n}','4'),
        main('Object value = "Java";\nif (value instanceof String text) {\n    System.out.println(text.length());\n}','4'),
        main('Object value = null;\nSystem.out.println(value instanceof String);','false'),
    ],
    'jp-for-loop': [
        main('int[] values = {10, 20, 30};\nfor (int i = 0; i < values.length; i++) {\n    System.out.println(i + ": " + values[i]);\n}','0: 10\n1: 20\n2: 30'),
        main('int[] values = {10, 20};\nfor (int i = 0; i < values.length; i++) {\n    System.out.println(values[i]);\n}','10\n20'),
        main('int[] values = {10, 20};\nfor (int value : values) {\n    System.out.println(value);\n}','10\n20'),
    ],
    'jp-while': [
        main('int count = 1;\nwhile (count <= 3) {\n    System.out.println(count);\n    count++;\n}','1\n2\n3'),
        main('Scanner input = new Scanner(System.in);\nwhile (input.hasNext() && !input.hasNextInt()) {\n    input.next();\n}\nif (input.hasNextInt()) System.out.println(input.nextInt());','7','',util,'oops 7\n'),
        main('Scanner input = new Scanner(System.in);\nwhile (input.hasNextInt()) {\n    System.out.println(input.nextInt());\n}','1\n2','',util,'1 2 stop\n'),
    ],
    'jp-do-while': [
        main('Scanner scanner = new Scanner(System.in);\nint option;\ndo {\n    if (!scanner.hasNextInt()) break;\n    option = scanner.nextInt();\n    System.out.println(option);\n} while (option != 0);','1\n0','',util,'1 0\n'),
        main('int option = 2;\nswitch (option) {\n    case 1 -> System.out.println("Add");\n    case 2 -> System.out.println("List");\n    default -> System.out.println("Exit");\n}','List'),
        main('Scanner scanner = new Scanner(System.in);\nint option;\ndo {\n    if (!scanner.hasNextInt()) break;\n    option = scanner.nextInt();\n} while (option != 0);\nSystem.out.println("Goodbye");','Goodbye','',util,'1 0\n'),
    ],
    'jp-array-basics': [
        main('int[] values = new int[5];\nSystem.out.println(values.length);\nSystem.out.println(values[0]);','5\n0'),
        main('String[] names = {"Alex", "Sam"};\nSystem.out.println(names[0]);','Alex'),
        main('int[] values = new int[5];\nvalues[0] = 10;\nint count = 1;\nSystem.out.println(values.length);\nSystem.out.println(count);','5\n1'),
    ],
    'jp-array-aggregate': [
        main('int[] values = {10, 20, 30};\nint sum = 0;\nfor (int value : values) sum += value;\nSystem.out.println(sum);','60'),
        main('int[] values = {-5, -2, -9};\nint maximum = values[0];\nfor (int value : values) maximum = Math.max(maximum, value);\nSystem.out.println(maximum);','-2'),
        main('int sum = 5;\nint count = 2;\nSystem.out.println((double) sum / count);','2.5'),
    ],
    'jp-matrix-basics': [
        main('int[][] matrix = {{1, 2}, {3, 4}, {5, 6}};\nSystem.out.println(matrix.length);','3'),
        main('int[][] matrix = {{1, 2}, {3, 4, 5}};\nSystem.out.println(matrix[0].length);\nSystem.out.println(matrix[1].length);','2\n3'),
        main('int[][] matrix = {{1, 2}, {3, 4}};\nint sum = 0;\nfor (int[] row : matrix) {\n    for (int value : row) sum += value;\n}\nSystem.out.println(sum);','10'),
    ],
    'jp-matrix-extrema': [
        main('int[][] matrix = {{-3, 5}, {1, 7}};\nint min = matrix[0][0];\nint max = matrix[0][0];\nSystem.out.println(min + ", " + max);','-3, -3'),
        main('int[][] matrix = {{1, 2}, {3, 4}};\nfor (int row = 0; row < matrix.length; row++) {\n    for (int col = 0; col < matrix[row].length; col++) {\n        System.out.println(matrix[row][col]);\n    }\n}','1\n2\n3\n4'),
        main('int[][] matrix = {{-7, -2}, {-8, -5}};\nint max = matrix[0][0];\nfor (int[] row : matrix) {\n    for (int n : row) max = Math.max(max, n);\n}\nSystem.out.println(max);','-2'),
    ],
    'jp-matrix-average': [
        main('int[][] matrix = {{-1, 4}, {0, 6}};\nfor (int[] row : matrix) {\n    for (int n : row) {\n        if (n > 0) System.out.println(n);\n    }\n}','4\n6'),
        main('int[][] matrix = {{-1, 4}, {0, 6}};\nint count = 0;\nfor (int[] row : matrix) {\n    for (int n : row) if (n > 0) count++;\n}\nSystem.out.println(count);','2'),
        main('int sum = 0;\nint count = 0;\nif (count > 0) System.out.println((double) sum / count);\nelse System.out.println("No positive values");','No positive values'),
    ],
    'jp-matrix-column': [
        main('int[][] matrix = {{10, 20, 30}};\nSystem.out.println(matrix[0][0]);','10'),
        main('int[][] matrix = {{10, 20, 30}, {40, 50, 60}};\nfor (int[] row : matrix) System.out.println(row[2]);','30\n60'),
        main('int[][] matrix = {{10, 20, 30}, {40}};\nint column = 2;\nfor (int[] row : matrix) {\n    if (column < row.length) System.out.println(row[column]);\n}','30'),
    ],
    'jp-objects': [
        {files:[
            {name:'Main.java',code:'public class Main {\n    public static void main(String[] args) {\n        PersonExample.run();\n    }\n}'},
            {name:'PersonExample.java',code:'public class PersonExample {\n    public static void run() {\n        System.out.println("Person example");\n    }\n}'},
        ],expected:'Person example'},
        {files:[
            {name:'Main.java',code:'public class Main {\n    public static void main(String[] args) {\n        Person person = new Person("Maya");\n        person.setName("Alex");\n        person.introduce();\n    }\n}'},
            {name:'Person.java',code:'public class Person {\n    private String name;\n    public Person(String name) { this.name = name; }\n    public String getName() { return name; }\n    public void setName(String name) { this.name = name; }\n    public void introduce() { System.out.println(name); }\n}'},
        ],expected:'Alex'},
        {files:[
            {name:'Main.java',code:'public class Main {\n    public static void main(String[] args) {\n        Person person = new Person();\n        person.introduce();\n    }\n}'},
            {name:'Person.java',code:'public class Person {\n    public void introduce() {\n        System.out.println("Hello");\n    }\n}'},
        ],expected:'Hello'},
    ],
    'jp-account': [
        main('BankAccount account = new BankAccount();\naccount.deposit(500);\nSystem.out.println(account.getBalance());','500','static class BankAccount {\n    private int balance;\n    void deposit(int cents) { if (cents > 0) balance += cents; }\n    int getBalance() { return balance; }\n}'),
        {files:[
            {name:'Main.java',code:'public class Main {\n    public static void main(String[] args) {\n        BankAccountExample.run();\n    }\n}'},
            {name:'BankAccountExample.java',code:'import java.time.LocalDate;\npublic class BankAccountExample {\n    static void run() {\n        System.out.println(DateUtil.formatDate(LocalDate.of(2026, 1, 15)));\n    }\n}'},
            {name:'DateUtil.java',code:'import java.time.LocalDate;\nimport java.time.format.DateTimeFormatter;\npublic class DateUtil {\n    static String formatDate(LocalDate date) {\n        return date.format(DateTimeFormatter.ofPattern("dd/MM/yyyy"));\n    }\n}'},
        ],expected:'15/01/2026'},
        main('int balanceInCents = 1000;\nbalanceInCents += 250;\nbalanceInCents -= 100;\nSystem.out.println(balanceInCents);','1150'),
    ],
    'jp-inheritance': [
        main('Dog dog = new Dog();\ndog.eat();','Eating','static class Animal { void eat() { System.out.println("Eating"); } }\nstatic class Dog extends Animal {}'),
        main('Student student = new Student("Maya");\nSystem.out.println(student.name);','Maya','static class Person {\n    String name;\n    Person(String name) { this.name = name; }\n}\nstatic class Student extends Person {\n    Student(String name) { super(name); }\n}'),
        main('Student student = new Student();\nSystem.out.println(student.getName());','Maya','static class Person {\n    private String name = "Maya";\n    String getName() { return name; }\n}\nstatic class Student extends Person {}'),
    ],
    'jp-override': [
        main('new Dog().eat();','Eating','static class Animal { void eat() { System.out.println("Eating"); } }\nstatic class Dog extends Animal {}'),
        main('new Dog().speak();','Woof','static class Animal { void speak() { System.out.println("Sound"); } }\nstatic class Dog extends Animal {\n    @Override void speak() { System.out.println("Woof"); }\n}'),
        main('Animal animal = new Dog();\nanimal.speak();','Woof','static class Animal { void speak() { System.out.println("Sound"); } }\nstatic class Dog extends Animal {\n    @Override void speak() { System.out.println("Woof"); }\n}'),
    ],
    'jp-abstract-payment': [
        main('// Payment payment = new Payment(); // invalid\nPayment payment = new Pix();\npayment.pay();','Pix','static abstract class Payment { abstract void pay(); }\nstatic class Pix extends Payment { void pay() { System.out.println("Pix"); } }'),
        main('Payment payment = new Pix();\npayment.pay();','Pix','static abstract class Payment {\n    abstract void pay(); // No method body.\n}\nstatic class Pix extends Payment {\n    void pay() { System.out.println("Pix"); }\n}'),
        main('new Card().pay();','Card','static abstract class Payment { abstract void pay(); }\nstatic class Card extends Payment {\n    @Override void pay() { System.out.println("Card"); }\n}'),
    ],
    'jp-payment-workflow': [
        main('execute(-100);','Invalid amount','static void execute(int cents) {\n    if (cents <= 0) {\n        System.out.println("Invalid amount");\n        return;\n    }\n    System.out.println("Paid");\n}'),
        main('new Pix().execute(100);','Pix\nReceipt','static abstract class Payment {\n    final void execute(int cents) {\n        if (cents <= 0) return;\n        pay(cents);\n        System.out.println("Receipt");\n    }\n    abstract void pay(int cents);\n}\nstatic class Pix extends Payment {\n    void pay(int cents) { System.out.println("Pix"); }\n}'),
        main('new Card().execute(100);','Card: 100','static abstract class Payment {\n    final void execute(int cents) { if (cents > 0) pay(cents); }\n    abstract void pay(int cents);\n}\nstatic class Card extends Payment {\n    @Override void pay(int cents) { System.out.println("Card: " + cents); }\n}'),
    ],
    'jp-interface': [
        main('Payment payment = new Pix();\npayment.pay();','Pix','interface Payment { void pay(); }\nstatic class Pix implements Payment {\n    public void pay() { System.out.println("Pix"); }\n}'),
        main('new Card().pay();','Card','interface Payment { void pay(); }\nstatic class Card implements Payment {\n    @Override public void pay() { System.out.println("Card"); }\n}'),
        main('checkout(new Card());','Card','interface Payment { void pay(); }\nstatic void checkout(Payment payment) { payment.pay(); }\nstatic class Card implements Payment {\n    public void pay() { System.out.println("Card"); }\n}'),
    ],
    'jp-interface-service': [
        main('execute(new Pix());','Pix','interface Payment { void pay(); }\nstatic void execute(Payment payment) { payment.pay(); }\nstatic class Pix implements Payment {\n    public void pay() { System.out.println("Pix"); }\n}'),
        main('execute(new Pix());\nexecute(new Card());','Pix\nCard','interface Payment { void pay(); }\nstatic void execute(Payment payment) { payment.pay(); }\nstatic class Pix implements Payment { public void pay() { System.out.println("Pix"); } }\nstatic class Card implements Payment { public void pay() { System.out.println("Card"); } }'),
        main('Payment fake = () -> System.out.println("Test payment");\nexecute(fake);','Test payment','interface Payment { void pay(); }\nstatic void execute(Payment payment) { payment.pay(); }'),
    ],
    'jp-polymorphism': [
        main('Payment payment = new Pix();\npayment.pay();\npayment = new Card();\npayment.pay();','Pix\nCard','interface Payment { void pay(); }\nstatic class Pix implements Payment { public void pay() { System.out.println("Pix"); } }\nstatic class Card implements Payment { public void pay() { System.out.println("Card"); } }'),
        main('List<Payment> payments = List.of(new Pix(), new Card());\nfor (Payment payment : payments) payment.pay();','Pix\nCard','interface Payment { void pay(); }\nstatic class Pix implements Payment { public void pay() { System.out.println("Pix"); } }\nstatic class Card implements Payment { public void pay() { System.out.println("Card"); } }',util),
        main('checkout(new Card());','Card','interface Payment { void pay(); }\nstatic void checkout(Payment payment) { payment.pay(); }\nstatic class Card implements Payment { public void pay() { System.out.println("Card"); } }'),
    ],
    'jp-record': [
        main('User user = new User("Alex", 20);\nSystem.out.println(user);','User[name=Alex, age=20]','record User(String name, int age) {}'),
        main('User user = new User("Alex", 20);\nSystem.out.println(user.name());\nSystem.out.println(user.age());','Alex\n20','record User(String name, int age) {}'),
        main('Group group = new Group(new ArrayList<>());\ngroup.names().add("Alex");\nSystem.out.println(group.names());','[Alex]','record Group(List<String> names) {}',util),
    ],
    'jp-anonymous': [
        main('Greeting greeting = new Greeting() {\n    public void sayHello() {\n        System.out.println("Hello");\n    }\n};\ngreeting.sayHello();','Hello','interface Greeting { void sayHello(); }'),
        main('Device device = new Device() {\n    public void start() { System.out.println("On"); }\n    public void stop() { System.out.println("Off"); }\n};\ndevice.start();\ndevice.stop();','On\nOff','interface Device { void start(); void stop(); }'),
        main('Runnable task = new Runnable() {\n    public void run() { System.out.println("Running"); }\n};\ntask.run();','Running'),
    ],
    'jp-list': [
        main('List<String> names = new ArrayList<>();\nnames.add("Alex");\n// names.add(42); // wrong type\nSystem.out.println(names);','[Alex]','',util),
        main('List<String> names = new ArrayList<>();\nnames.add("Alex");\nnames.add("Maya");\nSystem.out.println(names.get(1));','Maya','',util),
        main('List<String> names = new ArrayList<>();\nnames.add("Alex");\nSystem.out.println(names.size());','1','',util),
    ],
    'jp-set-map': [
        main('Set<String> names = new HashSet<>();\nnames.add(new String("Alex"));\nnames.add(new String("Alex"));\nSystem.out.println(names.size());','1','',util),
        main('Map<Integer, String> users = new HashMap<>();\nusers.put(1, "Alex");\nusers.put(1, "Maya");\nSystem.out.println(users.get(1));\nSystem.out.println(users.size());','Maya\n1','',util),
        main('Set<String> names = new HashSet<>(List.of("Maya", "Alex"));\nnames.stream().sorted().forEach(System.out::println);','Alex\nMaya','',util),
    ],
    'jp-sort-list': [
        main('List<Integer> numbers = new ArrayList<>(List.of(3, 1, 2));\nnumbers.sort(Comparator.naturalOrder());\nSystem.out.println(numbers);','[1, 2, 3]','',util),
        main('List<String> names = new ArrayList<>(List.of("Maya", "Bo"));\nnames.sort(Comparator.comparing(String::length));\nSystem.out.println(names);','[Bo, Maya]','',util),
        main('List<User> users = new ArrayList<>(List.of(new User("Maya", 20), new User("Alex", 20)));\nusers.sort(Comparator.comparingInt(User::age).thenComparing(User::name));\nfor (User user : users) System.out.println(user.name());','Alex\nMaya','record User(String name, int age) {}',util),
    ],
    'jp-generic-crud': [
        main('Store<String, Integer> store = new Store<>();\nstore.put(1, "Alex");\nSystem.out.println(store.get(1));','Alex','static class Store<T, ID> {\n    Map<ID, T> data = new HashMap<>();\n    void put(ID id, T value) { data.put(id, value); }\n    T get(ID id) { return data.get(id); }\n}',util),
        main('Map<Integer, String> users = new HashMap<>();\nusers.put(1, "Alex");\nusers.put(1, "Maya");\nSystem.out.println(users.get(1));\nusers.remove(1);\nSystem.out.println(users.size());','Maya\n0','',util),
        main('Store<String> names = new Store<>("Alex");\nStore<Integer> counts = new Store<>(10);\nSystem.out.println(names.get());\nSystem.out.println(counts.get());','Alex\n10','record Store<T>(T value) { T get() { return value; } }'),
    ],
    'jp-stream-map': [
        main('List<String> names = List.of("Alex", "Maya");\nnames.stream().forEach(System.out::println);','Alex\nMaya','',util),
        main('List<String> names = List.of("alex", "maya");\nnames.stream().map(String::toUpperCase).forEach(System.out::println);','ALEX\nMAYA','',util),
        main('String names = List.of("Alex", "Maya").stream()\n    .collect(Collectors.joining(", "));\nSystem.out.println(names);','Alex, Maya','',streams),
    ],
    'jp-stream-sum': [
        main('List<Integer> quantities = List.of(0, 2, 5);\nquantities.stream().filter(n -> n > 0).forEach(System.out::println);','2\n5','',util),
        main('List<Double> prices = List.of(1.5, 2.5);\ndouble total = prices.stream().mapToDouble(Double::doubleValue).sum();\nSystem.out.println(total);','4.0','',util),
        main('List<Double> prices = List.of(1.5, 2.5);\nSystem.out.println(prices.stream().mapToDouble(Double::doubleValue).sum());\nSystem.out.println(prices.stream().mapToDouble(Double::doubleValue).average().orElse(0));','4.0\n2.0','',util),
    ],
    'jp-grouping': [
        main('List<String> names = List.of("Alex", "Sam", "Maya");\nMap<Integer, List<String>> groups = names.stream()\n    .collect(Collectors.groupingBy(String::length));\nSystem.out.println(groups.get(4));','[Alex, Maya]','',streams),
        main('Map<Integer, List<String>> groups = List.of("Alex", "Sam", "Maya").stream()\n    .collect(Collectors.groupingBy(String::length));\nList<String> fourLetters = groups.get(4);\nSystem.out.println(fourLetters);','[Alex, Maya]','',streams),
        main('Map<Integer, List<String>> groups = List.of("Alex", "Sam", "Maya").stream()\n    .collect(Collectors.groupingBy(String::length));\nSystem.out.println(groups.get(4).size());','2','',streams),
    ],
    'jp-flatmap': [
        main('List<String> words = List.of("Java", "SQL");\nList<List<String>> nested = words.stream().map(List::of).toList();\nSystem.out.println(nested);','[[Java], [SQL]]','',util),
        main('List<List<String>> nested = List.of(List.of("Java"), List.of("SQL"));\nnested.stream().flatMap(List::stream).forEach(System.out::println);','Java\nSQL','',util),
        main('List<List<String>> nested = List.of(List.of("Java"), List.of("SQL"));\nList<String> flat = nested.stream().flatMap(List::stream).toList();\nSystem.out.println(flat);','[Java, SQL]','',util),
    ],
    'jp-catch': [
        main('try {\n    Integer.parseInt("abc");\n} catch (NumberFormatException e) {\n    System.out.println("Enter a number");\n}','Enter a number'),
        main('int divisor = 0;\ntry {\n    System.out.println(10 / divisor);\n} catch (ArithmeticException e) {\n    System.out.println("Cannot divide by zero");\n}','Cannot divide by zero'),
        main('try {\n    Integer.parseInt("abc");\n} catch (NumberFormatException e) {\n    System.out.println("Invalid quantity");\n}','Invalid quantity'),
    ],
    'jp-custom-exception': [
        main('try {\n    throw new InvalidAmountException();\n} catch (InvalidAmountException e) {\n    System.out.println("Invalid amount");\n}','Invalid amount','static class InvalidAmountException extends Exception {}'),
        main('try { validate(-5); }\ncatch (InvalidAmountException e) { System.out.println("Invalid amount"); }','Invalid amount','static class InvalidAmountException extends Exception {}\nstatic void validate(int amount) throws InvalidAmountException {\n    if (amount <= 0) throw new InvalidAmountException();\n}'),
        main('int balance = 100;\nint amount = -5;\nif (amount > 0) balance += amount;\nSystem.out.println(balance);','100'),
    ],
    'jp-resources': [
        main('try (Scanner scanner = new Scanner("42")) {\n    System.out.println(scanner.nextInt());\n} // Scanner closes automatically.','42','',util),
        main('try {\n    System.out.println("Work");\n} finally {\n    System.out.println("Cleanup");\n}','Work\nCleanup'),
        main('Scanner scanner = null;\ntry {\n    scanner = new Scanner("42");\n    System.out.println(scanner.nextInt());\n} finally {\n    if (scanner != null) scanner.close();\n}','42','',util),
    ],
    'jp-reflection': [
        main('Class<?> type = String.class;\nSystem.out.println(type.getSimpleName());','String'),
        main('Class<?> type = User.class;\nSystem.out.println(type.getDeclaredFields().length);','2','static class User { private String name; private int age; }'),
        main('Arrays.stream(User.class.getDeclaredFields())\n    .map(Field::getName).sorted().forEach(System.out::println);','age\nname','static class User { private String name; private int age; }',util+'\nimport java.lang.reflect.Field;'),
    ],
    'jp-annotation': [
        main('System.out.println(User.class.getDeclaredMethods()[0].isAnnotationPresent(Execute.class));','true','@Retention(RetentionPolicy.RUNTIME)\n@Target(ElementType.METHOD)\n@interface Execute {}\nstatic class User { @Execute public void greet() {} }','import java.lang.annotation.*;'),
        main('Target target = Execute.class.getAnnotation(Target.class);\nSystem.out.println(target.value()[0]);','METHOD','@Target(ElementType.METHOD)\n@interface Execute {}','import java.lang.annotation.*;'),
        program('public class Main {\n    public static void main(String[] args) throws Exception {\n        // Invoke only the specifically allowed method.\n        User.class.getMethod("greet").invoke(new User());\n    }\n    public static class User {\n        public void greet() { System.out.println("Hello"); }\n    }\n}','Hello'),
    ],
};

// Every concept must have a dedicated example, independent of language.
export function conceptExamplesFor(lessonId: string): ConceptExample[] {
    return exampleProjects[lessonId] ?? [];
}

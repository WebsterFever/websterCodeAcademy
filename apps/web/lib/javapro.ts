import type { Lesson } from './course-types';

// Initial curriculum adapted from the actual 15 JavaPro packages.
// The examples are original adaptations organized as runnable Java projects.
export const javaProModules = [
  {
    "name": "01 · Classes and clean code",
    "package": "m01_classe_mail"
  },
  {
    "name": "02 · Variables, types and operators",
    "package": "m02_variaveis_tipoe_operador"
  },
  {
    "name": "03 · Input, memory and debugging",
    "package": "m03_entradade_dados_memoria_debug"
  },
  {
    "name": "04 · Conditional structures and decisions",
    "package": "m04_estruturas_condicionais_e_tomada_de_decisao_no_java"
  },
  {
    "name": "05 · For and while loops",
    "package": "m05_estrutura_repeticao_for_e_while"
  },
  {
    "name": "06 · Arrays and two-dimensional matrices",
    "package": "m06_array_e_matrizes_bidimensionais"
  },
  {
    "name": "07 · Introduction to OOP",
    "package": "m06_introducao_poo"
  },
  {
    "name": "08 · Inheritance",
    "package": "m08_heranca"
  },
  {
    "name": "09 · Abstraction",
    "package": "m09_abstracao"
  },
  {
    "name": "10 · Interfaces",
    "package": "m10_interface"
  },
  {
    "name": "11 · Polymorphism",
    "package": "m11_polimorfismo_mais"
  },
  {
    "name": "12 · Lists and collections",
    "package": "m12_lista_collection"
  },
  {
    "name": "13 · Stream collections",
    "package": "m13_stream_collection"
  },
  {
    "name": "14 · Exceptions",
    "package": "m14_exceções_exception"
  },
  {
    "name": "15 · Reflection",
    "package": "m15_reflection"
  }
] as const;
export const javaProLessons: Lesson[] = [
  {
    "id": "hello-java",
    "module": "01 · Classes and clean code",
    "title": "The main method and console output",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "In this first program, Java starts by calling the main method. The declaration public static void main(String[] args) tells Java how to start the program. In Eclipse, the class can be named ClasseMain1; in this browser IDE, the entry class must be Main, in Main.java.",
    "bullets": [
      "public: makes the class or method accessible to other code. Java can call this public main method.",
      "class Main: declares a class named Main, which contains our code.",
      "static: Java can call main without creating a Main object.",
      "void: the method does not return a value.",
      "main: the method name Java looks for when launching this program.",
      "String: the Java type used to represent text, for example \"Charlie\".",
      "[]: indicates an array, which can contain multiple values. String[] is an array of text values.",
      "args: the variable name for that array. It contains text arguments passed when starting the program, not text typed into the console afterward. The name args can be changed.",
      "For example, running java Main Charlie Canada makes args[0] equal \"Charlie\" and args[1] equal \"Canada\". If no arguments are passed, the array is empty. Our example does not use args.",
      "System.out.println: prints text to the console and then moves to the next line. Double quotes enclose text; a semicolon ends the statement. Curly braces group the class and method code."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Java!\");\n        System.out.println(\"Learning Java\");\n    }\n}"
      }
    ],
    "task": "Print exactly Hello, Charlie!",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "Hello, Charlie!",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Charlie!\");\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m01_classe_mail",
      "files": [
        "ClasseMain1.java"
      ]
    }
  },
  {
    "id": "jp-clean-code",
    "module": "01 · Classes and clean code",
    "title": "Clean code and naming",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "Imagine a shop with 10 products in stock. A new delivery brings 20 more. This program calculates the new quantity and displays it in the console. Clean code means expressing this business rule with names that tell another developer exactly what each value represents.",
    "bullets": [
      "Lines 1–3: public class Main contains the program. Java enters the main method and executes the statements inside its braces from top to bottom.",
      "Line 4 — int stockQuantity = 10; declares a variable named stockQuantity. int means a whole number, and = assigns the starting value 10. Think of this variable as a labeled box holding the current stock.",
      "Line 5 — int addedQuantity = 20; creates another integer variable containing the number of products received: 20.",
      "Line 6 — int totalStock = stockQuantity + addedQuantity; reads the two previous values, adds 10 + 20, and stores the result 30 in totalStock. Neither original variable is changed.",
      "Line 7 — System.out.println(\"Stock: \" + totalStock); prints the label and the calculated value. Here + joins text with a number (string concatenation), so the console displays Stock: 30.",
      "Why use totalStock? The name describes what 30 means. A name such as x would hide the business meaning. That is an example of clean code.",
      "Naming conventions: classes use PascalCase (Main, ProductStock). Variables and methods use camelCase (stockQuantity, addedQuantity, calculateStock). Java is case-sensitive.",
      "Use = to assign a value and + to add numbers. When adding numbers directly beside text, group the calculation in parentheses: \"Stock: \" + (10 + 20). Without parentheses, \"Stock: \" + 10 + 20 produces Stock: 1020.",
      "Constants: a value that must never change can be declared static final and named in UPPER_SNAKE_CASE, such as MAX_STOCK. This example uses regular variables because stock can change.",
      "Spaces around = and +, descriptive names and one instruction per line make code easier to read. Try the example, then change the initial quantities and predict the output before running it."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int stockQuantity = 10;\n        int addedQuantity = 20;\n        int totalStock = stockQuantity + addedQuantity;\n        System.out.println(\"Stock: \" + totalStock);\n    }\n}"
      }
    ],
    "task": "Create stockQuantity = 25 and addedQuantity = 15. Print Stock: 40.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "Stock: 40",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int stockQuantity = 25;\n        int addedQuantity = 15;\n        System.out.println(\"Stock: \" + (stockQuantity + addedQuantity));\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m01_classe_mail",
      "files": [
        "CleanCode.java",
        "VendaProduto.java"
      ]
    }
  },
  {
    "id": "jp-arithmetic",
    "module": "01 · Classes and clean code",
    "title": "Arithmetic in a Java program",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "The arithmetic example operates on two numbers, printing addition, multiplication, subtraction and division. Parentheses matter when joining a label to a calculation.",
    "bullets": [
      "+ adds, * multiplies, - subtracts and / divides.",
      "double supports decimal results.",
      "Use parentheses to evaluate arithmetic before string concatenation."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        double first = 50;\n        double second = 80;\n        System.out.println(\"Sum: \" + (first + second));\n        System.out.println(\"Division: \" + first / second);\n    }\n}"
      }
    ],
    "task": "Use 60 and 20 as double values. Print the sum and division with the same labels.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "Sum: 80.0\nDivision: 3.0",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        double first = 60;\n        double second = 20;\n        System.out.println(\"Sum: \" + (first + second));\n        System.out.println(\"Division: \" + first / second);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m01_classe_mail",
      "files": [
        "OperadorArtimetico.java"
      ]
    }
  },
  {
    "id": "jp-types",
    "module": "02 · Variables, types and operators",
    "title": "Primitive types and wrappers",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "When you create a variable in Java, you choose the type of information it will hold. An age is a whole number, a height can be decimal, and an account can be active or inactive. Java has eight primitive types and eight corresponding wrapper classes. Start with the program below, then compare the additional runnable examples.",
    "bullets": [
      "A primitive variable holds a value directly. For example, int age = 38; creates an integer variable with value 38. The word int is the type, age is the name, and = assigns the value.",
      "Whole numbers: byte (8 bits, -128 to 127), short (16 bits, -32768 to 32767), int (32 bits, about -2.1 billion to 2.1 billion), and long (64 bits, much larger range). Use int for most normal quantities and long for larger numbers.",
      "Decimal numbers: float (32-bit floating point, approximately 7 significant digits) and double (64-bit, approximately 15–16 significant digits). Write 75.5F for a float and 1.76 for a double. These are approximate numbers, not ideal for exact currency calculations.",
      "char contains one UTF-16 code unit, such as a grade written as 'A'. String contains text such as \"Alex\" and is a class, not a primitive.",
      "boolean holds true or false, for example boolean active = true; means the account is active. This is useful for conditions and access checks later.",
      "Line 5 — Integer boxed = age; automatically converts the primitive int 38 into an Integer object. This is called autoboxing. Integer has a capital I because it is a class.",
      "Line 6 — int unboxed = boxed; automatically extracts the primitive number 38 from that object. This reverse conversion is called unboxing. Line 7 prints 38; lines 8–9 declare a boolean and print true.",
      "Why wrappers? Primitive types are useful for simple values; wrappers are needed in situations that require objects, for example List<Integer>. A wrapper can also represent a missing value using null, but unboxing a null wrapper causes an exception."
    ],
    "exampleOutput": "38\ntrue",
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int age = 38;\n        Integer boxed = age;\n        int unboxed = boxed;\n        System.out.println(unboxed);\n        boolean active = true;\n        System.out.println(active);\n    }\n}"
      }
    ],
    "task": "Box the primitive int 42 into an Integer, then unbox and print it.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "42",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int value = 42;\n        Integer boxed = value;\n        int unboxed = boxed;\n        System.out.println(unboxed);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m02_variaveis_tipoe_operador",
      "files": [
        "TiposPrimitivos.java",
        "Wrapperclass.java",
        "UnboxiEautoBoxing.java"
      ]
    }
  },
  {
    "id": "jp-var",
    "module": "02 · Variables, types and operators",
    "title": "Local type inference with var",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "Instead of writing the type of every local variable, you can let Java determine it from the expression on the right of =. For example, int age = 38; and var age = 38; declare the same type of variable. This feature is called local type inference and was introduced in Java 10. It is not a new data type: the compiler simply fills in the type for you.",
    "bullets": [
      "How var works: in var inferredAge = 38; Java looks at 38, recognizes an int literal, and treats inferredAge as an int. The variable has a type even though you did not write it.",
      "Line 4 — Integer age = 38; explicitly declares a wrapper object. Line 5 — var inferredAge = 38; infers the primitive int, not Integer. To infer an Integer, initialize var with an Integer object, such as Integer.valueOf(38).",
      "Lines 6–7: Float rate = 38F; declares a wrapper. var inferredRate = 38F; infers float because the F suffix makes the literal a float. Without F, 38.0 would be double.",
      "Line 8 — var average = 38.0; infers double. 38 is int, 38F is float, 38.0 is double, and 38L is long. Java chooses according to the initial expression, not the variable name.",
      "Lines 9–11: inferredAge + 2 is the int 40, inferredRate + 2F is the float 40.0, and average + 2 is the double 40.0. The console shows 40, 40.0 and 40.0 on separate lines.",
      "The type stays fixed: var quantity = 10; can later receive another int such as 20, but quantity = \"twenty\"; is a compilation error. Java is still statically typed.",
      "An initial value is required: var number; is invalid because Java cannot infer a type. var number = null; is also invalid because null alone does not identify a type. Write Integer number = null; if a nullable Integer is needed.",
      "Where to use it: use var for local variables inside methods or blocks when the expression makes the type obvious. Do not use it for fields, ordinary method parameters or method return types.",
      "When to choose it: var can reduce repetitive type declarations, but use an explicit type if it makes the business meaning or numeric precision clearer. Readability is more important than making every declaration shorter."
    ],
    "exampleOutput": "40\n40.0\n40.0",
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Integer age = 38;\n        var inferredAge = 38;\n        Float rate = 38F;\n        var inferredRate = 38F;\n        var average = 38.0;\n        System.out.println(inferredAge + 2);\n        System.out.println(inferredRate + 2F);\n        System.out.println(average + 2);\n    }\n}"
      }
    ],
    "task": "Declare var total = 12.5 and print total multiplied by 2.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "25.0",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        var total = 12.5;\n        System.out.println(total * 2);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m02_variaveis_tipoe_operador",
      "files": [
        "OperadorVar.java"
      ]
    }
  },
  {
    "id": "jp-casting",
    "module": "02 · Variables, types and operators",
    "title": "Implicit and explicit conversion",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "Widening a small numeric type to a larger compatible type is normally automatic. Narrowing needs a cast, and can lose precision.",
    "bullets": [
      "int to long is widening.",
      "Casting double to int discards the fractional part.",
      "+= changes the value of a variable."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int count = 8;\n        long largerCount = count;\n        double decimal = 19.9;\n        int whole = (int) decimal;\n        System.out.println(largerCount);\n        System.out.println(whole);\n    }\n}"
      }
    ],
    "task": "Convert 45.75 to an int. Print the integer value, then add 5 and print again.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "45\n50",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        double amount = 45.75;\n        int whole = (int) amount;\n        System.out.println(whole);\n        whole += 5;\n        System.out.println(whole);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m02_variaveis_tipoe_operador",
      "files": [
        "ConversaoImplicitaEexplicita.java",
        "OperadorAtribuicao.java"
      ]
    }
  },
  {
    "id": "jp-boolean",
    "module": "02 · Variables, types and operators",
    "title": "Logical and relational operators",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "Comparisons produce boolean values. Use AND, OR and NOT to combine rules. Parentheses make precedence explicit.",
    "bullets": [
      "&& requires both conditions; || requires at least one.",
      "! negates a boolean.",
      "Comparisons like >= and == produce true or false."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int age = 20;\n        boolean registered = true;\n        boolean allowed = age >= 18 && registered;\n        System.out.println(allowed);\n    }\n}"
      }
    ],
    "task": "For age 17 and registered true, print whether age >= 18 AND registered.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "false",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int age = 17;\n        boolean registered = true;\n        System.out.println(age >= 18 && registered);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m02_variaveis_tipoe_operador",
      "files": [
        "OperadoresRelacionais.java",
        "OperadorLogicoE.java",
        "OperadorLogicoOr.java",
        "OperadorNegacao.java",
        "OperadorPrecedencia.java"
      ]
    }
  },
  {
    "id": "jp-string",
    "module": "02 · Variables, types and operators",
    "title": "String conversion and default values",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "The String exercise calls valueOf to convert a number into text; the default-values exercise introduces typical initial values. Fields and array slots get default values automatically, but local variables need explicit initialization.",
    "bullets": [
      "String.valueOf is a static method.",
      "A fresh int array contains zeros; boolean fields default to false.",
      "Reference fields default to null."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int[] quantities = new int[2];\n        String text = String.valueOf(10.10);\n        System.out.println(text);\n        System.out.println(quantities[0]);\n    }\n}"
      }
    ],
    "task": "Convert the number 125 to a String and print it followed by the first value of a new int array.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "125\n0",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        String text = String.valueOf(125);\n        int[] values = new int[2];\n        System.out.println(text);\n        System.out.println(values[0]);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m02_variaveis_tipoe_operador",
      "files": [
        "ClasseString.java",
        "ValoresDefault.java"
      ]
    }
  },
  {
    "id": "jp-scanner",
    "module": "03 · Input, memory and debugging",
    "title": "Read input with Scanner",
    "level": "Beginner",
    "minutes": 30,
    "explanation": "Until now, most values in our Java programs were written directly in the code. Scanner lets the user supply values while the program runs, such as a student's name or an employee's salary. Java reads that input, converts it to the requested type and stores it in a variable. In Eclipse you type each answer into the console. In this website, enter the answers in STANDARD INPUT before clicking Run project. Every example below is prefilled so you can change the input and see what happens.",
    "bullets": [
      "What is Scanner? Scanner is a class from the Java standard library that reads and interprets input. Instead of hard-coding a name, the program can read a different name every time it runs. It is part of java.util, so you import it with import java.util.Scanner;",
      "Create the scanner — Scanner scanner = new Scanner(System.in); creates a Scanner object. The first Scanner is the class/type, scanner is the variable name, new creates the object, and System.in is Java's standard input stream (usually the keyboard in a local console). This object lets you ask Java to read input using methods such as nextLine().",
      "Ask the user a question: System.out.println writes a prompt so the person knows what to enter. It does not read input. The next line of code, scanner.nextLine(), receives the answer. In our online IDE the input is supplied in advance, so the console displays the prompt and result without echoing the typed answer.",
      "Read a full name with nextLine(): String name = scanner.nextLine(); reads the entire remaining line, including spaces, and consumes the line ending. It returns a String, which is stored in name. Try Alex Smith or your own full name.",
      "next() versus nextLine(): next() reads one token, normally stopping at whitespace. nextLine() reads the rest of a line. For Alex Smith, next() first returns Alex; a following next() returns Smith. For a person's full name or address, use nextLine().",
      "Read integers with nextInt(): int age = scanner.nextInt(); skips leading whitespace and reads the next whole-number token, converting it to int. If the user enters 25, the age variable contains a number, not the text \"25\". Java can calculate age + 1 directly.",
      "Read decimal numbers with nextDouble(): double salary = scanner.nextDouble(); reads a token and converts it to a double, allowing values such as 1500.50. Use this for learning numeric input; for exact monetary calculations, later use BigDecimal rather than double.",
      "Decimal format and Locale: import java.util.Locale; and scanner.useLocale(Locale.US) tell Scanner to interpret numbers using US conventions, with a decimal dot (1500.50). Some locales use a comma instead. We use Locale.US consistently so the examples work the same way in all six languages.",
      "The common nextInt() and nextLine() mistake: nextInt() consumes the number but normally leaves the line ending behind. When nextLine() is called immediately afterward, it may return an empty string because it reads the remainder of the current line. If the next intended answer is on a new line, call nextLine() once to consume that remainder, then again to read the actual answer. Run the example and observe the empty brackets.",
      "Validate before reading: nextInt() throws InputMismatchException when its next token is not a valid int; it can also fail when no input remains. Use hasNextInt() to check first. Try changing the example input from abc to 25; the same code handles either case.",
      "Read several values and use them together: the complete program reads the name as String, age as int and salary as double, in that order. System.out.println(name + \", \" + age + \", \" + salary) joins the text and values into one line. Enter three separate lines: Maya, then 25, then 1500. The output is Maya, 25, 1500.0.",
      "Close the scanner when finished: scanner.close() releases its input resource. When a Scanner wraps System.in, closing it also closes System.in, so use one Scanner for the program and close it only when you no longer need input. In the short standalone program below, that is after all answers have been read."
    ],
    "exampleOutput": "Maya, 25, 1500.0",
    "example": [
      {
        "name": "Main.java",
        "code": "import java.util.Locale;\nimport java.util.Scanner;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in).useLocale(Locale.US);\n        String name = scanner.nextLine();\n        int age = scanner.nextInt();\n        double salary = scanner.nextDouble();\n        System.out.println(name + \", \" + age + \", \" + salary);\n        scanner.close();\n    }\n}"
      }
    ],
    "task": "Read the supplied name, age and salary. Print them separated by commas.",
    "starter": [
      {
        "name": "Main.java",
        "code": "import java.util.Locale;\nimport java.util.Scanner;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "Maya, 25, 1500.0",
    "solution": [
      {
        "name": "Main.java",
        "code": "import java.util.Locale;\nimport java.util.Scanner;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in).useLocale(Locale.US);\n        String name = scanner.nextLine();\n        int age = scanner.nextInt();\n        double salary = scanner.nextDouble();\n        System.out.println(name + \", \" + age + \", \" + salary);\n        scanner.close();\n    }\n}"
      }
    ],
    "input": "Maya\n25\n1500\n",
    "kind": "practice",
    "origin": {
      "package": "m03_entradade_dados_memoria_debug",
      "files": [
        "ExemploScanner.java"
      ]
    }
  },
  {
    "id": "jp-reference",
    "module": "03 · Input, memory and debugging",
    "title": "Values and object references",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "Copying an int copies its value. Assigning an object variable copies its reference, so two variables can refer to the same object. Java always passes values, including reference values.",
    "bullets": [
      "Changes to a copied primitive do not change the original.",
      "Two references to one object see the same field changes.",
      "new creates a separate object."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int x = 10;\n        int y = x;\n        y = 20;\n        System.out.println(x);\n        Person first = new Person();\n        Person second = first;\n        second.name = \"Maya\";\n        System.out.println(first.name);\n    }\n}"
      },
      {
        "name": "Person.java",
        "code": "public class Person {\n\n    String name;\n}"
      }
    ],
    "task": "Create a Person with name Ana. Copy its reference, change the name to Luis through the second reference, and print the first name.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "Person.java",
        "code": "// Define Person here."
      }
    ],
    "expected": "Luis",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Person person = new Person();\n        person.name = \"Ana\";\n        Person second = person;\n        second.name = \"Luis\";\n        System.out.println(person.name);\n    }\n}"
      },
      {
        "name": "Person.java",
        "code": "public class Person {\n\n    String name;\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m03_entradade_dados_memoria_debug",
      "files": [
        "Valor_vs_Referencia.java",
        "Pessoa.java"
      ]
    }
  },
  {
    "id": "jp-mutable",
    "module": "03 · Input, memory and debugging",
    "title": "Mutability and immutability",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "String.concat returns a new String without modifying the original. StringBuilder.append modifies the same builder, which is convenient for assembling text.",
    "bullets": [
      "Assign the result of a String operation to keep it.",
      "StringBuilder is mutable.",
      "toString returns the assembled String."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        String first = \"Java\";\n        String second = first.concat(\" Spring\");\n        System.out.println(first);\n        System.out.println(second);\n        StringBuilder stack = new StringBuilder(\"Java\");\n        stack.append(\", Hibernate\").append(\", Spring Boot\");\n        System.out.println(stack);\n    }\n}"
      }
    ],
    "task": "Build and print Java, JDBC, Hibernate using StringBuilder.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "Java, JDBC, Hibernate",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        StringBuilder stack = new StringBuilder(\"Java\");\n        stack.append(\", JDBC\").append(\", Hibernate\");\n        System.out.println(stack);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m03_entradade_dados_memoria_debug",
      "files": [
        "Mutabilidade_vs_Imutabilidade.java"
      ]
    }
  },
  {
    "id": "jp-debug",
    "module": "03 · Input, memory and debugging",
    "title": "Debugging and tracing method calls",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "The source calls a Person getter while stepping through execution in Eclipse. A method call creates a stack frame; objects are managed by the JVM. Inspecting variables helps explain what actually happens. The browser IDE runs code and displays console output; use Eclipse for breakpoints.",
    "bullets": [
      "In Eclipse, F5 steps into a method, F6 steps over, F7 steps out and F8 resumes.",
      "A local reference can point to an object managed by the JVM.",
      "Unreachable objects may be garbage collected; setting one reference to null does not guarantee collection, and System.gc is only a request."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Person person = new Person();\n        System.out.println(\"Before getter\");\n        System.out.println(person.getName());\n    }\n}"
      },
      {
        "name": "Person.java",
        "code": "public class Person {\n\n    private String name = \"Maya\";\n\n    String getName() {\n        System.out.println(\"Inside getter\");\n        return name;\n    }\n}"
      }
    ],
    "task": "Create a Person with a getter that prints Inside getter and returns Luis. Print Before getter before calling the getter.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "Person.java",
        "code": "// Define Person here."
      }
    ],
    "expected": "Before getter\nInside getter\nLuis",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Person person = new Person();\n        System.out.println(\"Before getter\");\n        System.out.println(person.getName());\n    }\n}"
      },
      {
        "name": "Person.java",
        "code": "public class Person {\n\n    private String name = \"Luis\";\n\n    String getName() {\n        System.out.println(\"Inside getter\");\n        return name;\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m03_entradade_dados_memoria_debug",
      "files": [
        "ExemploDebug.java",
        "ExemploMemoria.java",
        "GarbageCollector.java"
      ]
    }
  },
  {
    "id": "jp-conditions",
    "module": "04 · Conditional structures and decisions",
    "title": "If, else and business conditions",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "The source exercises use age and required fields to decide whether an operation is allowed. Check each condition before entering the successful branch.",
    "bullets": [
      "if executes only when the condition is true.",
      "else covers the remaining case.",
      "Guard clauses reject invalid input before saving."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        String name = \"Maya\";\n        int age = 20;\n        if (!name.isBlank() && age >= 18) {\n            System.out.println(\"Accepted\");\n        } else {\n            System.out.println(\"Rejected\");\n        }\n    }\n}"
      }
    ],
    "task": "Set age to 16 and name to Maya. Apply the identical exercise rule.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "Rejected",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        String name = \"Maya\";\n        int age = 16;\n        if (!name.isBlank() && age >= 18) {\n            System.out.println(\"Accepted\");\n        } else {\n            System.out.println(\"Rejected\");\n        }\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m04_estruturas_condicionais_e_tomada_de_decisao_no_java",
      "files": [
        "ex03.java",
        "ex08.java"
      ]
    }
  },
  {
    "id": "jp-switch",
    "module": "04 · Conditional structures and decisions",
    "title": "Switch expressions and order status",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "The source maps order states such as new, paid, shipped, cancelled and refunded to human-readable messages. An enum makes the possible states explicit.",
    "bullets": [
      "enum represents a fixed set of choices.",
      "switch expressions return a value.",
      "Arrow cases do not fall through."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Status status = Status.PAID;\n        String message = switch (status) {\n            case NEW -> \"Order created\";\n            case PAID -> \"Payment received\";\n            case SHIPPED -> \"Order shipped\";\n            case CANCELLED -> \"Order cancelled\";\n            case REFUNDED -> \"Order refunded\";\n        };\n        System.out.println(message);\n    }\n}"
      },
      {
        "name": "Status.java",
        "code": "public enum Status {\n    NEW,\n    PAID,\n    SHIPPED,\n    CANCELLED,\n    REFUNDED,\n}"
      }
    ],
    "task": "Use the same enum and switch, but set status to SHIPPED.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "Status.java",
        "code": "// Define Status here."
      }
    ],
    "expected": "Order shipped",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Status status = Status.SHIPPED;\n        String message = switch (status) {\n            case NEW -> \"Order created\";\n            case PAID -> \"Payment received\";\n            case SHIPPED -> \"Order shipped\";\n            case CANCELLED -> \"Order cancelled\";\n            case REFUNDED -> \"Order refunded\";\n        };\n        System.out.println(message);\n    }\n}"
      },
      {
        "name": "Status.java",
        "code": "public enum Status {\n    NEW,\n    PAID,\n    SHIPPED,\n    CANCELLED,\n    REFUNDED,\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m04_estruturas_condicionais_e_tomada_de_decisao_no_java",
      "files": [
        "ex04.java",
        "ex05.java",
        "StatusPedido.java"
      ]
    }
  },
  {
    "id": "jp-instanceof",
    "module": "04 · Conditional structures and decisions",
    "title": "Type checking and pattern matching",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "The instanceof exercise compares the traditional type check and explicit cast with modern Java’s pattern variable. A pattern variable is available where the match succeeds.",
    "bullets": [
      "Check the runtime type before casting.",
      "The modern pattern also declares the typed variable.",
      "The pattern does not match null."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Object value = \"Java\";\n        if (value instanceof String text) {\n            System.out.println(text.toUpperCase());\n        }\n    }\n}"
      }
    ],
    "task": "Set an Object to the String spring boot and print it in uppercase using instanceof pattern matching.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "SPRING BOOT",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Object value = \"spring boot\";\n        if (value instanceof String text) {\n            System.out.println(text.toUpperCase());\n        }\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m04_estruturas_condicionais_e_tomada_de_decisao_no_java",
      "files": [
        "ex06.java"
      ]
    }
  },
  {
    "id": "jp-for-loop",
    "module": "05 · For and while loops",
    "title": "Indexed for loop and for-each",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "The source lists a notebook, mouse and keyboard using indexed and enhanced for loops. Use an index when position matters; use for-each to visit every element directly.",
    "bullets": [
      "Indices begin at zero.",
      "The condition i < array.length prevents reading past the end.",
      "for-each avoids manual indexing."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        String[] products = { \"Notebook\", \"Mouse\", \"Keyboard\" };\n        for (int i = 0; i < products.length; i++) {\n            System.out.println(i + \": \" + products[i]);\n        }\n    }\n}"
      }
    ],
    "task": "Use for-each to print Notebook, Mouse and Keyboard on separate lines.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "Notebook\nMouse\nKeyboard",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        String[] products = { \"Notebook\", \"Mouse\", \"Keyboard\" };\n        for (String product : products) {\n            System.out.println(product);\n        }\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m05_estrutura_repeticao_for_e_while",
      "files": [
        "ex01.java",
        "ex02.java",
        "ex03.java",
        "Produto.java"
      ]
    }
  },
  {
    "id": "jp-while",
    "module": "05 · For and while loops",
    "title": "Validate grades using while",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "The source repeats grade entry until a valid number between 0 and 10 is read and uses -1 as a sentinel in another exercise. A sentinel signals the end of input rather than a valid grade.",
    "bullets": [
      "while checks its condition before each iteration.",
      "Consume invalid input before retrying.",
      "hasNextInt prevents a crash when input ends or a token is not an integer."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "import java.util.Scanner;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        while (scanner.hasNextInt()) {\n            int grade = scanner.nextInt();\n            if (grade >= 0 && grade <= 10) {\n                System.out.println(\"Accepted: \" + grade);\n                break;\n            }\n            System.out.println(\"Invalid grade\");\n        }\n        scanner.close();\n    }\n}"
      }
    ],
    "task": "Read integer grades; reject anything outside 0–10 and print the first valid grade with Accepted: .",
    "starter": [
      {
        "name": "Main.java",
        "code": "import java.util.Scanner;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "Invalid grade\nAccepted: 8",
    "solution": [
      {
        "name": "Main.java",
        "code": "import java.util.Scanner;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        while (scanner.hasNextInt()) {\n            int grade = scanner.nextInt();\n            if (grade >= 0 && grade <= 10) {\n                System.out.println(\"Accepted: \" + grade);\n                break;\n            }\n            System.out.println(\"Invalid grade\");\n        }\n        scanner.close();\n    }\n}"
      }
    ],
    "input": "12\n8\n",
    "kind": "practice",
    "origin": {
      "package": "m05_estrutura_repeticao_for_e_while",
      "files": [
        "ex05.java",
        "ex06.java"
      ]
    }
  },
  {
    "id": "jp-do-while",
    "module": "05 · For and while loops",
    "title": "Console menus with do-while",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "The original menu contains create, list, remove and exit. do-while executes the body at least once, and option 0 stops the menu.",
    "bullets": [
      "Read options from Scanner.",
      "Use switch for a fixed set of menu choices.",
      "Stop at zero or when the input ends."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "import java.util.Scanner;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int option;\n        do {\n            if (!scanner.hasNextInt()) break;\n            option = scanner.nextInt();\n            switch (option) {\n                case 1 -> System.out.println(\"Create\");\n                case 2 -> System.out.println(\"List\");\n                case 3 -> System.out.println(\"Remove\");\n                case 0 -> System.out.println(\"Exit\");\n                default -> System.out.println(\"Invalid\");\n            }\n        } while (option != 0);\n        scanner.close();\n    }\n}"
      }
    ],
    "task": "Implement the menu with choices 1 Create, 2 List, 3 Remove, 0 Exit. Run with the supplied options.",
    "starter": [
      {
        "name": "Main.java",
        "code": "import java.util.Scanner;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "Create\nList\nExit",
    "solution": [
      {
        "name": "Main.java",
        "code": "import java.util.Scanner;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int option;\n        do {\n            if (!scanner.hasNextInt()) break;\n            option = scanner.nextInt();\n            switch (option) {\n                case 1 -> System.out.println(\"Create\");\n                case 2 -> System.out.println(\"List\");\n                case 3 -> System.out.println(\"Remove\");\n                case 0 -> System.out.println(\"Exit\");\n                default -> System.out.println(\"Invalid\");\n            }\n        } while (option != 0);\n        scanner.close();\n    }\n}"
      }
    ],
    "input": "1\n2\n0\n",
    "kind": "practice",
    "origin": {
      "package": "m05_estrutura_repeticao_for_e_while",
      "files": [
        "ex07.java"
      ]
    }
  },
  {
    "id": "jp-array-basics",
    "module": "06 · Arrays and two-dimensional matrices",
    "title": "Declare, access and modify arrays",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "The source declares arrays of numbers and names, allocates fixed capacity for grades, and changes an existing grade by index. Arrays store a fixed number of values of one type.",
    "bullets": [
      "new int[5] creates five slots, initially zero.",
      "Index 0 is the first slot.",
      "array.length is the capacity, not the count of manually entered values."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int[] grades = new int[5];\n        grades[0] = 10;\n        grades[1] = 8;\n        System.out.println(\"Before: \" + grades[1]);\n        grades[1] = 3;\n        System.out.println(\"After: \" + grades[1]);\n    }\n}"
      }
    ],
    "task": "Declare int[] grades = {10, 9, 7}. Print Before: 9, change index 1 to 6, then print After: 6.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "Before: 9\nAfter: 6",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int[] grades = { 10, 9, 7 };\n        System.out.println(\"Before: \" + grades[1]);\n        grades[1] = 6;\n        System.out.println(\"After: \" + grades[1]);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m06_array_e_matrizes_bidimensionais",
      "files": [
        "Ex1.java",
        "Ex2.java",
        "Ex3.java",
        "Ex4.java",
        "Ex5.java"
      ]
    }
  },
  {
    "id": "jp-array-aggregate",
    "module": "06 · Arrays and two-dimensional matrices",
    "title": "Read and aggregate array values",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "The source reads values with Scanner and computes a sum, maximum, average, count above a threshold and a search. These are basic operations you will reuse with collections.",
    "bullets": [
      "Use an accumulator to sum all values.",
      "Initialize maximum from the first element.",
      "For a fractional average, cast to double before division."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int[] grades = { 100, 80, 50, 40 };\n        int sum = 0;\n        int above = 0;\n        for (int grade : grades) {\n            sum += grade;\n            if (grade > 50) above++;\n        }\n        System.out.println(\"Average: \" + (double) sum / grades.length);\n        System.out.println(\"Above 50: \" + above);\n    }\n}"
      }
    ],
    "task": "Use grades {70, 60, 50, 40}. Print the average and count above 50 using the same labels.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "Average: 55.0\nAbove 50: 2",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int[] grades = { 70, 60, 50, 40 };\n        int sum = 0;\n        int above = 0;\n        for (int grade : grades) {\n            sum += grade;\n            if (grade > 50) above++;\n        }\n        System.out.println(\"Average: \" + (double) sum / grades.length);\n        System.out.println(\"Above 50: \" + above);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m06_array_e_matrizes_bidimensionais",
      "files": [
        "Ex6.java",
        "Ex7.java",
        "Ex8.java",
        "Ex9.java"
      ]
    }
  },
  {
    "id": "jp-matrix-basics",
    "module": "06 · Arrays and two-dimensional matrices",
    "title": "Matrix rows, columns and traversal",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "The matrix source allocates three rows and four columns, then visits cells with nested loops and calculates totals. Each row is an array in Java.",
    "bullets": [
      "matrix.length counts rows.",
      "matrix[row].length counts columns in that row.",
      "Use nested loops to visit and sum every cell."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int[][] matrix = {\n            { 10, 20 },\n            { 30, 40 },\n        };\n        int sum = 0;\n        for (int row = 0; row < matrix.length; row++) {\n            for (int column = 0; column < matrix[row].length; column++) {\n                sum += matrix[row][column];\n            }\n        }\n        System.out.println(sum);\n    }\n}"
      }
    ],
    "task": "Sum all entries in {{1, 2, 3}, {4, 5, 6}} using nested loops.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "21",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int[][] matrix = {\n            { 1, 2, 3 },\n            { 4, 5, 6 },\n        };\n        int sum = 0;\n        for (int row = 0; row < matrix.length; row++) {\n            for (int column = 0; column < matrix[row].length; column++) {\n                sum += matrix[row][column];\n            }\n        }\n        System.out.println(sum);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m06_array_e_matrizes_bidimensionais",
      "files": [
        "Ex10.java",
        "Ex11.java",
        "Ex13.java"
      ]
    }
  },
  {
    "id": "jp-matrix-extrema",
    "module": "06 · Arrays and two-dimensional matrices",
    "title": "Two-dimensional arrays: minimum and maximum",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "The matrix exercise examines every cell to find the smallest and largest values. A two-dimensional array contains rows of arrays, and a nested loop visits each cell.",
    "bullets": [
      "Use matrix[0][0] as the first min and max for a nonempty matrix.",
      "Loop through rows then columns.",
      "Do not assume all values are positive."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int[][] matrix = {\n            { 10, 30, 5 },\n            { 80, 500, 12 },\n        };\n        int min = matrix[0][0];\n        int max = matrix[0][0];\n        for (int[] row : matrix) {\n            for (int value : row) {\n                min = Math.min(min, value);\n                max = Math.max(max, value);\n            }\n        }\n        System.out.println(\"Min: \" + min);\n        System.out.println(\"Max: \" + max);\n    }\n}"
      }
    ],
    "task": "Find min and max in {{7, 9}, {-3, 12}} and print both with the same labels.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "Min: -3\nMax: 12",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int[][] matrix = {\n            { 7, 9 },\n            { -3, 12 },\n        };\n        int min = matrix[0][0];\n        int max = matrix[0][0];\n        for (int[] row : matrix) {\n            for (int value : row) {\n                min = Math.min(min, value);\n                max = Math.max(max, value);\n            }\n        }\n        System.out.println(\"Min: \" + min);\n        System.out.println(\"Max: \" + max);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m06_array_e_matrizes_bidimensionais",
      "files": [
        "Ex12.java"
      ]
    }
  },
  {
    "id": "jp-matrix-average",
    "module": "06 · Arrays and two-dimensional matrices",
    "title": "Sum and average positive cells",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "The positive-values exercise uses a sum and a counter to calculate an average. Convert one operand to double so division does not truncate the result.",
    "bullets": [
      "Skip nonpositive values.",
      "Count only the values included in the sum.",
      "Check the count before dividing."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int[][] matrix = {\n            { 2, -5 },\n            { 3, 0 },\n        };\n        int sum = 0;\n        int count = 0;\n        for (int[] row : matrix) {\n            for (int value : row) {\n                if (value > 0) {\n                    sum += value;\n                    count++;\n                }\n            }\n        }\n        System.out.println(count == 0 ? 0.0 : (double) sum / count);\n    }\n}"
      }
    ],
    "task": "Calculate and print the average of positive values in {{4, -1}, {7, 0}}.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "5.5",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int[][] matrix = {\n            { 4, -1 },\n            { 7, 0 },\n        };\n        int sum = 0;\n        int count = 0;\n        for (int[] row : matrix) {\n            for (int value : row) {\n                if (value > 0) {\n                    sum += value;\n                    count++;\n                }\n            }\n        }\n        System.out.println(count == 0 ? 0.0 : (double) sum / count);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m06_array_e_matrizes_bidimensionais",
      "files": [
        "Ex14.java"
      ]
    }
  },
  {
    "id": "jp-matrix-column",
    "module": "06 · Arrays and two-dimensional matrices",
    "title": "Sum a matrix column",
    "level": "Beginner",
    "minutes": 15,
    "explanation": "A matrix row index selects a row; a second index selects a column. The source sums a particular column, which is useful for aggregating one category across rows.",
    "bullets": [
      "Column indices start at zero.",
      "The third column has index 2.",
      "Ensure the selected column exists in each row."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int[][] matrix = {\n            { 1, 2, 3 },\n            { 4, 5, 6 },\n        };\n        int total = 0;\n        for (int[] row : matrix) {\n            total += row[2];\n        }\n        System.out.println(total);\n    }\n}"
      }
    ],
    "task": "Sum column index 1 in {{10, 20}, {30, 40}}.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "60",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        int[][] matrix = {\n            { 10, 20 },\n            { 30, 40 },\n        };\n        int total = 0;\n        for (int[] row : matrix) {\n            total += row[1];\n        }\n        System.out.println(total);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m06_array_e_matrizes_bidimensionais",
      "files": [
        "Ex15.java"
      ]
    }
  },
  {
    "id": "jp-objects",
    "module": "07 · Introduction to OOP",
    "title": "Classes, objects and methods",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "This project adapts the five files in your introduction to OOP source module. Main.java runs PersonExample.java, which creates a Person and calls its methods. BankAccount.java, BankAccountExample.java and DateUtil.java are the other related files. Click each file tab to see how a real Java project separates classes.",
    "bullets": [
      "Main.java is the entry point; PersonExample.java demonstrates the model.",
      "Person.java holds the state, constructor, getters, setters and behavior.",
      "Each public class belongs in its own file. You can switch Main.java to run the other demonstration."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        PersonExample.run();\n        // Switch to BankAccountExample.run() to explore the other example.\n    }\n}"
      },
      {
        "name": "Person.java",
        "code": "public class Person {\n\n    private String name;\n    private int age;\n\n    public Person(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n\n    public String getName() {\n        return name;\n    }\n\n    public void setName(String name) {\n        this.name = name;\n    }\n\n    public int getAge() {\n        return age;\n    }\n\n    public void setAge(int age) {\n        this.age = age;\n    }\n\n    public void introduce() {\n        System.out.println(name + \", \" + age);\n    }\n\n    public void eat() {\n        System.out.println(\"I am eating.\");\n    }\n}"
      },
      {
        "name": "PersonExample.java",
        "code": "public class PersonExample {\n\n    public static void run() {\n        Person person = new Person(\"Maya\", 25);\n        person.introduce();\n        person.eat();\n    }\n}"
      },
      {
        "name": "BankAccount.java",
        "code": "import java.time.LocalDate;\n\npublic class BankAccount {\n\n    private final String owner;\n    private String accountNumber;\n    private String branch;\n    private String checkDigit;\n    private String type;\n    private int balance;\n    private int limit;\n    private LocalDate openingDate;\n\n    public BankAccount(String owner) {\n        this.owner = owner;\n    }\n\n    public String getOwner() {\n        return owner;\n    }\n\n    public String getAccountNumber() {\n        return accountNumber;\n    }\n\n    public void setAccountNumber(String accountNumber) {\n        this.accountNumber = accountNumber;\n    }\n\n    public String getBranch() {\n        return branch;\n    }\n\n    public void setBranch(String branch) {\n        this.branch = branch;\n    }\n\n    public String getCheckDigit() {\n        return checkDigit;\n    }\n\n    public void setCheckDigit(String checkDigit) {\n        this.checkDigit = checkDigit;\n    }\n\n    public String getType() {\n        return type;\n    }\n\n    public void setType(String type) {\n        this.type = type;\n    }\n\n    public int getBalance() {\n        return balance;\n    }\n\n    public int getLimit() {\n        return limit;\n    }\n\n    public void setLimit(int limit) {\n        if (limit >= 0) this.limit = limit;\n    }\n\n    public LocalDate getOpeningDate() {\n        return openingDate;\n    }\n\n    public void setOpeningDate(LocalDate openingDate) {\n        this.openingDate = openingDate;\n    }\n\n    // Values are integer cents. No real transaction occurs.\n    public int deposit(int cents) {\n        if (cents > 0) balance = Math.addExact(balance, cents);\n        return balance;\n    }\n\n    public int withdraw(int cents) {\n        if (cents > 0 && cents <= balance) balance -= cents;\n        return balance;\n    }\n\n    public int transfer(String reference, int cents) {\n        if (reference == null || reference.isBlank()) return balance;\n        return withdraw(cents);\n    }\n}"
      },
      {
        "name": "BankAccountExample.java",
        "code": "import java.time.LocalDate;\n\npublic class BankAccountExample {\n\n    public static void run() {\n        BankAccount account = new BankAccount(\"Maya\");\n        account.setAccountNumber(\"DEMO-001\");\n        account.setBranch(\"0001\");\n        account.setCheckDigit(\"1\");\n        account.setLimit(500);\n        account.setType(\"Checking\");\n        account.setOpeningDate(LocalDate.of(2026, 1, 15));\n        account.deposit(10000);\n\n        System.out.println(\"Withdrawal balance: \" + account.withdraw(75));\n        System.out.println(\"Deposit balance: \" + account.deposit(95));\n        System.out.println(\"Transfer balance: \" + account.transfer(\"DEMO-REF\", 450));\n        System.out.println(\n            \"Opening date: \" + DateUtil.formatDate(account.getOpeningDate())\n        );\n    }\n}"
      },
      {
        "name": "DateUtil.java",
        "code": "import java.time.LocalDate;\nimport java.time.format.DateTimeFormatter;\n\npublic final class DateUtil {\n\n    private DateUtil() {}\n\n    public static String formatDate(LocalDate date) {\n        return date.format(DateTimeFormatter.ofPattern(\"dd/MM/yyyy\"));\n    }\n}"
      }
    ],
    "task": "Complete Person.java with name, age, constructor and introduce(). In PersonExample.java, construct Luis, age 30, and call introduce(). Main.java runs your project.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        PersonExample.run();\n        // Switch to BankAccountExample.run() to explore the other example.\n    }\n}"
      },
      {
        "name": "Person.java",
        "code": "public class Person {\n    // Define the name, age, constructor and introduce() method.\n}"
      },
      {
        "name": "PersonExample.java",
        "code": "public class PersonExample {\n\n    public static void run() {\n        // Create Luis, age 30, then call introduce().\n    }\n}"
      },
      {
        "name": "BankAccount.java",
        "code": "import java.time.LocalDate;\n\npublic class BankAccount {\n\n    private final String owner;\n    private String accountNumber;\n    private String branch;\n    private String checkDigit;\n    private String type;\n    private int balance;\n    private int limit;\n    private LocalDate openingDate;\n\n    public BankAccount(String owner) {\n        this.owner = owner;\n    }\n\n    public String getOwner() {\n        return owner;\n    }\n\n    public String getAccountNumber() {\n        return accountNumber;\n    }\n\n    public void setAccountNumber(String accountNumber) {\n        this.accountNumber = accountNumber;\n    }\n\n    public String getBranch() {\n        return branch;\n    }\n\n    public void setBranch(String branch) {\n        this.branch = branch;\n    }\n\n    public String getCheckDigit() {\n        return checkDigit;\n    }\n\n    public void setCheckDigit(String checkDigit) {\n        this.checkDigit = checkDigit;\n    }\n\n    public String getType() {\n        return type;\n    }\n\n    public void setType(String type) {\n        this.type = type;\n    }\n\n    public int getBalance() {\n        return balance;\n    }\n\n    public int getLimit() {\n        return limit;\n    }\n\n    public void setLimit(int limit) {\n        if (limit >= 0) this.limit = limit;\n    }\n\n    public LocalDate getOpeningDate() {\n        return openingDate;\n    }\n\n    public void setOpeningDate(LocalDate openingDate) {\n        this.openingDate = openingDate;\n    }\n\n    // Values are integer cents. No real transaction occurs.\n    public int deposit(int cents) {\n        if (cents > 0) balance = Math.addExact(balance, cents);\n        return balance;\n    }\n\n    public int withdraw(int cents) {\n        if (cents > 0 && cents <= balance) balance -= cents;\n        return balance;\n    }\n\n    public int transfer(String reference, int cents) {\n        if (reference == null || reference.isBlank()) return balance;\n        return withdraw(cents);\n    }\n}"
      },
      {
        "name": "BankAccountExample.java",
        "code": "import java.time.LocalDate;\n\npublic class BankAccountExample {\n\n    public static void run() {\n        BankAccount account = new BankAccount(\"Maya\");\n        account.setAccountNumber(\"DEMO-001\");\n        account.setBranch(\"0001\");\n        account.setCheckDigit(\"1\");\n        account.setLimit(500);\n        account.setType(\"Checking\");\n        account.setOpeningDate(LocalDate.of(2026, 1, 15));\n        account.deposit(10000);\n\n        System.out.println(\"Withdrawal balance: \" + account.withdraw(75));\n        System.out.println(\"Deposit balance: \" + account.deposit(95));\n        System.out.println(\"Transfer balance: \" + account.transfer(\"DEMO-REF\", 450));\n        System.out.println(\n            \"Opening date: \" + DateUtil.formatDate(account.getOpeningDate())\n        );\n    }\n}"
      },
      {
        "name": "DateUtil.java",
        "code": "import java.time.LocalDate;\nimport java.time.format.DateTimeFormatter;\n\npublic final class DateUtil {\n\n    private DateUtil() {}\n\n    public static String formatDate(LocalDate date) {\n        return date.format(DateTimeFormatter.ofPattern(\"dd/MM/yyyy\"));\n    }\n}"
      }
    ],
    "expected": "Luis, 30",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        PersonExample.run();\n        // Switch to BankAccountExample.run() to explore the other example.\n    }\n}"
      },
      {
        "name": "Person.java",
        "code": "public class Person {\n\n    private String name;\n    private int age;\n\n    public Person(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n\n    public String getName() {\n        return name;\n    }\n\n    public void setName(String name) {\n        this.name = name;\n    }\n\n    public int getAge() {\n        return age;\n    }\n\n    public void setAge(int age) {\n        this.age = age;\n    }\n\n    public void introduce() {\n        System.out.println(name + \", \" + age);\n    }\n\n    public void eat() {\n        System.out.println(\"I am eating.\");\n    }\n}"
      },
      {
        "name": "PersonExample.java",
        "code": "public class PersonExample {\n\n    public static void run() {\n        Person person = new Person(\"Luis\", 30);\n        person.introduce();\n    }\n}"
      },
      {
        "name": "BankAccount.java",
        "code": "import java.time.LocalDate;\n\npublic class BankAccount {\n\n    private final String owner;\n    private String accountNumber;\n    private String branch;\n    private String checkDigit;\n    private String type;\n    private int balance;\n    private int limit;\n    private LocalDate openingDate;\n\n    public BankAccount(String owner) {\n        this.owner = owner;\n    }\n\n    public String getOwner() {\n        return owner;\n    }\n\n    public String getAccountNumber() {\n        return accountNumber;\n    }\n\n    public void setAccountNumber(String accountNumber) {\n        this.accountNumber = accountNumber;\n    }\n\n    public String getBranch() {\n        return branch;\n    }\n\n    public void setBranch(String branch) {\n        this.branch = branch;\n    }\n\n    public String getCheckDigit() {\n        return checkDigit;\n    }\n\n    public void setCheckDigit(String checkDigit) {\n        this.checkDigit = checkDigit;\n    }\n\n    public String getType() {\n        return type;\n    }\n\n    public void setType(String type) {\n        this.type = type;\n    }\n\n    public int getBalance() {\n        return balance;\n    }\n\n    public int getLimit() {\n        return limit;\n    }\n\n    public void setLimit(int limit) {\n        if (limit >= 0) this.limit = limit;\n    }\n\n    public LocalDate getOpeningDate() {\n        return openingDate;\n    }\n\n    public void setOpeningDate(LocalDate openingDate) {\n        this.openingDate = openingDate;\n    }\n\n    // Values are integer cents. No real transaction occurs.\n    public int deposit(int cents) {\n        if (cents > 0) balance = Math.addExact(balance, cents);\n        return balance;\n    }\n\n    public int withdraw(int cents) {\n        if (cents > 0 && cents <= balance) balance -= cents;\n        return balance;\n    }\n\n    public int transfer(String reference, int cents) {\n        if (reference == null || reference.isBlank()) return balance;\n        return withdraw(cents);\n    }\n}"
      },
      {
        "name": "BankAccountExample.java",
        "code": "import java.time.LocalDate;\n\npublic class BankAccountExample {\n\n    public static void run() {\n        BankAccount account = new BankAccount(\"Maya\");\n        account.setAccountNumber(\"DEMO-001\");\n        account.setBranch(\"0001\");\n        account.setCheckDigit(\"1\");\n        account.setLimit(500);\n        account.setType(\"Checking\");\n        account.setOpeningDate(LocalDate.of(2026, 1, 15));\n        account.deposit(10000);\n\n        System.out.println(\"Withdrawal balance: \" + account.withdraw(75));\n        System.out.println(\"Deposit balance: \" + account.deposit(95));\n        System.out.println(\"Transfer balance: \" + account.transfer(\"DEMO-REF\", 450));\n        System.out.println(\n            \"Opening date: \" + DateUtil.formatDate(account.getOpeningDate())\n        );\n    }\n}"
      },
      {
        "name": "DateUtil.java",
        "code": "import java.time.LocalDate;\nimport java.time.format.DateTimeFormatter;\n\npublic final class DateUtil {\n\n    private DateUtil() {}\n\n    public static String formatDate(LocalDate date) {\n        return date.format(DateTimeFormatter.ofPattern(\"dd/MM/yyyy\"));\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m06_introducao_poo",
      "files": [
        "Pessoa.java",
        "ex01.java",
        "ContaBancaria.java",
        "ex02.java",
        "DateUtil.java"
      ]
    }
  },
  {
    "id": "jp-account",
    "module": "07 · Introduction to OOP",
    "title": "Encapsulation: bank account simulation",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "The original bank-account example separates the model, a date utility and the code that uses them. In this project Main.java runs BankAccountExample.java. BankAccount.java owns the private balance and validates changes. DateUtil.java formats the opening date. Values are integer cents in this console simulation.",
    "bullets": [
      "BankAccount.java encapsulates account information and transactions.",
      "BankAccountExample.java creates and uses the account; DateUtil.java formats dates.",
      "Deposit and withdrawal operate on integer cents; this is only a simulation."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        BankAccountExample.run();\n        // Switch to PersonExample.run() to explore the other example.\n    }\n}"
      },
      {
        "name": "Person.java",
        "code": "public class Person {\n\n    private String name;\n    private int age;\n\n    public Person(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n\n    public String getName() {\n        return name;\n    }\n\n    public void setName(String name) {\n        this.name = name;\n    }\n\n    public int getAge() {\n        return age;\n    }\n\n    public void setAge(int age) {\n        this.age = age;\n    }\n\n    public void introduce() {\n        System.out.println(name + \", \" + age);\n    }\n\n    public void eat() {\n        System.out.println(\"I am eating.\");\n    }\n}"
      },
      {
        "name": "PersonExample.java",
        "code": "public class PersonExample {\n\n    public static void run() {\n        Person person = new Person(\"Maya\", 25);\n        person.introduce();\n        person.eat();\n    }\n}"
      },
      {
        "name": "BankAccount.java",
        "code": "import java.time.LocalDate;\n\npublic class BankAccount {\n\n    private final String owner;\n    private String accountNumber;\n    private String branch;\n    private String checkDigit;\n    private String type;\n    private int balance;\n    private int limit;\n    private LocalDate openingDate;\n\n    public BankAccount(String owner) {\n        this.owner = owner;\n    }\n\n    public String getOwner() {\n        return owner;\n    }\n\n    public String getAccountNumber() {\n        return accountNumber;\n    }\n\n    public void setAccountNumber(String accountNumber) {\n        this.accountNumber = accountNumber;\n    }\n\n    public String getBranch() {\n        return branch;\n    }\n\n    public void setBranch(String branch) {\n        this.branch = branch;\n    }\n\n    public String getCheckDigit() {\n        return checkDigit;\n    }\n\n    public void setCheckDigit(String checkDigit) {\n        this.checkDigit = checkDigit;\n    }\n\n    public String getType() {\n        return type;\n    }\n\n    public void setType(String type) {\n        this.type = type;\n    }\n\n    public int getBalance() {\n        return balance;\n    }\n\n    public int getLimit() {\n        return limit;\n    }\n\n    public void setLimit(int limit) {\n        if (limit >= 0) this.limit = limit;\n    }\n\n    public LocalDate getOpeningDate() {\n        return openingDate;\n    }\n\n    public void setOpeningDate(LocalDate openingDate) {\n        this.openingDate = openingDate;\n    }\n\n    // Values are integer cents. No real transaction occurs.\n    public int deposit(int cents) {\n        if (cents > 0) balance = Math.addExact(balance, cents);\n        return balance;\n    }\n\n    public int withdraw(int cents) {\n        if (cents > 0 && cents <= balance) balance -= cents;\n        return balance;\n    }\n\n    public int transfer(String reference, int cents) {\n        if (reference == null || reference.isBlank()) return balance;\n        return withdraw(cents);\n    }\n}"
      },
      {
        "name": "BankAccountExample.java",
        "code": "import java.time.LocalDate;\n\npublic class BankAccountExample {\n\n    public static void run() {\n        BankAccount account = new BankAccount(\"Maya\");\n        account.setAccountNumber(\"DEMO-001\");\n        account.setBranch(\"0001\");\n        account.setCheckDigit(\"1\");\n        account.setLimit(500);\n        account.setType(\"Checking\");\n        account.setOpeningDate(LocalDate.of(2026, 1, 15));\n        account.deposit(10000);\n\n        System.out.println(\"Withdrawal balance: \" + account.withdraw(75));\n        System.out.println(\"Deposit balance: \" + account.deposit(95));\n        System.out.println(\"Transfer balance: \" + account.transfer(\"DEMO-REF\", 450));\n        System.out.println(\n            \"Opening date: \" + DateUtil.formatDate(account.getOpeningDate())\n        );\n    }\n}"
      },
      {
        "name": "DateUtil.java",
        "code": "import java.time.LocalDate;\nimport java.time.format.DateTimeFormatter;\n\npublic final class DateUtil {\n\n    private DateUtil() {}\n\n    public static String formatDate(LocalDate date) {\n        return date.format(DateTimeFormatter.ofPattern(\"dd/MM/yyyy\"));\n    }\n}"
      }
    ],
    "task": "Complete BankAccount.java with a private balance, a deposit method rejecting nonpositive amounts, and a getter. In BankAccountExample.java, create an account and deposit 2500, 1500 and -500 cents. Print the balance.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        BankAccountExample.run();\n        // Switch to PersonExample.run() to explore the other example.\n    }\n}"
      },
      {
        "name": "Person.java",
        "code": "public class Person {\n\n    private String name;\n    private int age;\n\n    public Person(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n\n    public String getName() {\n        return name;\n    }\n\n    public void setName(String name) {\n        this.name = name;\n    }\n\n    public int getAge() {\n        return age;\n    }\n\n    public void setAge(int age) {\n        this.age = age;\n    }\n\n    public void introduce() {\n        System.out.println(name + \", \" + age);\n    }\n\n    public void eat() {\n        System.out.println(\"I am eating.\");\n    }\n}"
      },
      {
        "name": "PersonExample.java",
        "code": "public class PersonExample {\n\n    public static void run() {\n        Person person = new Person(\"Maya\", 25);\n        person.introduce();\n        person.eat();\n    }\n}"
      },
      {
        "name": "BankAccount.java",
        "code": "public class BankAccount {\n    // Define a private balance, deposit method and balance getter.\n}"
      },
      {
        "name": "BankAccountExample.java",
        "code": "public class BankAccountExample {\n\n    public static void run() {\n        // Create an account and apply the deposits in the challenge.\n    }\n}"
      },
      {
        "name": "DateUtil.java",
        "code": "import java.time.LocalDate;\nimport java.time.format.DateTimeFormatter;\n\npublic final class DateUtil {\n\n    private DateUtil() {}\n\n    public static String formatDate(LocalDate date) {\n        return date.format(DateTimeFormatter.ofPattern(\"dd/MM/yyyy\"));\n    }\n}"
      }
    ],
    "expected": "4000",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        BankAccountExample.run();\n        // Switch to PersonExample.run() to explore the other example.\n    }\n}"
      },
      {
        "name": "Person.java",
        "code": "public class Person {\n\n    private String name;\n    private int age;\n\n    public Person(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n\n    public String getName() {\n        return name;\n    }\n\n    public void setName(String name) {\n        this.name = name;\n    }\n\n    public int getAge() {\n        return age;\n    }\n\n    public void setAge(int age) {\n        this.age = age;\n    }\n\n    public void introduce() {\n        System.out.println(name + \", \" + age);\n    }\n\n    public void eat() {\n        System.out.println(\"I am eating.\");\n    }\n}"
      },
      {
        "name": "PersonExample.java",
        "code": "public class PersonExample {\n\n    public static void run() {\n        Person person = new Person(\"Maya\", 25);\n        person.introduce();\n        person.eat();\n    }\n}"
      },
      {
        "name": "BankAccount.java",
        "code": "import java.time.LocalDate;\n\npublic class BankAccount {\n\n    private final String owner;\n    private String accountNumber;\n    private String branch;\n    private String checkDigit;\n    private String type;\n    private int balance;\n    private int limit;\n    private LocalDate openingDate;\n\n    public BankAccount(String owner) {\n        this.owner = owner;\n    }\n\n    public String getOwner() {\n        return owner;\n    }\n\n    public String getAccountNumber() {\n        return accountNumber;\n    }\n\n    public void setAccountNumber(String accountNumber) {\n        this.accountNumber = accountNumber;\n    }\n\n    public String getBranch() {\n        return branch;\n    }\n\n    public void setBranch(String branch) {\n        this.branch = branch;\n    }\n\n    public String getCheckDigit() {\n        return checkDigit;\n    }\n\n    public void setCheckDigit(String checkDigit) {\n        this.checkDigit = checkDigit;\n    }\n\n    public String getType() {\n        return type;\n    }\n\n    public void setType(String type) {\n        this.type = type;\n    }\n\n    public int getBalance() {\n        return balance;\n    }\n\n    public int getLimit() {\n        return limit;\n    }\n\n    public void setLimit(int limit) {\n        if (limit >= 0) this.limit = limit;\n    }\n\n    public LocalDate getOpeningDate() {\n        return openingDate;\n    }\n\n    public void setOpeningDate(LocalDate openingDate) {\n        this.openingDate = openingDate;\n    }\n\n    // Values are integer cents. No real transaction occurs.\n    public int deposit(int cents) {\n        if (cents > 0) balance = Math.addExact(balance, cents);\n        return balance;\n    }\n\n    public int withdraw(int cents) {\n        if (cents > 0 && cents <= balance) balance -= cents;\n        return balance;\n    }\n\n    public int transfer(String reference, int cents) {\n        if (reference == null || reference.isBlank()) return balance;\n        return withdraw(cents);\n    }\n}"
      },
      {
        "name": "BankAccountExample.java",
        "code": "public class BankAccountExample {\n\n    public static void run() {\n        BankAccount account = new BankAccount(\"Maya\");\n        account.deposit(2500);\n        account.deposit(1500);\n        account.deposit(-500);\n        System.out.println(account.getBalance());\n    }\n}"
      },
      {
        "name": "DateUtil.java",
        "code": "import java.time.LocalDate;\nimport java.time.format.DateTimeFormatter;\n\npublic final class DateUtil {\n\n    private DateUtil() {}\n\n    public static String formatDate(LocalDate date) {\n        return date.format(DateTimeFormatter.ofPattern(\"dd/MM/yyyy\"));\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m06_introducao_poo",
      "files": [
        "Pessoa.java",
        "ex01.java",
        "ContaBancaria.java",
        "ex02.java",
        "DateUtil.java"
      ]
    }
  },
  {
    "id": "jp-inheritance",
    "module": "08 · Inheritance",
    "title": "Inheritance with person and employee",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "The inheritance module demonstrates a parent class and employee/manager subclasses. extends reuses accessible behavior; super calls the parent constructor.",
    "bullets": [
      "Use inheritance for a real is-a relationship.",
      "super initializes parent state.",
      "Private fields remain encapsulated in the parent."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Employee employee = new Employee(\"Maya\");\n        System.out.println(employee.getName());\n    }\n}"
      },
      {
        "name": "Person.java",
        "code": "public class Person {\n\n    private final String name;\n\n    Person(String name) {\n        this.name = name;\n    }\n\n    String getName() {\n        return name;\n    }\n}"
      },
      {
        "name": "Employee.java",
        "code": "public class Employee extends Person {\n\n    Employee(String name) {\n        super(name);\n    }\n}"
      }
    ],
    "task": "Create a Person parent and a Student child. Construct a Student named Luis and print the inherited name.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "Person.java",
        "code": "// Define Person here."
      },
      {
        "name": "Student.java",
        "code": "// Define Student here."
      }
    ],
    "expected": "Luis",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Student student = new Student(\"Luis\");\n        System.out.println(student.getName());\n    }\n}"
      },
      {
        "name": "Person.java",
        "code": "public class Person {\n\n    private final String name;\n\n    Person(String name) {\n        this.name = name;\n    }\n\n    String getName() {\n        return name;\n    }\n}"
      },
      {
        "name": "Student.java",
        "code": "public class Student extends Person {\n\n    Student(String name) {\n        super(name);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m08_heranca",
      "files": [
        "Pessoa.java",
        "Funcionario.java",
        "Gerente.java"
      ]
    }
  },
  {
    "id": "jp-override",
    "module": "08 · Inheritance",
    "title": "Override notification behavior",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "The notification example shares common behavior in a parent class, while email and SMS subclasses provide their own implementation. This is only a console simulation; it sends no real messages.",
    "bullets": [
      "extends inherits base behavior.",
      "@Override lets the compiler check an overriding signature.",
      "A parent reference can hold a subclass instance."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Notification notification = new EmailNotification();\n        notification.send();\n    }\n}"
      },
      {
        "name": "Notification.java",
        "code": "public class Notification {\n\n    void send() {\n        System.out.println(\"Notification\");\n    }\n}"
      },
      {
        "name": "EmailNotification.java",
        "code": "public class EmailNotification extends Notification {\n\n    @Override\n    void send() {\n        System.out.println(\"Email sent\");\n    }\n}"
      }
    ],
    "task": "Create Notification and SmsNotification. Override send() to print SMS sent. Call through a Notification reference.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "Notification.java",
        "code": "// Define Notification here."
      },
      {
        "name": "SmsNotification.java",
        "code": "// Define SmsNotification here."
      }
    ],
    "expected": "SMS sent",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Notification notification = new SmsNotification();\n        notification.send();\n    }\n}"
      },
      {
        "name": "Notification.java",
        "code": "public class Notification {\n\n    void send() {\n        System.out.println(\"Notification\");\n    }\n}"
      },
      {
        "name": "SmsNotification.java",
        "code": "public class SmsNotification extends Notification {\n\n    @Override\n    void send() {\n        System.out.println(\"SMS sent\");\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m08_heranca",
      "files": [
        "Notificacao.java",
        "NotificacaoEmail.java",
        "NotificacaoSms.java",
        "MainNotificacao.java"
      ]
    }
  },
  {
    "id": "jp-abstract-payment",
    "module": "09 · Abstraction",
    "title": "Abstract classes and required methods",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "The abstraction module models a payment base class that has shared validation and receipt behavior, but requires subclasses to implement how payment happens. The example is a simulation, not a payment integration.",
    "bullets": [
      "An abstract class cannot be instantiated directly.",
      "Abstract methods define behavior without a body.",
      "Subclasses implement the missing behavior."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Payment payment = new Pix(5000);\n        payment.pay();\n        payment.receipt();\n    }\n}"
      },
      {
        "name": "Payment.java",
        "code": "public abstract class Payment {\n\n    protected final int cents;\n\n    Payment(int cents) {\n        this.cents = cents;\n    }\n\n    abstract void pay();\n\n    void receipt() {\n        System.out.println(\"Receipt: \" + cents);\n    }\n}"
      },
      {
        "name": "Pix.java",
        "code": "public class Pix extends Payment {\n\n    Pix(int cents) {\n        super(cents);\n    }\n\n    @Override\n    void pay() {\n        System.out.println(\"Pix\");\n    }\n}"
      }
    ],
    "task": "Implement a Card subclass with pay() printing Card, and call receipt() for 2500 cents.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "Payment.java",
        "code": "// Define Payment here."
      },
      {
        "name": "Card.java",
        "code": "// Define Card here."
      }
    ],
    "expected": "Card\nReceipt: 2500",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Payment payment = new Card(2500);\n        payment.pay();\n        payment.receipt();\n    }\n}"
      },
      {
        "name": "Payment.java",
        "code": "public abstract class Payment {\n\n    protected final int cents;\n\n    Payment(int cents) {\n        this.cents = cents;\n    }\n\n    abstract void pay();\n\n    void receipt() {\n        System.out.println(\"Receipt: \" + cents);\n    }\n}"
      },
      {
        "name": "Card.java",
        "code": "public class Card extends Payment {\n\n    Card(int cents) {\n        super(cents);\n    }\n\n    @Override\n    void pay() {\n        System.out.println(\"Card\");\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m09_abstracao",
      "files": [
        "Pagamento.java",
        "Pix.java",
        "Boleto.java",
        "Cartao.java"
      ]
    }
  },
  {
    "id": "jp-payment-workflow",
    "module": "09 · Abstraction",
    "title": "Shared validation and payment workflow",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "The source's banking workflow validates the amount before executing payment and producing a receipt. Centralizing this ordering avoids inconsistent behavior between implementations.",
    "bullets": [
      "Validate first; do not process invalid amounts.",
      "A template method can implement shared workflow.",
      "A subclass supplies the payment-specific step."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        new Pix().execute(1000);\n    }\n}"
      },
      {
        "name": "Payment.java",
        "code": "public abstract class Payment {\n\n    final void execute(int cents) {\n        if (cents <= 0) {\n            System.out.println(\"Invalid amount\");\n            return;\n        }\n        pay(cents);\n        System.out.println(\"Receipt\");\n    }\n\n    abstract void pay(int cents);\n}"
      },
      {
        "name": "Pix.java",
        "code": "public class Pix extends Payment {\n\n    void pay(int cents) {\n        System.out.println(\"Pix: \" + cents);\n    }\n}"
      }
    ],
    "task": "Implement the same workflow for a Card subclass. Execute with 0 cents so only Invalid amount is printed.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "Payment.java",
        "code": "// Define Payment here."
      },
      {
        "name": "Card.java",
        "code": "// Define Card here."
      }
    ],
    "expected": "Invalid amount",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        new Card().execute(0);\n    }\n}"
      },
      {
        "name": "Payment.java",
        "code": "public abstract class Payment {\n\n    final void execute(int cents) {\n        if (cents <= 0) {\n            System.out.println(\"Invalid amount\");\n            return;\n        }\n        pay(cents);\n        System.out.println(\"Receipt\");\n    }\n\n    abstract void pay(int cents);\n}"
      },
      {
        "name": "Card.java",
        "code": "public class Card extends Payment {\n\n    void pay(int cents) {\n        System.out.println(\"Card: \" + cents);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m09_abstracao",
      "files": [
        "SistemaBancario.java",
        "Pagamento.java"
      ]
    }
  },
  {
    "id": "jp-interface",
    "module": "10 · Interfaces",
    "title": "Interfaces as contracts",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "The interface module defines a payment contract with validation, execution and receipt methods. Classes implement the same contract, even when their behavior differs.",
    "bullets": [
      "An interface specifies methods a class promises to provide.",
      "implements connects a class to an interface.",
      "Callers can depend on the interface instead of a concrete class."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Payment payment = new Pix();\n        if (payment.isValid(1000)) payment.pay(1000);\n    }\n}"
      },
      {
        "name": "Payment.java",
        "code": "public interface Payment {\n    boolean isValid(int cents);\n    void pay(int cents);\n}"
      },
      {
        "name": "Pix.java",
        "code": "public class Pix implements Payment {\n\n    public boolean isValid(int cents) {\n        return cents > 0;\n    }\n\n    public void pay(int cents) {\n        System.out.println(\"Pix: \" + cents);\n    }\n}"
      }
    ],
    "task": "Define Payment and Card; implement validation and print Card: 3000 for the valid amount.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "Payment.java",
        "code": "// Define Payment here."
      },
      {
        "name": "Card.java",
        "code": "// Define Card here."
      }
    ],
    "expected": "Card: 3000",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Payment payment = new Card();\n        if (payment.isValid(3000)) payment.pay(3000);\n    }\n}"
      },
      {
        "name": "Payment.java",
        "code": "public interface Payment {\n    boolean isValid(int cents);\n    void pay(int cents);\n}"
      },
      {
        "name": "Card.java",
        "code": "public class Card implements Payment {\n\n    public boolean isValid(int cents) {\n        return cents > 0;\n    }\n\n    public void pay(int cents) {\n        System.out.println(\"Card: \" + cents);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m10_interface",
      "files": [
        "Pagamento.java",
        "Pix.java",
        "Cartao.java"
      ]
    }
  },
  {
    "id": "jp-interface-service",
    "module": "10 · Interfaces",
    "title": "Program a service against an interface",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "In the source, the banking service accepts a payment interface and calls validation, processing and receipt. The service does not need to know which payment class was supplied.",
    "bullets": [
      "The interface is the dependency.",
      "Different implementations can be passed to the same method.",
      "This makes unit testing with substitute implementations easier."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        new Service().execute(new Pix(), 100);\n    }\n}"
      },
      {
        "name": "Payment.java",
        "code": "public interface Payment {\n    void pay(int amount);\n}"
      },
      {
        "name": "Service.java",
        "code": "public class Service {\n\n    void execute(Payment payment, int amount) {\n        if (amount > 0) payment.pay(amount);\n    }\n}"
      },
      {
        "name": "Pix.java",
        "code": "public class Pix implements Payment {\n\n    public void pay(int amount) {\n        System.out.println(\"Pix: \" + amount);\n    }\n}"
      }
    ],
    "task": "Create a BankSlip implementation, pass it to Service.execute with 200, and print Bank slip: 200.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "Payment.java",
        "code": "// Define Payment here."
      },
      {
        "name": "Service.java",
        "code": "// Define Service here."
      },
      {
        "name": "BankSlip.java",
        "code": "// Define BankSlip here."
      }
    ],
    "expected": "Bank slip: 200",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        new Service().execute(new BankSlip(), 200);\n    }\n}"
      },
      {
        "name": "Payment.java",
        "code": "public interface Payment {\n    void pay(int amount);\n}"
      },
      {
        "name": "Service.java",
        "code": "public class Service {\n\n    void execute(Payment payment, int amount) {\n        if (amount > 0) payment.pay(amount);\n    }\n}"
      },
      {
        "name": "BankSlip.java",
        "code": "public class BankSlip implements Payment {\n\n    public void pay(int amount) {\n        System.out.println(\"Bank slip: \" + amount);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m10_interface",
      "files": [
        "SistemaBancario.java",
        "Pagamento.java"
      ]
    }
  },
  {
    "id": "jp-polymorphism",
    "module": "11 · Polymorphism",
    "title": "Polymorphism with multiple implementations",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "Polymorphism allows an interface or parent reference to point to different concrete implementations. Java chooses the overridden method at runtime.",
    "bullets": [
      "A Payment reference can hold Pix or Card.",
      "A collection can contain multiple implementations.",
      "The caller uses the shared method rather than type-specific if statements."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Payment[] payments = { new Pix(), new Card() };\n        for (Payment payment : payments) payment.pay();\n    }\n}"
      },
      {
        "name": "Payment.java",
        "code": "public interface Payment {\n    void pay();\n}"
      },
      {
        "name": "Pix.java",
        "code": "public class Pix implements Payment {\n\n    public void pay() {\n        System.out.println(\"Pix\");\n    }\n}"
      },
      {
        "name": "Card.java",
        "code": "public class Card implements Payment {\n\n    public void pay() {\n        System.out.println(\"Card\");\n    }\n}"
      }
    ],
    "task": "Implement Email and SMS classes sharing a Message interface. Iterate through an array of Message and print Email then SMS.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "Message.java",
        "code": "// Define Message here."
      },
      {
        "name": "Email.java",
        "code": "// Define Email here."
      },
      {
        "name": "Sms.java",
        "code": "// Define Sms here."
      }
    ],
    "expected": "Email\nSMS",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Message[] messages = { new Email(), new Sms() };\n        for (Message message : messages) message.send();\n    }\n}"
      },
      {
        "name": "Message.java",
        "code": "public interface Message {\n    void send();\n}"
      },
      {
        "name": "Email.java",
        "code": "public class Email implements Message {\n\n    public void send() {\n        System.out.println(\"Email\");\n    }\n}"
      },
      {
        "name": "Sms.java",
        "code": "public class Sms implements Message {\n\n    public void send() {\n        System.out.println(\"SMS\");\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m11_polimorfismo_mais",
      "files": [
        "PolimorfismoMain.java",
        "Pagamento.java",
        "Pix.java",
        "Cartao.java"
      ]
    }
  },
  {
    "id": "jp-record",
    "module": "11 · Polymorphism",
    "title": "Records for simple data objects",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "The record example defines an immutable data carrier for a user name and age. Java supplies a constructor, component accessor methods, equals, hashCode and toString.",
    "bullets": [
      "record User(String name, int age) declares two components.",
      "Call name() and age(), not getName().",
      "Records are shallowly immutable; mutable objects inside them can still change."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        User user = new User(\"Maya\", 25);\n        System.out.println(user.name());\n        System.out.println(user.age());\n    }\n}"
      },
      {
        "name": "User.java",
        "code": "public record User(String name, int age) {}"
      }
    ],
    "task": "Create a record Product with String name and int stock. Construct Mouse with 12 in stock and print each component.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "Product.java",
        "code": "// Define Product here."
      }
    ],
    "expected": "Mouse\n12",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Product product = new Product(\"Mouse\", 12);\n        System.out.println(product.name());\n        System.out.println(product.stock());\n    }\n}"
      },
      {
        "name": "Product.java",
        "code": "public record Product(String name, int stock) {}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m11_polimorfismo_mais",
      "files": [
        "MainRecord.java",
        "UsuarioRecord.java"
      ]
    }
  },
  {
    "id": "jp-anonymous",
    "module": "11 · Polymorphism",
    "title": "Anonymous implementation",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "The anonymous-class exercise illustrates implementing an interface without declaring a separately named class. Use this for short one-off behavior; a named class is clearer for substantial logic.",
    "bullets": [
      "new InterfaceName() { ... } creates an anonymous implementation.",
      "Implement all abstract methods.",
      "You can assign it to an interface variable."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Action action = new Action() {\n            @Override\n            public void execute() {\n                System.out.println(\"Action executed\");\n            }\n        };\n        action.execute();\n    }\n}"
      },
      {
        "name": "Action.java",
        "code": "public interface Action {\n    void execute();\n}"
      }
    ],
    "task": "Create an anonymous Action that prints Saved and invoke execute().",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "Action.java",
        "code": "// Define Action here."
      }
    ],
    "expected": "Saved",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Action action = new Action() {\n            @Override\n            public void execute() {\n                System.out.println(\"Saved\");\n            }\n        };\n        action.execute();\n    }\n}"
      },
      {
        "name": "Action.java",
        "code": "public interface Action {\n    void execute();\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m11_polimorfismo_mais",
      "files": [
        "MainClasseAnonima.java"
      ]
    }
  },
  {
    "id": "jp-list",
    "module": "12 · Lists and collections",
    "title": "List of student objects",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "The collection source stores Aluno objects in an ArrayList, adds entries, loops over them and looks for a student. List preserves insertion order and accepts duplicates.",
    "bullets": [
      "List<T> restricts the type of elements.",
      "add appends an object; get accesses its index.",
      "size returns the current element count."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        List<Student> students = new ArrayList<>();\n        students.add(new Student(\"Maya\", 20));\n        students.add(new Student(\"Luis\", 30));\n        for (Student student : students) {\n            System.out.println(student.name());\n        }\n    }\n}"
      },
      {
        "name": "Student.java",
        "code": "public record Student(String name, int age) {}"
      }
    ],
    "task": "Add Ana, age 18 and Jules, age 21 to a List<Student>. Print their names in order.",
    "starter": [
      {
        "name": "Main.java",
        "code": "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "Student.java",
        "code": "// Define Student here."
      }
    ],
    "expected": "Ana\nJules",
    "solution": [
      {
        "name": "Main.java",
        "code": "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        List<Student> students = new ArrayList<>();\n        students.add(new Student(\"Ana\", 18));\n        students.add(new Student(\"Jules\", 21));\n        for (Student student : students) {\n            System.out.println(student.name());\n        }\n    }\n}"
      },
      {
        "name": "Student.java",
        "code": "public record Student(String name, int age) {}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m12_lista_collection",
      "files": [
        "MainListAluno.java",
        "MainListAluno2.java",
        "Aluno.java"
      ]
    }
  },
  {
    "id": "jp-set-map",
    "module": "12 · Lists and collections",
    "title": "Unique elements and student lookup",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "A Set removes duplicate equal entries. A Map associates a key with a value, as in the source's student lookup by registration. A new put with the same key replaces its value.",
    "bullets": [
      "HashSet uniqueness uses equals and hashCode.",
      "Map keys are unique.",
      "Do not rely on HashMap or HashSet iteration order."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "import java.util.*;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        Set<String> names = new HashSet<>();\n        names.add(\"Maya\");\n        names.add(\"Maya\");\n        System.out.println(names.size());\n        Map<String, String> students = new HashMap<>();\n        students.put(\"A01\", \"Maya\");\n        System.out.println(students.get(\"A01\"));\n    }\n}"
      }
    ],
    "task": "Store Luis using key S02 and print the value found under S02.",
    "starter": [
      {
        "name": "Main.java",
        "code": "import java.util.*;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "Luis",
    "solution": [
      {
        "name": "Main.java",
        "code": "import java.util.*;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        Map<String, String> students = new HashMap<>();\n        students.put(\"S02\", \"Luis\");\n        System.out.println(students.get(\"S02\"));\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m12_lista_collection",
      "files": [
        "MainHashSet.java",
        "MainHashMap.java",
        "MainHashMap2.java"
      ]
    }
  },
  {
    "id": "jp-sort-list",
    "module": "12 · Lists and collections",
    "title": "Sort objects by name and age",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "The source sorts student objects with Comparator, comparing names case-insensitively and then ages. A comparator defines the ordering without changing the domain object.",
    "bullets": [
      "List.sort sorts in place.",
      "Comparator.comparing extracts a sort key.",
      "thenComparing adds a tie-breaker."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "import java.util.*;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        List<Student> students = new ArrayList<>(\n            List.of(\n                new Student(\"Maya\", 30),\n                new Student(\"ana\", 25),\n                new Student(\"Maya\", 20)\n            )\n        );\n        students.sort(\n            Comparator.comparing(\n                Student::name,\n                String.CASE_INSENSITIVE_ORDER\n            ).thenComparingInt(Student::age)\n        );\n        for (Student student : students)\n            System.out.println(student.name() + \": \" + student.age());\n    }\n}"
      },
      {
        "name": "Student.java",
        "code": "public record Student(String name, int age) {}"
      }
    ],
    "task": "Sort Luis age 32, Ana age 20, Luis age 18 using the same comparator.",
    "starter": [
      {
        "name": "Main.java",
        "code": "import java.util.*;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "Student.java",
        "code": "// Define Student here."
      }
    ],
    "expected": "Ana: 20\nLuis: 18\nLuis: 32",
    "solution": [
      {
        "name": "Main.java",
        "code": "import java.util.*;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        List<Student> students = new ArrayList<>(\n            List.of(\n                new Student(\"Luis\", 32),\n                new Student(\"Ana\", 20),\n                new Student(\"Luis\", 18)\n            )\n        );\n        students.sort(\n            Comparator.comparing(\n                Student::name,\n                String.CASE_INSENSITIVE_ORDER\n            ).thenComparingInt(Student::age)\n        );\n        for (Student student : students)\n            System.out.println(student.name() + \": \" + student.age());\n    }\n}"
      },
      {
        "name": "Student.java",
        "code": "public record Student(String name, int age) {}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m12_lista_collection",
      "files": [
        "MainListaParaArray.java"
      ]
    }
  },
  {
    "id": "jp-generic-crud",
    "module": "12 · Lists and collections",
    "title": "Generic CRUD with a Map",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "The source defines a generic CRUD interface and a Map-based implementation for different domain types and ID types. This is a small in-memory analogue of repository operations.",
    "bullets": [
      "T represents the stored object type; ID represents the key type.",
      "put saves or replaces; get finds; remove deletes.",
      "The same implementation can store different domain types."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "import java.util.*;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        Crud<String, Integer> repo = new Repository<>();\n        repo.save(1, \"Notebook\");\n        System.out.println(repo.find(1));\n        repo.delete(1);\n        System.out.println(repo.find(1));\n    }\n}"
      },
      {
        "name": "Crud.java",
        "code": "public interface Crud<T, ID> {\n    void save(ID id, T value);\n    T find(ID id);\n    void delete(ID id);\n}"
      },
      {
        "name": "Repository.java",
        "code": "import java.util.*;\n\npublic class Repository<T, ID> implements Crud<T, ID> {\n\n    private final Map<ID, T> data = new HashMap<>();\n\n    public void save(ID id, T value) {\n        data.put(id, value);\n    }\n\n    public T find(ID id) {\n        return data.get(id);\n    }\n\n    public void delete(ID id) {\n        data.remove(id);\n    }\n}"
      }
    ],
    "task": "Implement Crud with generic value and ID types. Save Mouse under id 2, print it, delete it, then print the lookup again.",
    "starter": [
      {
        "name": "Main.java",
        "code": "import java.util.*;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "Crud.java",
        "code": "// Define Crud here."
      },
      {
        "name": "Repository.java",
        "code": "// Define Repository here."
      }
    ],
    "expected": "Mouse\nnull",
    "solution": [
      {
        "name": "Main.java",
        "code": "import java.util.*;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        Crud<String, Integer> repo = new Repository<>();\n        repo.save(2, \"Mouse\");\n        System.out.println(repo.find(2));\n        repo.delete(2);\n        System.out.println(repo.find(2));\n    }\n}"
      },
      {
        "name": "Crud.java",
        "code": "public interface Crud<T, ID> {\n    void save(ID id, T value);\n    T find(ID id);\n    void delete(ID id);\n}"
      },
      {
        "name": "Repository.java",
        "code": "import java.util.*;\n\npublic class Repository<T, ID> implements Crud<T, ID> {\n\n    private final Map<ID, T> data = new HashMap<>();\n\n    public void save(ID id, T value) {\n        data.put(id, value);\n    }\n\n    public T find(ID id) {\n        return data.get(id);\n    }\n\n    public void delete(ID id) {\n        data.remove(id);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m12_lista_collection",
      "files": [
        "InterfaceCRUD.java",
        "ImplementacaoCRUD.java",
        "CRUDmain.java"
      ]
    }
  },
  {
    "id": "jp-stream-map",
    "module": "13 · Stream collections",
    "title": "Transform objects using map and collect",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "The product stream example transforms a collection of products into names and joins them into a string. A stream describes a pipeline of operations rather than changing the original list.",
    "bullets": [
      "stream creates a pipeline.",
      "map transforms each element.",
      "Collectors.joining produces one delimited String."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "import java.util.List;\nimport java.util.stream.Collectors;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        List<Product> products = List.of(\n            new Product(\"Notebook\", \"Tech\"),\n            new Product(\"Mouse\", \"Tech\")\n        );\n        String names = products\n            .stream()\n            .map(Product::name)\n            .collect(Collectors.joining(\", \"));\n        System.out.println(names);\n    }\n}"
      },
      {
        "name": "Product.java",
        "code": "public record Product(String name, String category) {}"
      }
    ],
    "task": "Create products Keyboard and Monitor, both Tech. Use map and joining to print their names.",
    "starter": [
      {
        "name": "Main.java",
        "code": "import java.util.List;\nimport java.util.stream.Collectors;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "Product.java",
        "code": "// Define Product here."
      }
    ],
    "expected": "Keyboard, Monitor",
    "solution": [
      {
        "name": "Main.java",
        "code": "import java.util.List;\nimport java.util.stream.Collectors;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        List<Product> products = List.of(\n            new Product(\"Keyboard\", \"Tech\"),\n            new Product(\"Monitor\", \"Tech\")\n        );\n        String names = products\n            .stream()\n            .map(Product::name)\n            .collect(Collectors.joining(\", \"));\n        System.out.println(names);\n    }\n}"
      },
      {
        "name": "Product.java",
        "code": "public record Product(String name, String category) {}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m13_stream_collection",
      "files": [
        "Ex4.java",
        "Produto.java"
      ]
    }
  },
  {
    "id": "jp-stream-sum",
    "module": "13 · Stream collections",
    "title": "Numeric stream aggregation",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "The source aggregates numeric product values. mapToDouble retains fractional amounts while casting to int truncates them; for actual currency use BigDecimal or integer cents.",
    "bullets": [
      "filter selects elements matching a condition.",
      "mapToDouble creates a numeric stream.",
      "sum and average are terminal operations."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "import java.util.List;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        List<Double> prices = List.of(12.5, 20.25, 7.25);\n        double total = prices.stream().mapToDouble(Double::doubleValue).sum();\n        System.out.println(total);\n    }\n}"
      }
    ],
    "task": "Sum 10.5, 15.25 and 4.25 with a numeric stream.",
    "starter": [
      {
        "name": "Main.java",
        "code": "import java.util.List;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "30.0",
    "solution": [
      {
        "name": "Main.java",
        "code": "import java.util.List;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        List<Double> prices = List.of(10.5, 15.25, 4.25);\n        double total = prices.stream().mapToDouble(Double::doubleValue).sum();\n        System.out.println(total);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m13_stream_collection",
      "files": [
        "Ex7.java",
        "Produto.java"
      ]
    }
  },
  {
    "id": "jp-grouping",
    "module": "13 · Stream collections",
    "title": "Group products by category",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "The grouping source builds a Map from a category to the products in that category. groupingBy is useful in reporting because it organizes records by a shared property.",
    "bullets": [
      "Collectors.groupingBy accepts a classifier function.",
      "The result maps each key to a List of matching elements.",
      "Print a specific group's size instead of relying on map order."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "import java.util.*;\nimport java.util.stream.Collectors;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        List<Product> products = List.of(\n            new Product(\"Mouse\", \"Tech\"),\n            new Product(\"Monitor\", \"Tech\"),\n            new Product(\"Desk\", \"Furniture\")\n        );\n        Map<String, List<Product>> groups = products\n            .stream()\n            .collect(Collectors.groupingBy(Product::category));\n        System.out.println(groups.get(\"Tech\").size());\n    }\n}"
      },
      {
        "name": "Product.java",
        "code": "public record Product(String name, String category) {}"
      }
    ],
    "task": "Group Pen and Paper under Office and Chair under Furniture. Print the number of Office products.",
    "starter": [
      {
        "name": "Main.java",
        "code": "import java.util.*;\nimport java.util.stream.Collectors;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "Product.java",
        "code": "// Define Product here."
      }
    ],
    "expected": "2",
    "solution": [
      {
        "name": "Main.java",
        "code": "import java.util.*;\nimport java.util.stream.Collectors;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        List<Product> products = List.of(\n            new Product(\"Pen\", \"Office\"),\n            new Product(\"Paper\", \"Office\"),\n            new Product(\"Chair\", \"Furniture\")\n        );\n        Map<String, List<Product>> groups = products\n            .stream()\n            .collect(Collectors.groupingBy(Product::category));\n        System.out.println(groups.get(\"Office\").size());\n    }\n}"
      },
      {
        "name": "Product.java",
        "code": "public record Product(String name, String category) {}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m13_stream_collection",
      "files": [
        "Ex9.java",
        "Produto.java"
      ]
    }
  },
  {
    "id": "jp-flatmap",
    "module": "13 · Stream collections",
    "title": "Flatten nested collections",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "The source flattens a list of lists containing numbers into one sequence. flatMap replaces each outer element with its inner stream and joins those streams.",
    "bullets": [
      "map would produce a stream of lists.",
      "flatMap(List::stream) produces individual elements.",
      "toList collects the flattened sequence."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "import java.util.List;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        List<List<Integer>> nested = List.of(\n            List.of(1, 2, 3),\n            List.of(4, 5, 6),\n            List.of(7, 8, 9)\n        );\n        List<Integer> flattened = nested.stream().flatMap(List::stream).toList();\n        System.out.println(flattened);\n    }\n}"
      }
    ],
    "task": "Flatten [[10, 20], [30, 40]] and print the list.",
    "starter": [
      {
        "name": "Main.java",
        "code": "import java.util.List;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "[10, 20, 30, 40]",
    "solution": [
      {
        "name": "Main.java",
        "code": "import java.util.List;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        List<List<Integer>> nested = List.of(List.of(10, 20), List.of(30, 40));\n        List<Integer> flattened = nested.stream().flatMap(List::stream).toList();\n        System.out.println(flattened);\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m13_stream_collection",
      "files": [
        "Ex10.java"
      ]
    }
  },
  {
    "id": "jp-catch",
    "module": "14 · Exceptions",
    "title": "Catch conversion and division errors",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "The source handles invalid numeric strings and division by zero using specific catch blocks. A catch branch handles only matching exception types, and execution can continue afterward.",
    "bullets": [
      "Integer.parseInt can throw NumberFormatException.",
      "Integer division by zero throws ArithmeticException.",
      "Catch the specific exception and provide a useful error message."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        try {\n            int value = Integer.parseInt(\"44x\");\n            System.out.println(100 / value);\n        } catch (NumberFormatException error) {\n            System.out.println(\"Invalid number\");\n        } catch (ArithmeticException error) {\n            System.out.println(\"Division by zero\");\n        }\n    }\n}"
      }
    ],
    "task": "Use a try/catch to parse the string \"0\" and divide 100 by it. Print Division by zero.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "Division by zero",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        try {\n            int value = Integer.parseInt(\"0\");\n            System.out.println(100 / value);\n        } catch (NumberFormatException error) {\n            System.out.println(\"Invalid number\");\n        } catch (ArithmeticException error) {\n            System.out.println(\"Division by zero\");\n        }\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m14_exceções_exception",
      "files": [
        "Ex01.java",
        "Ex03.java",
        "Ex04.java"
      ]
    }
  },
  {
    "id": "jp-custom-exception",
    "module": "14 · Exceptions",
    "title": "Custom insufficient balance exception",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "The account exercise throws a checked exception when a withdrawal exceeds the balance. A named exception communicates the business rule and prevents the balance changing on failure.",
    "bullets": [
      "A checked exception extends Exception.",
      "A method declares checked exceptions with throws.",
      "Validate the amount before changing balance."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Account account = new Account();\n        try {\n            account.withdraw(400);\n        } catch (InsufficientBalanceException error) {\n            System.out.println(\"Withdrawal rejected\");\n        }\n        System.out.println(account.getBalance());\n    }\n}"
      },
      {
        "name": "InsufficientBalanceException.java",
        "code": "public class InsufficientBalanceException extends Exception {}"
      },
      {
        "name": "Account.java",
        "code": "public class Account {\n\n    private int balance = 500;\n\n    void withdraw(int amount) throws InsufficientBalanceException {\n        if (amount <= 0 || amount > balance) throw new InsufficientBalanceException();\n        balance -= amount;\n    }\n\n    int getBalance() {\n        return balance;\n    }\n}"
      }
    ],
    "task": "Start with balance 500 and attempt to withdraw 600. Print Withdrawal rejected, then the unchanged balance.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "InsufficientBalanceException.java",
        "code": "// Define InsufficientBalanceException here."
      },
      {
        "name": "Account.java",
        "code": "// Define Account here."
      }
    ],
    "expected": "Withdrawal rejected\n500",
    "solution": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        Account account = new Account();\n        try {\n            account.withdraw(600);\n        } catch (InsufficientBalanceException error) {\n            System.out.println(\"Withdrawal rejected\");\n        }\n        System.out.println(account.getBalance());\n    }\n}"
      },
      {
        "name": "InsufficientBalanceException.java",
        "code": "public class InsufficientBalanceException extends Exception {}"
      },
      {
        "name": "Account.java",
        "code": "public class Account {\n\n    private int balance = 500;\n\n    void withdraw(int amount) throws InsufficientBalanceException {\n        if (amount <= 0 || amount > balance) throw new InsufficientBalanceException();\n        balance -= amount;\n    }\n\n    int getBalance() {\n        return balance;\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m14_exceções_exception",
      "files": [
        "Conta.java",
        "SaldoInsuficienteException.java",
        "Ex08.java"
      ]
    }
  },
  {
    "id": "jp-resources",
    "module": "14 · Exceptions",
    "title": "Resource cleanup and try-with-resources",
    "level": "Intermediate",
    "minutes": 15,
    "explanation": "The source closes Scanner and BufferedReader resources. try-with-resources automatically closes an AutoCloseable resource even when an exception occurs.",
    "bullets": [
      "Use try (Resource r = ...) for automatically managed resources.",
      "finally is used when cleanup must be attempted after try/catch.",
      "Do not attempt to close a null resource."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "import java.util.Scanner;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        try (Scanner scanner = new Scanner(\"Java\")) {\n            System.out.println(scanner.nextLine());\n        } finally {\n            System.out.println(\"Finished\");\n        }\n    }\n}"
      }
    ],
    "task": "Use try-with-resources to read the text Spring Boot from a Scanner; print Finished in finally.",
    "starter": [
      {
        "name": "Main.java",
        "code": "import java.util.Scanner;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      }
    ],
    "expected": "Spring Boot\nFinished",
    "solution": [
      {
        "name": "Main.java",
        "code": "import java.util.Scanner;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        try (Scanner scanner = new Scanner(\"Spring Boot\")) {\n            System.out.println(scanner.nextLine());\n        } finally {\n            System.out.println(\"Finished\");\n        }\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m14_exceções_exception",
      "files": [
        "Ex05.java",
        "Ex06.java"
      ]
    }
  },
  {
    "id": "jp-reflection",
    "module": "15 · Reflection",
    "title": "Inspect class metadata with reflection",
    "level": "Advanced",
    "minutes": 15,
    "explanation": "Reflection lets Java inspect classes at runtime. The final source module uses a known class, creates an instance with its constructor and inspects declared fields. Frameworks use similar metadata concepts.",
    "bullets": [
      "Class<?> describes a type at runtime.",
      "getDeclaredFields returns fields declared on the class.",
      "Sort reflected names if output order matters."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "import java.lang.reflect.Field;\nimport java.util.Arrays;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        Arrays.stream(User.class.getDeclaredFields())\n            .map(Field::getName)\n            .sorted()\n            .forEach(System.out::println);\n    }\n}"
      },
      {
        "name": "User.java",
        "code": "public class User {\n\n    private String name;\n    private int age;\n}"
      }
    ],
    "task": "Create a Product class with private name and stock fields. Use reflection to print the field names sorted alphabetically.",
    "starter": [
      {
        "name": "Main.java",
        "code": "import java.lang.reflect.Field;\nimport java.util.Arrays;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "Product.java",
        "code": "// Define Product here."
      }
    ],
    "expected": "name\nstock",
    "solution": [
      {
        "name": "Main.java",
        "code": "import java.lang.reflect.Field;\nimport java.util.Arrays;\n\npublic class Main {\n\n    public static void main(String[] args) {\n        Arrays.stream(Product.class.getDeclaredFields())\n            .map(Field::getName)\n            .sorted()\n            .forEach(System.out::println);\n    }\n}"
      },
      {
        "name": "Product.java",
        "code": "public class Product {\n\n    private String name;\n    private int stock;\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m15_reflection",
      "files": [
        "MainUser1.java",
        "Usuario.java"
      ]
    }
  },
  {
    "id": "jp-annotation",
    "module": "15 · Reflection",
    "title": "Runtime annotations and selected methods",
    "level": "Advanced",
    "minutes": 15,
    "explanation": "The source defines a runtime method annotation and invokes only marked methods on a known class. This shows how metadata can guide framework behavior without executing every method.",
    "bullets": [
      "@Retention(RUNTIME) lets reflection see an annotation.",
      "@Target(METHOD) restricts where it can appear.",
      "Invoke only known, explicitly allowed methods; never invoke arbitrary user-selected methods."
    ],
    "example": [
      {
        "name": "Main.java",
        "code": "import java.lang.reflect.Method;\n\npublic class Main {\n\n    public static void main(String[] args) throws Exception {\n        User user = new User();\n        for (Method method : User.class.getDeclaredMethods()) {\n            if (method.isAnnotationPresent(Execute.class)) {\n                method.invoke(user);\n            }\n        }\n    }\n}"
      },
      {
        "name": "Execute.java",
        "code": "import java.lang.annotation.*;\n\n@Retention(RetentionPolicy.RUNTIME)\n@Target(ElementType.METHOD)\npublic @interface Execute {}"
      },
      {
        "name": "User.java",
        "code": "public class User {\n\n    @Execute\n    public void greet() {\n        System.out.println(\"Hello\");\n    }\n\n    public void hidden() {\n        System.out.println(\"Not selected\");\n    }\n}"
      }
    ],
    "task": "Define the Execute annotation and a Job class with one annotated method that prints Running job. Invoke only annotated methods.",
    "starter": [
      {
        "name": "Main.java",
        "code": "public class Main {\n\n    public static void main(String[] args) {\n        // Write your solution here.\n    }\n}"
      },
      {
        "name": "Execute.java",
        "code": "// Define Execute here."
      },
      {
        "name": "Job.java",
        "code": "// Define Job here."
      }
    ],
    "expected": "Running job",
    "solution": [
      {
        "name": "Main.java",
        "code": "import java.lang.reflect.Method;\n\npublic class Main {\n\n    public static void main(String[] args) throws Exception {\n        Job job = new Job();\n        for (Method method : Job.class.getDeclaredMethods()) {\n            if (method.isAnnotationPresent(Execute.class)) {\n                method.invoke(job);\n            }\n        }\n    }\n}"
      },
      {
        "name": "Execute.java",
        "code": "import java.lang.annotation.*;\n\n@Retention(RetentionPolicy.RUNTIME)\n@Target(ElementType.METHOD)\npublic @interface Execute {}"
      },
      {
        "name": "Job.java",
        "code": "public class Job {\n\n    @Execute\n    public void run() {\n        System.out.println(\"Running job\");\n    }\n\n    public void skip() {\n        System.out.println(\"Not selected\");\n    }\n}"
      }
    ],
    "kind": "practice",
    "origin": {
      "package": "m15_reflection",
      "files": [
        "Executar.java",
        "MainUser1.java"
      ]
    }
  }
];

import type {LessonExample} from './course-types';
import type {Locale} from './i18n';

type ExampleText = Pick<LessonExample,'title'|'explanation'>;
type ExtraExample = Pick<LessonExample,'id'|'files'|'expected'> & {text:Record<Locale,ExampleText>};
const main=(code:string)=>[{name:'Main.java',code}];

// Adapted from JavaPro's TiposPrimitivos.java, Wrapperclass.java and
// UnboxiEautoBoxing.java. Examples remain English in every locale.
export const extraExamples:Record<string,ExtraExample[]> = {
    'jp-types':[
        {
            id:'eight-primitives',
            files:main(`public class Main {

    public static void main(String[] args) {
        byte age = 20;
        short code = 1000;
        int quantity = 50000;
        long population = 1000000000L;
        float weight = 75.5F;
        double height = 1.76;
        char grade = 'A';
        boolean active = true;

        System.out.println(age);
        System.out.println(code);
        System.out.println(quantity);
        System.out.println(population);
        System.out.println(weight);
        System.out.println(height);
        System.out.println(grade);
        System.out.println(active);
    }
}`),
            expected:'20\n1000\n50000\n1000000000\n75.5\n1.76\nA\ntrue',
            text:{
                en:{title:'Example 2: All eight primitive types',explanation:"Each declaration has a type, a variable name and a value. byte and short are smaller whole-number types; int is the usual choice for quantities; long can hold much larger whole numbers (L marks a long literal). float represents decimal values with less precision than double; F marks a float literal. char stores one UTF-16 code unit, such as 'A'; single quotes are required. boolean stores true or false. The eight println statements show each value in the same order. Try changing one value, then run again."},
                fr:{title:'Exemple 2 : Les huit types primitifs',explanation:"Chaque déclaration contient un type, un nom de variable et une valeur. byte et short sont des types entiers de petite taille ; int est le choix habituel pour les quantités ; long accepte de plus grands entiers (L indique un littéral long). float représente des décimaux avec moins de précision que double ; F indique un littéral float. char stocke une unité UTF-16, comme 'A' ; les apostrophes sont obligatoires. boolean contient true ou false. Les huit instructions println affichent chaque valeur dans le même ordre. Modifiez une valeur puis relancez."},
                es:{title:'Ejemplo 2: Los ocho tipos primitivos',explanation:"Cada declaración tiene un tipo, un nombre de variable y un valor. byte y short son enteros pequeños; int es habitual para cantidades; long almacena enteros mucho mayores (L indica un literal long). float representa decimales con menos precisión que double; F indica un literal float. char almacena una unidad UTF-16, como 'A'; necesita comillas simples. boolean contiene true o false. Las ocho instrucciones println muestran cada valor en el mismo orden. Cambia un valor y vuelve a ejecutar."},
                it:{title:'Esempio 2: Tutti gli otto tipi primitivi',explanation:"Ogni dichiarazione ha un tipo, un nome di variabile e un valore. byte e short sono tipi interi più piccoli; int è la scelta comune per quantità; long contiene interi molto più grandi (L indica un letterale long). float rappresenta decimali con meno precisione di double; F indica un letterale float. char memorizza un'unità UTF-16, come 'A'; servono gli apici singoli. boolean contiene true o false. Le otto istruzioni println mostrano i valori nello stesso ordine. Cambia un valore e riesegui."},
                de:{title:'Beispiel 2: Alle acht primitiven Typen',explanation:"Jede Deklaration hat einen Typ, einen Variablennamen und einen Wert. byte und short sind kleinere Ganzzahltypen; int ist die übliche Wahl für Mengen; long kann viel größere ganze Zahlen speichern (L kennzeichnet ein long-Literal). float hat bei Dezimalwerten weniger Genauigkeit als double; F kennzeichnet ein float-Literal. char speichert eine UTF-16-Codeeinheit wie 'A'; einfache Anführungszeichen sind erforderlich. boolean enthält true oder false. Die acht println-Anweisungen zeigen die Werte in derselben Reihenfolge. Ändere einen Wert und führe das Programm erneut aus."},
                pt:{title:'Exemplo 2: Os oito tipos primitivos',explanation:"Cada declaração contém um tipo, nome da variável e valor. byte e short são tipos inteiros menores; int é a escolha comum para quantidades; long armazena inteiros muito maiores (L indica um literal long). float representa decimais com menos precisão que double; F indica um literal float. char guarda uma unidade UTF-16, como 'A'; é preciso usar aspas simples. boolean contém true ou false. As oito instruções println exibem os valores na mesma ordem. Altere um valor e execute novamente."}
            }
        },
        {
            id:'wrapper-pairs',
            files:main(`public class Main {

    public static void main(String[] args) {
        Byte age = 20;
        Short code = 1000;
        Integer quantity = 50000;
        Long population = 1000000000L;
        Float weight = 75.5F;
        Double height = 1.76;
        Character grade = 'A';
        Boolean active = true;
        String name = "Alex";

        System.out.println(age);
        System.out.println(code);
        System.out.println(quantity);
        System.out.println(population);
        System.out.println(weight);
        System.out.println(height);
        System.out.println(grade);
        System.out.println(active);
        System.out.println(name);
    }
}`),
            expected:'20\n1000\n50000\n1000000000\n75.5\n1.76\nA\ntrue\nAlex',
            text:{
                en:{title:'Example 3: The eight wrapper classes',explanation:"Compare these declarations with Example 2: byte → Byte, short → Short, int → Integer, long → Long, float → Float, double → Double, char → Character and boolean → Boolean. Each wrapper is a class that represents a primitive value as an object. Java boxes each literal automatically. The console shows the same values because println prints their text representations. String is also a class, but it represents text and is not a primitive or one of the eight wrappers. A collection such as List<Integer> uses Integer, not int; we will study collections later."},
                fr:{title:'Exemple 3 : Les huit classes enveloppes',explanation:"Comparez avec l’exemple 2 : byte → Byte, short → Short, int → Integer, long → Long, float → Float, double → Double, char → Character et boolean → Boolean. Chaque classe enveloppe représente une valeur primitive sous forme d’objet. Java convertit chaque littéral automatiquement. La console affiche les mêmes valeurs car println affiche leur représentation textuelle. String est aussi une classe, mais représente du texte et n’est ni un type primitif ni une des huit classes enveloppes. Une collection telle que List<Integer> utilise Integer, pas int ; nous étudierons les collections plus tard."},
                es:{title:'Ejemplo 3: Las ocho clases envoltorio',explanation:"Compara con el ejemplo 2: byte → Byte, short → Short, int → Integer, long → Long, float → Float, double → Double, char → Character y boolean → Boolean. Cada envoltorio representa un valor primitivo como objeto. Java convierte cada literal automáticamente. La consola muestra los mismos valores porque println imprime su representación textual. String también es una clase, pero representa texto y no es un primitivo ni uno de los ocho envoltorios. Una colección como List<Integer> usa Integer, no int; las colecciones se estudiarán más adelante."},
                it:{title:'Esempio 3: Le otto classi wrapper',explanation:"Confronta con l’esempio 2: byte → Byte, short → Short, int → Integer, long → Long, float → Float, double → Double, char → Character e boolean → Boolean. Ogni wrapper rappresenta un valore primitivo come oggetto. Java converte automaticamente ogni letterale. La console mostra gli stessi valori perché println ne stampa la rappresentazione testuale. String è una classe per il testo, ma non è un primitivo né una delle otto classi wrapper. Una collezione come List<Integer> usa Integer, non int; studieremo le collezioni più avanti."},
                de:{title:'Beispiel 3: Die acht Wrapper-Klassen',explanation:"Vergleiche mit Beispiel 2: byte → Byte, short → Short, int → Integer, long → Long, float → Float, double → Double, char → Character und boolean → Boolean. Ein Wrapper stellt einen primitiven Wert als Objekt dar. Java wandelt jedes Literal automatisch um. Die Konsole zeigt dieselben Werte, weil println ihre Textdarstellung ausgibt. String ist ebenfalls eine Klasse für Text, aber weder ein primitiver Typ noch einer der acht Wrapper. Eine Collection wie List<Integer> verwendet Integer statt int; Collections behandeln wir später."},
                pt:{title:'Exemplo 3: As oito classes wrapper',explanation:"Compare com o exemplo 2: byte → Byte, short → Short, int → Integer, long → Long, float → Float, double → Double, char → Character e boolean → Boolean. Cada wrapper representa um valor primitivo como objeto. Java converte cada literal automaticamente. O console exibe os mesmos valores porque println imprime sua representação textual. String também é uma classe, mas representa texto e não é um primitivo nem um dos oito wrappers. Uma coleção como List<Integer> usa Integer, não int; estudaremos coleções mais adiante."}
            }
        },
        {
            id:'boxing-null',
            files:main(`public class Main {

    public static void main(String[] args) {
        int age = 38;
        Integer boxed = Integer.valueOf(age);
        int unboxed = boxed.intValue();

        Integer unknownAge = null;

        System.out.println(boxed);
        System.out.println(unboxed);
        System.out.println(unknownAge);
    }
}`),
            expected:'38\n38\nnull',
            text:{
                en:{title:'Example 4: Boxing, unboxing and null',explanation:"Integer.valueOf(age) explicitly converts the primitive 38 into an Integer object. boxed.intValue() explicitly retrieves the int value from that object. These calls illustrate what autoboxing and unboxing do automatically in Example 1. unknownAge is null, meaning no object is assigned; its printed value is null. An int cannot store null. Never unbox unknownAge directly: doing so would cause a NullPointerException because there is no Integer object from which to retrieve a number. This matters when a database field can be missing."},
                fr:{title:'Exemple 4 : Boxing, unboxing et null',explanation:"Integer.valueOf(age) convertit explicitement le primitif 38 en objet Integer. boxed.intValue() récupère explicitement la valeur int de cet objet. Ces appels illustrent les conversions automatiques de l’exemple 1. unknownAge vaut null : aucun objet n’est affecté ; la valeur affichée est null. Un int ne peut pas contenir null. Ne convertissez jamais directement unknownAge en int : cela provoque une NullPointerException car aucun objet Integer ne contient de nombre. C’est important lorsqu’un champ de base de données peut être absent."},
                es:{title:'Ejemplo 4: Boxing, unboxing y null',explanation:"Integer.valueOf(age) convierte explícitamente el primitivo 38 en un objeto Integer. boxed.intValue() recupera explícitamente el valor int del objeto. Estas llamadas ilustran las conversiones automáticas del ejemplo 1. unknownAge es null: no tiene un objeto asignado y muestra null. Un int no puede almacenar null. No conviertas unknownAge directamente a int: produciría una NullPointerException porque no hay un objeto Integer del que obtener un número. Es importante cuando un campo de base de datos puede faltar."},
                it:{title:'Esempio 4: Boxing, unboxing e null',explanation:"Integer.valueOf(age) converte esplicitamente il primitivo 38 in un oggetto Integer. boxed.intValue() recupera esplicitamente il valore int dall'oggetto. Queste chiamate illustrano le conversioni automatiche dell’esempio 1. unknownAge è null: nessun oggetto è assegnato e la console stampa null. Un int non può contenere null. Non convertire direttamente unknownAge in int: genererebbe una NullPointerException perché non esiste un oggetto Integer da cui recuperare il numero. È importante quando un campo del database può mancare."},
                de:{title:'Beispiel 4: Boxing, Unboxing und null',explanation:"Integer.valueOf(age) wandelt den primitiven Wert 38 explizit in ein Integer-Objekt um. boxed.intValue() holt den int-Wert explizit aus dem Objekt. Diese Aufrufe veranschaulichen die automatischen Umwandlungen aus Beispiel 1. unknownAge ist null: Es wurde kein Objekt zugewiesen; ausgegeben wird null. int kann null nicht speichern. Wandle unknownAge nie direkt in int um: Das würde eine NullPointerException auslösen, da kein Integer-Objekt den Zahlenwert enthält. Das ist wichtig, wenn ein Datenbankfeld fehlen kann."},
                pt:{title:'Exemplo 4: Boxing, unboxing e null',explanation:"Integer.valueOf(age) converte explicitamente o primitivo 38 em um objeto Integer. boxed.intValue() recupera explicitamente o valor int desse objeto. Essas chamadas ilustram as conversões automáticas do exemplo 1. unknownAge é null: nenhum objeto foi atribuído e o console imprime null. Um int não pode guardar null. Nunca converta unknownAge diretamente para int: isso causaria uma NullPointerException, pois não há objeto Integer do qual recuperar um número. Isso importa quando um campo do banco pode estar ausente."}
            }
        }
    ],
    // Additional comparisons based on OperadorVar.java.
    'jp-var':[
        {
            id:'infer-from-values',
            files:main(`public class Main {

    public static void main(String[] args) {
        var age = 38;           // int
        var population = 38L;   // long
        var rate = 38F;         // float
        var average = 38.0;     // double
        var name = "Alex";      // String
        var active = true;      // boolean

        System.out.println(age);
        System.out.println(population);
        System.out.println(rate);
        System.out.println(average);
        System.out.println(name);
        System.out.println(active);
    }
}`),
            expected:'38\n38\n38.0\n38.0\nAlex\ntrue',
            text:{
                en:{title:'Example 2: Infer types from different values',explanation:'The compiler infers six different types from six initial expressions. Notice that 38 and 38L print the same digits, while 38F and 38.0 print the same decimal text. Console output alone does not tell you the type. The literal suffix or expression determines it. Comments show the inferred types. Change one initial literal and run again.'},
                fr:{title:'Exemple 2 : Déduire les types de différentes valeurs',explanation:'Le compilateur déduit six types à partir de six expressions initiales. 38 et 38L affichent les mêmes chiffres, tandis que 38F et 38.0 affichent le même texte décimal. La sortie console seule ne révèle pas le type. Le suffixe du littéral ou l’expression le détermine. Les commentaires indiquent les types déduits. Modifiez un littéral et relancez.'},
                es:{title:'Ejemplo 2: Inferir tipos de distintos valores',explanation:'El compilador infiere seis tipos a partir de seis expresiones iniciales. 38 y 38L imprimen los mismos dígitos, mientras que 38F y 38.0 imprimen el mismo texto decimal. La salida por sí sola no revela el tipo. El sufijo del literal o la expresión lo determina. Los comentarios muestran los tipos inferidos. Cambia un literal y vuelve a ejecutar.'},
                it:{title:'Esempio 2: Inferire tipi da valori diversi',explanation:'Il compilatore deduce sei tipi da sei espressioni iniziali. 38 e 38L stampano le stesse cifre, mentre 38F e 38.0 stampano lo stesso testo decimale. La sola console non rivela il tipo. Il suffisso del letterale o l’espressione lo determina. I commenti indicano i tipi dedotti. Cambia un letterale e riesegui.'},
                de:{title:'Beispiel 2: Typen aus unterschiedlichen Werten ableiten',explanation:'Der Compiler leitet sechs Typen aus sechs Anfangsausdrücken ab. 38 und 38L geben dieselben Ziffern aus, 38F und 38.0 denselben Dezimaltext. Die Konsolenausgabe allein verrät den Typ nicht. Das Literal-Suffix oder der Ausdruck bestimmt ihn. Die Kommentare zeigen die abgeleiteten Typen. Ändere ein Literal und führe das Programm erneut aus.'},
                pt:{title:'Exemplo 2: Inferir tipos de valores diferentes',explanation:'O compilador infere seis tipos a partir de seis expressões iniciais. 38 e 38L imprimem os mesmos dígitos, enquanto 38F e 38.0 imprimem o mesmo texto decimal. A saída do console sozinha não revela o tipo. O sufixo do literal ou a expressão determina o tipo. Os comentários mostram os tipos inferidos. Altere um literal e execute novamente.'}
            }
        },
        {
            id:'infer-wrapper',
            files:main(`public class Main {

    public static void main(String[] args) {
        var age = Integer.valueOf(38);
        var rate = Float.valueOf(38F);
        var average = Double.valueOf(38.0);

        System.out.println(age.getClass().getSimpleName());
        System.out.println(rate.getClass().getSimpleName());
        System.out.println(average.getClass().getSimpleName());
    }
}`),
            expected:'Integer\nFloat\nDouble',
            text:{
                en:{title:'Example 3: var can also infer objects',explanation:'Integer.valueOf returns an Integer object, so var age infers Integer, not int. Float.valueOf and Double.valueOf return wrapper objects too. getClass().getSimpleName() prints each object’s class name. These calls work because the variables hold objects. A primitive int does not have object methods. This example demonstrates that var depends on the actual initial expression.'},
                fr:{title:'Exemple 3 : var peut aussi déduire des objets',explanation:'Integer.valueOf renvoie un objet Integer, donc var age déduit Integer et non int. Float.valueOf et Double.valueOf renvoient également des objets enveloppes. getClass().getSimpleName() affiche le nom de la classe de chaque objet. Ces appels fonctionnent car les variables contiennent des objets. Un int primitif ne possède pas de méthodes d’objet. var dépend de l’expression initiale réelle.'},
                es:{title:'Ejemplo 3: var también puede inferir objetos',explanation:'Integer.valueOf devuelve un objeto Integer, por lo que var age infiere Integer y no int. Float.valueOf y Double.valueOf también devuelven objetos envoltorio. getClass().getSimpleName() imprime el nombre de la clase del objeto. Estas llamadas funcionan porque las variables contienen objetos. Un int primitivo no tiene métodos de objeto. var depende de la expresión inicial real.'},
                it:{title:'Esempio 3: var può inferire anche oggetti',explanation:'Integer.valueOf restituisce un oggetto Integer, quindi var age deduce Integer e non int. Float.valueOf e Double.valueOf restituiscono oggetti wrapper. getClass().getSimpleName() stampa il nome della classe di ogni oggetto. Queste chiamate funzionano perché le variabili contengono oggetti. Un int primitivo non ha metodi di oggetto. var dipende dall’espressione iniziale effettiva.'},
                de:{title:'Beispiel 3: var kann auch Objekte ableiten',explanation:'Integer.valueOf gibt ein Integer-Objekt zurück, daher leitet var age Integer statt int ab. Float.valueOf und Double.valueOf geben ebenfalls Wrapper-Objekte zurück. getClass().getSimpleName() gibt den Klassennamen des jeweiligen Objekts aus. Diese Aufrufe funktionieren, weil die Variablen Objekte enthalten. Ein primitives int hat keine Objektmethoden. var hängt vom tatsächlichen Anfangsausdruck ab.'},
                pt:{title:'Exemplo 3: var também pode inferir objetos',explanation:'Integer.valueOf retorna um objeto Integer, então var age infere Integer, não int. Float.valueOf e Double.valueOf também retornam objetos wrapper. getClass().getSimpleName() imprime o nome da classe de cada objeto. Essas chamadas funcionam porque as variáveis contêm objetos. Um int primitivo não tem métodos de objeto. var depende da expressão inicial real.'}
            }
        },
        {
            id:'fixed-type',
            files:main(`public class Main {

    public static void main(String[] args) {
        var quantity = 10;
        quantity = 20; // Valid: still an int

        // quantity = "twenty"; // Error: String is not int
        // var missing;         // Error: no initializer
        // var unknown = null;  // Error: cannot infer type

        System.out.println(quantity);
    }
}`),
            expected:'20',
            text:{
                en:{title:'Example 4: var does not change type',explanation:'Run this valid program first: quantity is inferred as int, reassigned to 20, and printed. The three invalid statements are comments. In the IDE, try removing the comment marks from one invalid statement at a time, run it, read the compiler error, then restore the comment. This shows that the compiler enforces the inferred type and requires an initial expression with a known type.'},
                fr:{title:'Exemple 4 : var ne change pas de type',explanation:'Exécutez d’abord ce programme valide : quantity est déduit comme int, reçoit 20 puis est affiché. Les trois instructions invalides sont commentées. Dans l’IDE, décommentez une instruction invalide à la fois, exécutez, lisez l’erreur de compilation puis restaurez le commentaire. Le compilateur impose le type déduit et exige une expression initiale dont le type est connu.'},
                es:{title:'Ejemplo 4: var no cambia de tipo',explanation:'Ejecuta primero este programa válido: quantity se infiere como int, recibe 20 y se imprime. Las tres instrucciones inválidas son comentarios. En el IDE, descomenta una instrucción inválida a la vez, ejecuta, lee el error de compilación y vuelve a comentarla. El compilador exige el tipo inferido y una expresión inicial de tipo conocido.'},
                it:{title:'Esempio 4: var non cambia tipo',explanation:'Esegui prima il programma valido: quantity è dedotto come int, riceve 20 e viene stampato. Le tre istruzioni non valide sono commentate. Nell’IDE togli il commento a una sola istruzione non valida per volta, esegui, leggi l’errore del compilatore e ripristina il commento. Il compilatore impone il tipo dedotto e richiede un’espressione iniziale di tipo noto.'},
                de:{title:'Beispiel 4: var ändert seinen Typ nicht',explanation:'Führe zuerst dieses gültige Programm aus: quantity wird als int abgeleitet, erhält 20 und wird ausgegeben. Die drei ungültigen Anweisungen sind auskommentiert. Entferne in der IDE jeweils die Kommentarzeichen einer ungültigen Anweisung, führe sie aus, lies den Compilerfehler und kommentiere sie wieder aus. Der Compiler erzwingt den abgeleiteten Typ und benötigt einen Anfangsausdruck mit bekanntem Typ.'},
                pt:{title:'Exemplo 4: var não muda de tipo',explanation:'Execute primeiro este programa válido: quantity é inferido como int, recebe 20 e é impresso. As três instruções inválidas estão comentadas. Na IDE, remova o comentário de uma instrução inválida por vez, execute, leia o erro de compilação e restaure o comentário. O compilador impõe o tipo inferido e exige uma expressão inicial de tipo conhecido.'}
            }
        }
    ]
};

export function examplesFor(lessonId:string,locale:Locale):LessonExample[]{
    return (extraExamples[lessonId]||[]).map(({text,...example})=>({...example,...text[locale]}));
}

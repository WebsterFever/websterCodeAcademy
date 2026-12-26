import {card, main, type ExpansionPack} from './types';

const project = (body:string, expected:string, classes:Record<string,string>, imports='') => ({
    ...main(body,expected,'',imports),
    files:[...main(body,expected,'',imports).files,...Object.entries(classes).map(([name,code])=>({name:name+'.java',code:code.trim()+'\n'}))]
});
const person = `public class Person {
    private String name;
    private int age;

    public Person(String name, int age) {
        this.name = name;
        setAge(age);
    }

    public String getName() { return name; }
    public int getAge() { return age; }

    public void setAge(int age) {
        if (age >= 0) this.age = age;
    }

    public void introduce() {
        System.out.println(name + ", " + age);
    }

    public void birthday() { age++; }

    public boolean isAdult() { return age >= 18; }
}`;
const people = (body:string,expected:string)=>project(body,expected,{Person:person});
const account = `public class BankAccount {
    private final String owner;
    private int balance;
    public BankAccount(String owner) {
        if (owner == null || owner.isBlank()) throw new IllegalArgumentException("Owner required");
        this.owner = owner;
    }
    public String getOwner() { return owner; }
    public int getBalance() { return balance; }
    public boolean deposit(int cents) {
        if (cents <= 0 || cents > Integer.MAX_VALUE - balance) return false;
        balance += cents;
        return true;
    }
    public boolean withdraw(int cents) {
        if (cents <= 0 || cents > balance) return false;
        balance -= cents;
        return true;
    }
}`;
const bank=(body:string,expected:string)=>project(body,expected,{BankAccount:account});
const parentPerson=`public class Person {
    private final String name;
    public Person(String name) { this.name = name; }
    public String getName() { return name; }
    public void introduce() { System.out.println("Person: " + name); }
}`;
const employee=`public class Employee extends Person {
    private final int salaryCents;
    public Employee(String name, int salaryCents) {
        super(name);
        this.salaryCents = salaryCents;
    }
    public int getSalaryCents() { return salaryCents; }
    public void work() { System.out.println(getName() + " works"); }
}`;
const manager=`public class Manager extends Employee {
    private final int teamSize;
    public Manager(String name, int salaryCents, int teamSize) {
        super(name, salaryCents);
        this.teamSize = teamSize;
    }
    public int getTeamSize() { return teamSize; }
}`;
const employees=(body:string,expected:string)=>project(body,expected,{Person:parentPerson,Employee:employee,Manager:manager});
const notification=`public class Notification {
    public void send() { System.out.println("Notification"); }
}`;
const email=`public class EmailNotification extends Notification {
    @Override
    public void send() { System.out.println("Email simulated"); }
}`;
const sms=`public class SmsNotification extends Notification {
    @Override
    public void send() { System.out.println("SMS simulated"); }
}`;
const notify=(body:string,expected:string)=>project(body,expected,{Notification:notification,EmailNotification:email,SmsNotification:sms});
const payment=`public abstract class Payment {
    private final int cents;
    public Payment(int cents) {
        if (cents <= 0) throw new IllegalArgumentException("Amount must be positive");
        this.cents = cents;
    }
    public int getCents() { return cents; }
    public abstract void pay();
    public void receipt() { System.out.println("Receipt: " + cents); }
}`;
const pix=`public class Pix extends Payment {
    public Pix(int cents) { super(cents); }
    @Override
    public void pay() { System.out.println("Pix simulated: " + getCents()); }
}`;
const cardPayment=`public class Card extends Payment {
    public Card(int cents) { super(cents); }
    @Override
    public void pay() { System.out.println("Card simulated: " + getCents()); }
}`;
const payments=(body:string,expected:string)=>project(body,expected,{Payment:payment,Pix:pix,Card:cardPayment});
const workflow=`public abstract class Payment {
    public final void execute(int cents) {
        if (cents <= 0) {
            System.out.println("Invalid amount");
            return;
        }
        if (!pay(cents)) {
            System.out.println("Declined");
            return;
        }
        System.out.println("Receipt: " + cents);
    }
    protected abstract boolean pay(int cents);
}`;
const simulatedPix=`public class Pix extends Payment {
    @Override
    protected boolean pay(int cents) {
        System.out.println("Pix simulated: " + cents);
        return true;
    }
}`;
const simulatedCard=`public class Card extends Payment {
    private final int availableCents;
    public Card(int availableCents) { this.availableCents = availableCents; }
    @Override
    protected boolean pay(int cents) {
        if (cents > availableCents) return false;
        System.out.println("Card simulated: " + cents);
        return true;
    }
}`;
const workflows=(body:string,expected:string)=>project(body,expected,{Payment:workflow,Pix:simulatedPix,Card:simulatedCard});

export default {
'jp-objects':[
card([
'Entry point and responsibility: Java starts at main(), which calls PersonExample.run(). Separate the demonstration from the model so that each class has a clear job; the output is Person example.',
'Point d’entrée et responsabilité : Java commence par main(), qui appelle PersonExample.run(). Séparer la démonstration du modèle donne un rôle clair à chaque classe ; la sortie est Person example.',
'Punto de entrada y responsabilidad: Java empieza en main(), que llama a PersonExample.run(). Separar la demostración del modelo asigna una tarea clara a cada clase; la salida es Person example.',
'Punto di ingresso e responsabilità: Java parte da main(), che chiama PersonExample.run(). Separare la dimostrazione dal modello assegna un ruolo chiaro a ogni classe; l’output è Person example.',
'Einstiegspunkt und Verantwortung: Java startet in main(), das PersonExample.run() aufruft. Trenne Demonstration und Modell, damit jede Klasse eine klare Aufgabe hat; die Ausgabe ist Person example.',
'Ponto de entrada e responsabilidade: Java começa em main(), que chama PersonExample.run(). Separar a demonstração do modelo dá uma função clara a cada classe; a saída é Person example.'
],0),
card([
'State and behavior: Person stores its private name; its constructor initializes the object and setName() changes the name through a method. introduce() reads the updated state, so Alex is printed instead of Maya.',
'État et comportement : Person conserve son nom privé ; le constructeur initialise l’objet et setName() modifie le nom via une méthode. introduce() lit l’état modifié et affiche Alex au lieu de Maya.',
'Estado y comportamiento: Person guarda su nombre privado; el constructor inicializa el objeto y setName() cambia el nombre mediante un método. introduce() lee el estado actualizado e imprime Alex en lugar de Maya.',
'Stato e comportamento: Person conserva il nome privato; il costruttore inizializza l’oggetto e setName() modifica il nome tramite un metodo. introduce() legge lo stato aggiornato e stampa Alex invece di Maya.',
'Zustand und Verhalten: Person speichert den privaten Namen; der Konstruktor initialisiert das Objekt und setName() ändert den Namen über eine Methode. introduce() liest den neuen Zustand und zeigt Alex statt Maya an.',
'Estado e comportamento: Person guarda seu nome privado; o construtor inicializa o objeto e setName() altera o nome por um método. introduce() lê o estado atualizado e imprime Alex em vez de Maya.'
],1),
card([
'Class files: Each public top-level class has its own .java file with the same name. Main creates a Person and invokes introduce(), which prints Hello; click Person.java to locate the behavior.',
'Fichiers de classe : chaque classe publique de premier niveau a son propre fichier .java du même nom. Main crée une Person et appelle introduce(), qui affiche Hello ; ouvrez Person.java pour trouver ce comportement.',
'Archivos de clase: Cada clase pública de nivel superior tiene su propio archivo .java con el mismo nombre. Main crea Person e invoca introduce(), que imprime Hello; abre Person.java para localizar el comportamiento.',
'File di classe: ogni classe pubblica di primo livello ha un file .java con lo stesso nome. Main crea Person e invoca introduce(), che stampa Hello; apri Person.java per trovare il comportamento.',
'Klassendateien: Jede öffentliche Top-Level-Klasse hat eine eigene .java-Datei mit demselben Namen. Main erzeugt Person und ruft introduce() auf, das Hello ausgibt; öffne Person.java, um das Verhalten zu sehen.',
'Arquivos de classe: cada classe pública de nível superior tem seu arquivo .java com o mesmo nome. Main cria Person e chama introduce(), que imprime Hello; abra Person.java para localizar o comportamento.'
],2),
card([
'Class versus object: A class is a blueprint; new Person(...) creates a separate object with its own name and age. Calling the same method on two objects produces different output because their data differs.',
'Classe et objet : une classe est un modèle ; new Person(...) crée un objet distinct avec son propre nom et son âge. La même méthode sur deux objets produit des sorties différentes car leurs données diffèrent.',
'Clase y objeto: Una clase es un molde; new Person(...) crea un objeto independiente con su nombre y edad. El mismo método en dos objetos produce salidas distintas porque sus datos difieren.',
'Classe e oggetto: una classe è un modello; new Person(...) crea un oggetto separato con nome ed età propri. Lo stesso metodo su due oggetti produce risultati diversi perché i dati sono diversi.',
'Klasse und Objekt: Eine Klasse ist ein Bauplan; new Person(...) erzeugt ein eigenes Objekt mit Name und Alter. Dieselbe Methode liefert bei zwei Objekten unterschiedliche Ausgaben, weil ihre Daten verschieden sind.',
'Classe e objeto: uma classe é um molde; new Person(...) cria um objeto separado com nome e idade próprios. O mesmo método em dois objetos produz saídas diferentes porque os dados são diferentes.'
],people('Person first = new Person("Maya", 25);\nPerson second = new Person("Luis", 30);\nfirst.introduce();\nsecond.introduce();','Maya, 25\nLuis, 30')),
card([
'Constructor and this: new Person("Maya", 25) invokes Person(String name, int age) once. this.name identifies the field of the current object, not the parameter with the same name; getName() returns Maya.',
'Constructeur et this : new Person("Maya", 25) appelle Person(String name, int age) une fois. this.name désigne le champ de l’objet courant, non le paramètre homonyme ; getName() renvoie Maya.',
'Constructor y this: new Person("Maya", 25) invoca Person(String name, int age) una vez. this.name identifica el campo del objeto actual, no el parámetro homónimo; getName() devuelve Maya.',
'Costruttore e this: new Person("Maya", 25) invoca Person(String name, int age) una volta. this.name identifica il campo dell’oggetto corrente, non il parametro omonimo; getName() restituisce Maya.',
'Konstruktor und this: new Person("Maya", 25) ruft Person(String name, int age) einmal auf. this.name bezeichnet das Feld des aktuellen Objekts statt des gleichnamigen Parameters; getName() liefert Maya.',
'Construtor e this: new Person("Maya", 25) chama Person(String name, int age) uma vez. this.name identifica o campo do objeto atual, não o parâmetro de mesmo nome; getName() retorna Maya.'
],people('Person person = new Person("Maya", 25);\nSystem.out.println(person.getName());','Maya')),
card([
'Getters: private prevents most outside code from directly accessing age; getAge() exposes its value without exposing how it is stored. System.out.println accepts the returned int and prints 25.',
'Accesseurs : private empêche normalement le code extérieur d’accéder directement à age ; getAge() expose sa valeur sans exposer son stockage. System.out.println reçoit l’int renvoyé et affiche 25.',
'Getters: private impide normalmente que el código externo acceda directamente a age; getAge() expone su valor sin exponer cómo se guarda. System.out.println recibe el int devuelto e imprime 25.',
'Getter: private impedisce normalmente al codice esterno di accedere direttamente ad age; getAge() espone il valore senza esporre come è memorizzato. System.out.println riceve l’int restituito e stampa 25.',
'Getter: private verhindert normalerweise den direkten Zugriff von außen auf age; getAge() gibt den Wert zurück, ohne seine Speicherung offenzulegen. System.out.println nimmt den int-Rückgabewert entgegen und zeigt 25.',
'Getters: private impede normalmente o acesso direto externo a age; getAge() expõe o valor sem expor como é armazenado. System.out.println recebe o int retornado e imprime 25.'
],people('Person person = new Person("Maya", 25);\nSystem.out.println(person.getAge());','25')),
card([
'Validated setter: setAge() only accepts nonnegative integers. Calling setAge(-4) leaves the previous age untouched; a valid setAge(26) changes the state, so you see 25 then 26.',
'Mutateur validé : setAge() accepte seulement les entiers non négatifs. setAge(-4) conserve l’âge ; setAge(26) modifie l’état, donc vous voyez 25 puis 26.',
'Setter validado: setAge() solo acepta enteros no negativos. setAge(-4) conserva la edad previa; setAge(26) cambia el estado, así que ves 25 y luego 26.',
'Setter con validazione: setAge() accetta solo interi non negativi. setAge(-4) conserva l’età precedente; setAge(26) cambia lo stato, quindi vedi 25 e poi 26.',
'Validierter Setter: setAge() akzeptiert nur nichtnegative Ganzzahlen. setAge(-4) lässt das Alter unverändert; setAge(26) ändert den Zustand, daher erscheinen 25 und 26.',
'Setter validado: setAge() aceita somente inteiros não negativos. setAge(-4) mantém a idade anterior; setAge(26) altera o estado, então você vê 25 e depois 26.'
],people('Person person = new Person("Maya", 25);\nperson.setAge(-4);\nSystem.out.println(person.getAge());\nperson.setAge(26);\nSystem.out.println(person.getAge());','25\n26')),
card([
'Instance method: birthday() increments the age of the receiving object only. Two calls add two years; the object remembers the result between method calls, printing 27.',
'Méthode d’instance : birthday() augmente uniquement l’âge de l’objet receveur. Deux appels ajoutent deux ans ; l’objet conserve le résultat entre les appels et affiche 27.',
'Método de instancia: birthday() incrementa solo la edad del objeto receptor. Dos llamadas añaden dos años; el objeto conserva el resultado entre llamadas e imprime 27.',
'Metodo d’istanza: birthday() aumenta solo l’età dell’oggetto ricevente. Due chiamate aggiungono due anni; l’oggetto conserva il risultato tra le chiamate e stampa 27.',
'Instanzmethode: birthday() erhöht nur das Alter des empfangenden Objekts. Zwei Aufrufe addieren zwei Jahre; das Objekt speichert das Ergebnis zwischen den Aufrufen und zeigt 27.',
'Método de instância: birthday() incrementa apenas a idade do objeto receptor. Duas chamadas somam dois anos; o objeto mantém o resultado entre as chamadas e imprime 27.'
],people('Person person = new Person("Maya", 25);\nperson.birthday();\nperson.birthday();\nSystem.out.println(person.getAge());','27')),
card([
'Return value and decision: isAdult() returns a boolean instead of printing anything. A caller can use the result in an if statement; a 17-year-old is Minor and becomes Adult after birthday().',
'Valeur de retour et décision : isAdult() renvoie un boolean sans rien afficher. L’appelant peut utiliser ce résultat dans un if ; une personne de 17 ans est Minor et devient Adult après birthday().',
'Valor de retorno y decisión: isAdult() devuelve un boolean sin imprimir. El llamador puede usar el resultado en un if; una persona de 17 años es Minor y pasa a Adult después de birthday().',
'Valore restituito e decisione: isAdult() restituisce un boolean senza stampare. Il chiamante può usare il risultato in un if; a 17 anni è Minor e dopo birthday() diventa Adult.',
'Rückgabewert und Entscheidung: isAdult() liefert einen boolean, ohne etwas auszugeben. Ein Aufrufer kann das Ergebnis in if nutzen; mit 17 Jahren ist die Person Minor und nach birthday() Adult.',
'Valor de retorno e decisão: isAdult() retorna um boolean sem imprimir. O chamador pode usar o resultado em um if; uma pessoa de 17 anos é Minor e torna-se Adult após birthday().'
],people('Person person = new Person("Maya", 17);\nif (person.isAdult()) System.out.println("Adult");\nelse System.out.println("Minor");\nperson.birthday();\nif (person.isAdult()) System.out.println("Adult");','Minor\nAdult')),
card([
'Overloaded constructors: Two constructors may share the class name if their parameter lists differ. Person(String name) delegates to the fuller constructor with this(name, 0), avoiding duplicated initialization logic.',
'Constructeurs surchargés : deux constructeurs peuvent partager le nom de classe si leurs paramètres diffèrent. Person(String name) délègue au constructeur complet avec this(name, 0), évitant une initialisation dupliquée.',
'Constructores sobrecargados: Dos constructores comparten el nombre de clase si sus parámetros difieren. Person(String name) delega al constructor completo con this(name, 0), evitando duplicar la inicialización.',
'Costruttori sovraccaricati: due costruttori possono condividere il nome della classe se i parametri differiscono. Person(String name) delega al costruttore completo con this(name, 0), evitando inizializzazione duplicata.',
'Überladene Konstruktoren: Zwei Konstruktoren können denselben Klassennamen haben, wenn ihre Parameterlisten verschieden sind. Person(String name) delegiert mit this(name, 0) an den vollständigen Konstruktor, um Initialisierung nicht zu duplizieren.',
'Construtores sobrecarregados: dois construtores podem compartilhar o nome da classe se os parâmetros forem diferentes. Person(String name) delega ao construtor completo com this(name, 0), evitando inicialização duplicada.'
],project('Person person = new Person("Lina");\nSystem.out.println(person.describe());\nSystem.out.println(new Person("Luis", 30).describe());','Lina, 0\nLuis, 30',{Person:`public class Person {
    private final String name;
    private final int age;
    public Person(String name) { this(name, 0); }
    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
    public String describe() { return name + ", " + age; }
}`})),
card([
'Static versus instance: A static method belongs to the class and is called with the class name; an instance method belongs to a particular object. Date-free calculations like totalMinutes need no personal state, while introduce() reads a specific Person.',
'Statique et instance : une méthode static appartient à la classe et s’appelle avec son nom ; une méthode d’instance appartient à un objet précis. totalMinutes ne dépend d’aucun état personnel, tandis que introduce() lit une Person particulière.',
'Estático e instancia: Un método static pertenece a la clase y se llama con su nombre; un método de instancia pertenece a un objeto concreto. totalMinutes no necesita estado personal, mientras introduce() lee una Person específica.',
'Statico e istanza: un metodo static appartiene alla classe e si chiama con il nome della classe; un metodo d’istanza appartiene a un oggetto specifico. totalMinutes non richiede stato personale, mentre introduce() legge una Person particolare.',
'Statisch und Instanz: Eine static-Methode gehört zur Klasse und wird über den Klassennamen aufgerufen; eine Instanzmethode gehört zu einem bestimmten Objekt. totalMinutes benötigt keinen persönlichen Zustand, introduce() liest dagegen eine konkrete Person.',
'Estático e instância: um método static pertence à classe e é chamado pelo nome dela; um método de instância pertence a um objeto específico. totalMinutes não precisa de estado pessoal, enquanto introduce() lê uma Person específica.'
],project('System.out.println(Person.totalMinutes(2));\nPerson person = new Person("Maya");\nperson.introduce();','120\nMaya',{Person:`public class Person {
    private final String name;
    public Person(String name) { this.name = name; }
    public static int totalMinutes(int hours) { return hours * 60; }
    public void introduce() { System.out.println(name); }
}`})),
card([
'Composition: A Team holds a Person as a field, rather than extending Person. This models a has-a relationship; team.showLeader() delegates to the leader’s introduce() and prints Maya, 25.',
'Composition : Team contient une Person dans un champ au lieu d’hériter de Person. Cela modélise une relation de possession ; team.showLeader() délègue à introduce() du responsable et affiche Maya, 25.',
'Composición: Team contiene una Person como campo en lugar de extender Person. Modela una relación de pertenencia; team.showLeader() delega en introduce() del líder e imprime Maya, 25.',
'Composizione: Team contiene una Person come campo invece di estenderla. Modella una relazione di possesso; team.showLeader() delega a introduce() del responsabile e stampa Maya, 25.',
'Komposition: Team enthält eine Person als Feld, statt Person zu erweitern. Das modelliert eine Hat-ein-Beziehung; team.showLeader() delegiert an introduce() des Leiters und zeigt Maya, 25.',
'Composição: Team contém uma Person como campo em vez de estender Person. Modela uma relação de pertencimento; team.showLeader() delega para introduce() do líder e imprime Maya, 25.'
],project('Person leader = new Person("Maya", 25);\nTeam team = new Team(leader);\nteam.showLeader();','Maya, 25',{Person:person,Team:`public class Team {
    private final Person leader;
    public Team(Person leader) { this.leader = leader; }
    public void showLeader() { leader.introduce(); }
}`}))
],
'jp-account':[
card([
'Encapsulation: The private balance cannot be set from outside BankAccount; deposit() is its controlled entry point. Depositing positive 500 cents updates the internal field, and getBalance() prints 500.',
'Encapsulation : le solde private ne peut être fixé hors de BankAccount ; deposit() est son point d’entrée contrôlé. Le dépôt de 500 centimes modifie le champ interne et getBalance() affiche 500.',
'Encapsulación: El saldo private no puede asignarse desde fuera de BankAccount; deposit() es la entrada controlada. Depositar 500 centavos modifica el campo interno y getBalance() imprime 500.',
'Incapsulamento: il saldo private non è assegnabile dall’esterno di BankAccount; deposit() è il punto di accesso controllato. Depositare 500 centesimi modifica il campo interno e getBalance() stampa 500.',
'Kapselung: Der private Kontostand ist außerhalb von BankAccount nicht direkt setzbar; deposit() ist der kontrollierte Zugang. Das Einzahlen von 500 Cent ändert das interne Feld, getBalance() zeigt 500.',
'Encapsulamento: o saldo private não pode ser definido externamente à BankAccount; deposit() é a entrada controlada. Depositar 500 centavos altera o campo interno e getBalance() imprime 500.'
],0),
card([
'Separate utilities: BankAccountExample calls DateUtil.formatDate() with a fixed LocalDate. The static utility formats the same date as 15/01/2026; keeping formatting separate avoids cluttering the account model.',
'Utilitaires séparés : BankAccountExample appelle DateUtil.formatDate() avec un LocalDate fixe. L’utilitaire static produit 15/01/2026 ; séparer le formatage évite d’encombrer le modèle de compte.',
'Utilidades separadas: BankAccountExample llama DateUtil.formatDate() con un LocalDate fijo. La utilidad estática produce 15/01/2026; separar el formato evita recargar el modelo de cuenta.',
'Utilità separate: BankAccountExample chiama DateUtil.formatDate() con un LocalDate fisso. L’utilità statica produce 15/01/2026; separare la formattazione evita di appesantire il modello del conto.',
'Getrennte Hilfsklassen: BankAccountExample ruft DateUtil.formatDate() mit einem festen LocalDate auf. Die statische Hilfsmethode liefert 15/01/2026; so bleibt das Kontomodell übersichtlich.',
'Utilitários separados: BankAccountExample chama DateUtil.formatDate() com LocalDate fixo. O utilitário static gera 15/01/2026; separar formatação evita sobrecarregar o modelo da conta.'
],1),
card([
'Integer cents: Represent 10.00 as 1000 cents to avoid the approximation of double arithmetic. Adding 250 cents and subtracting 100 cents gives 1150 (11.50); this is only a console simulation.',
'Centimes entiers : représenter 10,00 par 1000 centimes évite l’approximation de double. Ajouter 250 puis retirer 100 donne 1150 (11,50) ; c’est une simulation console.',
'Centavos enteros: Representar 10,00 como 1000 centavos evita la aproximación de double. Sumar 250 y restar 100 da 1150 (11,50); solo es una simulación de consola.',
'Centesimi interi: rappresentare 10,00 come 1000 centesimi evita l’approssimazione di double. Aggiungere 250 e sottrarre 100 dà 1150 (11,50); è solo una simulazione da console.',
'Ganze Cent: 10,00 als 1000 Cent darstellen, um die Ungenauigkeit von double zu vermeiden. Plus 250 und minus 100 ergibt 1150 (11,50); dies ist nur eine Konsolensimulation.',
'Centavos inteiros: representar 10,00 como 1000 centavos evita a aproximação de double. Somar 250 e subtrair 100 resulta em 1150 (11,50); é apenas uma simulação no console.'
],2),
card([
'Required identity: The constructor checks whether owner is blank or null before creating the account. A valid owner is saved and getOwner() prints Maya; invalid names cannot construct a valid account.',
'Identité requise : le constructeur vérifie si owner est vide ou null avant de créer le compte. Le nom valide est enregistré et getOwner() affiche Maya ; les noms invalides ne créent pas de compte valide.',
'Identidad requerida: El constructor comprueba si owner está vacío o es null antes de crear la cuenta. El nombre válido se guarda y getOwner() imprime Maya; los nombres inválidos no crean una cuenta válida.',
'Identità obbligatoria: il costruttore controlla se owner è vuoto o null prima di creare il conto. Il nome valido viene salvato e getOwner() stampa Maya; i nomi non validi non creano un conto valido.',
'Pflichtidentität: Der Konstruktor prüft owner vor der Kontoerstellung auf Leerheit oder null. Der gültige Name wird gespeichert und getOwner() zeigt Maya; ungültige Namen erzeugen kein gültiges Konto.',
'Identidade obrigatória: o construtor verifica se owner está vazio ou null antes de criar a conta. O nome válido é salvo e getOwner() imprime Maya; nomes inválidos não criam contas válidas.'
],bank('BankAccount account = new BankAccount("Maya");\nSystem.out.println(account.getOwner());\ntry { new BankAccount(" "); } catch (IllegalArgumentException error) { System.out.println(error.getMessage()); }','Maya\nOwner required')),
card([
'Read-only owner: The final field is assigned exactly once inside the constructor; there is no setOwner() method. You may still perform transactions, because final protects owner, not the whole object.',
'Propriétaire en lecture seule : le champ final est affecté une seule fois dans le constructeur ; aucun setOwner() n’existe. Les opérations restent possibles, car final protège owner, pas l’objet entier.',
'Propietario de solo lectura: El campo final se asigna una vez en el constructor; no hay setOwner(). Aún puedes realizar operaciones porque final protege owner, no todo el objeto.',
'Intestatario in sola lettura: il campo final è assegnato una volta nel costruttore; non esiste setOwner(). Puoi comunque effettuare operazioni, perché final protegge owner, non l’intero oggetto.',
'Unveränderlicher Inhaber: Das final-Feld wird im Konstruktor genau einmal gesetzt; setOwner() existiert nicht. Transaktionen sind weiterhin möglich, weil final nur owner schützt, nicht das ganze Objekt.',
'Titular somente leitura: o campo final é atribuído uma vez no construtor; não há setOwner(). Ainda é possível realizar operações, pois final protege owner, não o objeto inteiro.'
],bank('BankAccount account = new BankAccount("Luis");\naccount.deposit(1200);\nSystem.out.println(account.getOwner() + ": " + account.getBalance());','Luis: 1200')),
card([
'Reject invalid deposits: A boolean return tells the caller whether the operation succeeded. Deposits of 0 or negative cents return false and leave the original 1000-cent balance unchanged.',
'Refuser les dépôts invalides : le retour boolean indique si l’opération a réussi. Les dépôts de 0 ou négatifs renvoient false et laissent le solde initial de 1000 centimes inchangé.',
'Rechazar depósitos inválidos: Un retorno boolean indica si la operación tuvo éxito. Los depósitos de 0 o negativos devuelven false y conservan el saldo inicial de 1000 centavos.',
'Rifiutare depositi non validi: il valore boolean indica se l’operazione è riuscita. I depositi di 0 o negativi restituiscono false e mantengono il saldo iniziale di 1000 centesimi.',
'Ungültige Einzahlungen ablehnen: Ein boolean-Rückgabewert signalisiert Erfolg. Einzahlungen von 0 oder negativen Werten geben false zurück und lassen den ursprünglichen Stand von 1000 Cent unverändert.',
'Rejeitar depósitos inválidos: o retorno boolean informa se a operação funcionou. Depósitos de 0 ou negativos retornam false e mantêm o saldo original de 1000 centavos.'
],bank('BankAccount account = new BankAccount("Maya");\naccount.deposit(1000);\nSystem.out.println(account.deposit(0));\nSystem.out.println(account.deposit(-50));\nSystem.out.println(account.getBalance());','false\nfalse\n1000')),
card([
'Withdraw with a guard: withdraw() checks that the amount is positive and does not exceed balance. With 1000 available, withdrawing 300 succeeds and leaves 700; the operation updates only valid state.',
'Retrait avec garde : withdraw() vérifie que le montant est positif et ne dépasse pas balance. Avec 1000 disponibles, retirer 300 réussit et laisse 700 ; seul un état valide est modifié.',
'Retiro con guarda: withdraw() comprueba que el monto sea positivo y no supere balance. Con 1000 disponibles, retirar 300 funciona y deja 700; la operación solo modifica un estado válido.',
'Prelievo con guardia: withdraw() verifica che l’importo sia positivo e non superi balance. Con 1000 disponibili, prelevare 300 riesce e lascia 700; modifica solo uno stato valido.',
'Abhebung mit Schutzbedingung: withdraw() prüft, dass der Betrag positiv ist und balance nicht übersteigt. Bei 1000 Cent gelingt die Abhebung von 300 und lässt 700; nur gültiger Zustand wird verändert.',
'Saque com guarda: withdraw() verifica se o valor é positivo e não supera balance. Com 1000 disponíveis, sacar 300 funciona e deixa 700; só altera um estado válido.'
],bank('BankAccount account = new BankAccount("Maya");\naccount.deposit(1000);\nSystem.out.println(account.withdraw(300));\nSystem.out.println(account.getBalance());','true\n700')),
card([
'Insufficient funds and boundary: withdrawing 1001 from 1000 fails, while withdrawing the exact balance succeeds. Testing both sides of the <= condition helps catch off-by-one errors.',
'Fonds insuffisants et limite : retirer 1001 sur 1000 échoue, alors que retirer exactement le solde réussit. Tester les deux côtés de <= aide à détecter les erreurs de limite.',
'Fondos insuficientes y límite: Retirar 1001 de 1000 falla, mientras retirar el saldo exacto funciona. Probar ambos lados de <= ayuda a detectar errores de límite.',
'Fondi insufficienti e limite: prelevare 1001 da 1000 fallisce, mentre prelevare il saldo esatto riesce. Testare entrambi i lati di <= aiuta a trovare errori di confine.',
'Fehlende Deckung und Grenze: 1001 von 1000 abzuheben scheitert, der exakte Kontostand kann dagegen abgehoben werden. Beide Seiten von <= zu testen hilft bei Grenzfehlern.',
'Saldo insuficiente e limite: sacar 1001 de 1000 falha, enquanto sacar o saldo exato funciona. Testar os dois lados de <= ajuda a encontrar erros de limite.'
],bank('BankAccount account = new BankAccount("Maya");\naccount.deposit(1000);\nSystem.out.println(account.withdraw(1001));\nSystem.out.println(account.getBalance());\nSystem.out.println(account.withdraw(1000));\nSystem.out.println(account.getBalance());','false\n1000\ntrue\n0')),
card([
'Independent balances: BankAccount instances do not share their ordinary balance fields. Depositing into Maya’s account does not affect Luis’s; independent state prevents accidental cross-account updates.',
'Soldes indépendants : les instances BankAccount ne partagent pas leurs champs balance ordinaires. Un dépôt sur le compte de Maya n’affecte pas Luis ; l’état indépendant évite les modifications croisées.',
'Saldos independientes: Las instancias BankAccount no comparten sus campos balance ordinarios. Depositar en la cuenta de Maya no afecta a Luis; el estado independiente evita cambios cruzados.',
'Saldi indipendenti: le istanze BankAccount non condividono i campi balance ordinari. Un deposito sul conto di Maya non modifica quello di Luis; lo stato indipendente evita modifiche incrociate.',
'Unabhängige Kontostände: BankAccount-Instanzen teilen ihre normalen balance-Felder nicht. Die Einzahlung bei Maya betrifft Luis nicht; unabhängiger Zustand verhindert unbeabsichtigte Kontoänderungen.',
'Saldos independentes: instâncias BankAccount não compartilham seus campos balance comuns. Depositar na conta de Maya não afeta Luis; estado independente evita alterações cruzadas.'
],bank('BankAccount first = new BankAccount("Maya");\nBankAccount second = new BankAccount("Luis");\nfirst.deposit(2500);\nSystem.out.println(first.getBalance());\nSystem.out.println(second.getBalance());','2500\n0')),
card([
'Integer overflow: An int has a maximum value; adding beyond it could wrap to a negative value. The deposit() guard checks available numeric capacity first, so a second deposit fails safely.',
'Dépassement entier : int a une valeur maximale ; la dépasser peut faire apparaître une valeur négative. La garde de deposit() vérifie d’abord la capacité numérique restante ; un second dépôt échoue sans dommage.',
'Desbordamiento entero: int tiene un valor máximo; superarlo puede producir un negativo. La guarda de deposit() comprueba primero la capacidad numérica disponible, así que el segundo depósito falla de forma segura.',
'Overflow di interi: int ha un valore massimo; superarlo può produrre un negativo. La guardia di deposit() verifica prima la capacità numerica disponibile, quindi il secondo deposito fallisce in sicurezza.',
'Ganzzahlüberlauf: int hat eine Obergrenze; eine Addition darüber kann negative Werte erzeugen. Die deposit()-Bedingung prüft zuerst den verbleibenden Zahlenbereich, sodass die zweite Einzahlung sicher fehlschlägt.',
'Estouro de inteiro: int tem valor máximo; ultrapassá-lo pode gerar um negativo. A guarda de deposit() verifica primeiro a capacidade numérica disponível, então o segundo depósito falha com segurança.'
],bank('BankAccount account = new BankAccount("Maya");\nSystem.out.println(account.deposit(Integer.MAX_VALUE));\nSystem.out.println(account.deposit(1));\nSystem.out.println(account.getBalance());','true\nfalse\n2147483647')),
card([
'LocalDate as a value: Store the opening date as LocalDate rather than as a formatted string. You can format it for display when needed and still compare dates correctly; 15 January comes before 1 February.',
'LocalDate comme valeur : stocker la date d’ouverture comme LocalDate plutôt que comme texte formaté. On peut la formater pour l’affichage et comparer correctement les dates ; le 15 janvier précède le 1er février.',
'LocalDate como valor: Guarda la fecha de apertura como LocalDate en vez de texto formateado. Puedes formatearla al mostrarla y comparar fechas correctamente; el 15 de enero precede al 1 de febrero.',
'LocalDate come valore: salva la data di apertura come LocalDate anziché testo formattato. Puoi formattarla per la visualizzazione e confrontare le date correttamente; il 15 gennaio precede il 1° febbraio.',
'LocalDate als Wert: Speichere das Eröffnungsdatum als LocalDate statt als formatierten String. Es kann angezeigt und korrekt verglichen werden; der 15. Januar liegt vor dem 1. Februar.',
'LocalDate como valor: armazene a data de abertura como LocalDate em vez de texto formatado. Você pode formatá-la para exibir e comparar datas corretamente; 15 de janeiro vem antes de 1 de fevereiro.'
],main('LocalDate opened = LocalDate.of(2026, 1, 15);\nSystem.out.println(opened.format(DateTimeFormatter.ofPattern("dd/MM/yyyy")));\nSystem.out.println(opened.isBefore(LocalDate.of(2026, 2, 1)));','15/01/2026\ntrue','','import java.time.LocalDate;\nimport java.time.format.DateTimeFormatter;')),
card([
'Format cents for humans: Keep balance in integer cents internally and convert only for display. BigDecimal.valueOf(cents, 2) places the decimal point exactly, so 1150 cents becomes 11.50 without double rounding.',
'Formater les centimes : conserver balance en centimes entiers et convertir uniquement pour l’affichage. BigDecimal.valueOf(cents, 2) place exactement la virgule décimale ; 1150 devient 11.50 sans arrondi double.',
'Formatear centavos: Conserva balance como centavos enteros y convierte solo al mostrarlo. BigDecimal.valueOf(cents, 2) coloca exactamente el punto decimal; 1150 se convierte en 11.50 sin redondeo double.',
'Formattare i centesimi: conserva balance in centesimi interi e converti solo per visualizzarlo. BigDecimal.valueOf(cents, 2) posiziona esattamente il punto decimale; 1150 diventa 11.50 senza arrotondamento double.',
'Cent für Menschen formatieren: Bewahre balance in ganzen Cent auf und konvertiere nur zur Anzeige. BigDecimal.valueOf(cents, 2) setzt den Dezimalpunkt exakt, sodass 1150 zu 11.50 ohne double-Rundung wird.',
'Formatar centavos: mantenha balance como centavos inteiros e converta apenas para exibir. BigDecimal.valueOf(cents, 2) posiciona exatamente o ponto decimal; 1150 vira 11.50 sem arredondamento double.'
],project('BankAccount account = new BankAccount("Maya");\naccount.deposit(1150);\nSystem.out.println(BigDecimal.valueOf(account.getBalance(), 2).toPlainString());','11.50',{BankAccount:account},'import java.math.BigDecimal;'))
],
'jp-inheritance':[
card([
'Is-a relationship: Dog extends Animal because a dog is an animal. The child inherits eat() without copying its implementation; calling dog.eat() prints Eating.',
'Relation « est-un » : Dog hérite de Animal car un chien est un animal. La sous-classe hérite de eat() sans copier son implémentation ; dog.eat() affiche Eating.',
'Relación es-un: Dog extiende Animal porque un perro es un animal. La subclase hereda eat() sin copiar su implementación; dog.eat() imprime Eating.',
'Relazione è-un: Dog estende Animal perché un cane è un animale. La sottoclasse eredita eat() senza copiarne l’implementazione; dog.eat() stampa Eating.',
'Ist-ein-Beziehung: Dog erweitert Animal, weil ein Hund ein Tier ist. Die Unterklasse erbt eat(), ohne dessen Implementierung zu kopieren; dog.eat() zeigt Eating.',
'Relação é-um: Dog estende Animal porque um cachorro é um animal. A subclasse herda eat() sem copiar sua implementação; dog.eat() imprime Eating.'
],0),
card([
'Parent constructor: super(name) calls Person(String name) before Student finishes its initialization. This sets the inherited object state; the package-visible name contains Maya.',
'Constructeur parent : super(name) appelle Person(String name) avant la fin de l’initialisation de Student. Cela initialise l’état hérité ; le champ name visible dans le paquet contient Maya.',
'Constructor padre: super(name) llama a Person(String name) antes de que Student termine de inicializarse. Inicializa el estado heredado; el campo name visible en el paquete contiene Maya.',
'Costruttore padre: super(name) chiama Person(String name) prima che Student termini l’inizializzazione. Inizializza lo stato ereditato; il campo name visibile nel package contiene Maya.',
'Elternkonstruktor: super(name) ruft Person(String name) auf, bevor Student die Initialisierung abschließt. Dadurch wird der geerbte Zustand initialisiert; das paketweit sichtbare Feld name enthält Maya.',
'Construtor pai: super(name) chama Person(String name) antes de Student terminar sua inicialização. Isso inicializa o estado herdado; o campo name visível no pacote contém Maya.'
],1),
card([
'Private parent fields: The child object includes the state from Person, but Student cannot normally access Person’s private name directly. Using getName() preserves encapsulation and prints Maya.',
'Champs privés du parent : l’objet enfant contient l’état de Person, mais Student ne peut normalement pas accéder directement au champ privé name. getName() préserve l’encapsulation et affiche Maya.',
'Campos privados del padre: El objeto hijo contiene el estado de Person, pero Student normalmente no accede directamente a name privado. getName() conserva la encapsulación e imprime Maya.',
'Campi privati del genitore: l’oggetto figlio contiene lo stato di Person, ma normalmente Student non accede direttamente a name privato. getName() preserva l’incapsulamento e stampa Maya.',
'Private Elternfelder: Das Kindobjekt enthält den Zustand von Person, doch Student kann normalerweise nicht direkt auf das private name zugreifen. getName() erhält die Kapselung und zeigt Maya.',
'Campos privados do pai: o objeto filho contém o estado de Person, mas normalmente Student não acessa diretamente o name privado. getName() preserva encapsulamento e imprime Maya.'
],2),
card([
'Employee extends Person: Employee reuses Person.getName() and can also have its own salaryCents field. The employee example prints a name and salary; the parent does not need to know anything about employment.',
'Employee hérite de Person : Employee réutilise Person.getName() et peut posséder son propre champ salaryCents. L’exemple affiche nom et salaire ; le parent n’a pas besoin de connaître l’emploi.',
'Employee extiende Person: Employee reutiliza Person.getName() y puede tener su propio campo salaryCents. El ejemplo imprime nombre y salario; el padre no necesita conocer el empleo.',
'Employee estende Person: Employee riutilizza Person.getName() e può avere il proprio campo salaryCents. L’esempio stampa nome e stipendio; il genitore non deve conoscere l’impiego.',
'Employee erweitert Person: Employee verwendet Person.getName() erneut und besitzt ein eigenes salaryCents-Feld. Das Beispiel zeigt Name und Gehalt; die Elternklasse muss nichts über Beschäftigung wissen.',
'Employee estende Person: Employee reutiliza Person.getName() e pode ter seu próprio campo salaryCents. O exemplo imprime nome e salário; a classe pai não precisa conhecer o emprego.'
],employees('Employee employee = new Employee("Maya", 200000);\nSystem.out.println(employee.getName());\nSystem.out.println(employee.getSalaryCents());','Maya\n200000')),
card([
'Reuse an inherited method: Employee does not define introduce(), so Java finds it in Person. The method works with the current child object and prints Person: Luis without duplicate code.',
'Réutiliser une méthode héritée : Employee ne définit pas introduce(), Java la trouve donc dans Person. Elle agit sur l’objet enfant courant et affiche Person: Luis sans code dupliqué.',
'Reutilizar un método heredado: Employee no define introduce(), así que Java lo encuentra en Person. El método usa el objeto hijo actual e imprime Person: Luis sin duplicar código.',
'Riutilizzare un metodo ereditato: Employee non definisce introduce(), quindi Java lo trova in Person. Il metodo usa l’oggetto figlio corrente e stampa Person: Luis senza duplicare codice.',
'Geerbte Methode wiederverwenden: Employee definiert introduce() nicht, deshalb findet Java sie in Person. Sie arbeitet am aktuellen Kindobjekt und zeigt Person: Luis ohne doppelten Code.',
'Reutilizar método herdado: Employee não define introduce(), então Java a encontra em Person. O método usa o objeto filho atual e imprime Person: Luis sem duplicar código.'
],employees('Employee employee = new Employee("Luis", 100000);\nemployee.introduce();','Person: Luis')),
card([
'Subclass-specific method: work() is defined only by Employee; within it getName() uses inherited behavior. The result Maya works combines the new subclass behavior with the inherited state.',
'Méthode propre à la sous-classe : work() est définie seulement par Employee ; dedans getName() utilise le comportement hérité. Maya works combine ce nouveau comportement avec l’état hérité.',
'Método propio de la subclase: work() solo se define en Employee; internamente getName() usa el comportamiento heredado. Maya works combina el nuevo comportamiento y el estado heredado.',
'Metodo specifico della sottoclasse: work() è definito solo da Employee; al suo interno getName() usa il comportamento ereditato. Maya works combina il nuovo comportamento e lo stato ereditato.',
'Unterklassenspezifische Methode: work() wird nur in Employee definiert; darin nutzt getName() geerbtes Verhalten. Maya works verbindet neues Verhalten und geerbten Zustand.',
'Método específico da subclasse: work() existe somente em Employee; internamente getName() usa comportamento herdado. Maya works combina o novo comportamento e o estado herdado.'
],employees('Employee employee = new Employee("Maya", 200000);\nemployee.work();','Maya works')),
card([
'Multilevel inheritance: Manager extends Employee, which extends Person. Its constructor passes the name and salary upward with super(...); the manager can access all three levels through methods.',
'Héritage multiniveau : Manager hérite de Employee, qui hérite de Person. Son constructeur transmet nom et salaire avec super(...) ; le manager accède aux trois niveaux par leurs méthodes.',
'Herencia multinivel: Manager extiende Employee, que extiende Person. Su constructor pasa nombre y salario mediante super(...); el gerente accede a los tres niveles mediante métodos.',
'Ereditarietà multilivello: Manager estende Employee, che estende Person. Il costruttore passa nome e stipendio con super(...); il manager accede ai tre livelli tramite metodi.',
'Mehrstufige Vererbung: Manager erweitert Employee, das Person erweitert. Der Konstruktor gibt Name und Gehalt mit super(...) weiter; der Manager greift über Methoden auf alle drei Ebenen zu.',
'Herança multinível: Manager estende Employee, que estende Person. O construtor repassa nome e salário com super(...); o gerente acessa os três níveis por métodos.'
],employees('Manager manager = new Manager("Lina", 400000, 5);\nSystem.out.println(manager.getName());\nSystem.out.println(manager.getSalaryCents());\nSystem.out.println(manager.getTeamSize());','Lina\n400000\n5')),
card([
'Upcasting: A Person reference can contain an Employee object because Employee is a Person. The declared Person type exposes getName(), but employee-only methods require an Employee reference.',
'Conversion ascendante : une référence Person peut contenir un Employee car Employee est une Person. Le type déclaré Person expose getName(), mais les méthodes propres à Employee exigent une référence Employee.',
'Conversión ascendente: Una referencia Person puede contener Employee porque Employee es Person. El tipo declarado Person expone getName(), pero los métodos propios de Employee requieren una referencia Employee.',
'Upcasting: un riferimento Person può contenere Employee perché Employee è Person. Il tipo dichiarato Person espone getName(), ma i metodi specifici di Employee richiedono un riferimento Employee.',
'Upcasting: Eine Person-Referenz kann ein Employee-Objekt enthalten, weil Employee eine Person ist. Der deklarierte Typ Person bietet getName(); ausschließlich Employee-Methoden benötigen eine Employee-Referenz.',
'Upcasting: uma referência Person pode conter Employee porque Employee é Person. O tipo declarado Person expõe getName(), mas métodos exclusivos de Employee exigem uma referência Employee.'
],employees('Person person = new Employee("Maya", 200000);\nSystem.out.println(person.getName());\nSystem.out.println(person instanceof Employee);','Maya\ntrue')),
card([
'Safe downcasting: Check instanceof Employee before accessing a more specific method. A plain Person cannot be treated as an Employee without a ClassCastException; the pattern variable is available only in the matching branch.',
'Conversion descendante sûre : vérifier instanceof Employee avant une méthode spécifique. Une Person ordinaire ne peut devenir Employee sans ClassCastException ; la variable de motif n’existe que dans la branche correspondante.',
'Conversión descendente segura: Comprueba instanceof Employee antes de usar un método específico. Una Person ordinaria no puede tratarse como Employee sin ClassCastException; la variable de patrón solo existe en la rama coincidente.',
'Downcasting sicuro: controlla instanceof Employee prima di chiamare un metodo specifico. Una semplice Person non si può trattare come Employee senza ClassCastException; la variabile del pattern esiste solo nel ramo corrispondente.',
'Sicheres Downcasting: Prüfe instanceof Employee vor dem Aufruf spezifischer Methoden. Eine normale Person lässt sich nicht ohne ClassCastException als Employee behandeln; die Mustervariable ist nur im passenden Zweig verfügbar.',
'Downcasting seguro: verifique instanceof Employee antes de acessar método específico. Uma Person comum não pode virar Employee sem ClassCastException; a variável de padrão só existe no ramo correspondente.'
],employees('Person person = new Manager("Lina", 400000, 5);\nif (person instanceof Employee employee) {\n    System.out.println(employee.getSalaryCents());\n}\nPerson visitor = new Person("Visitor");\nSystem.out.println(visitor instanceof Employee);','400000\nfalse')),
card([
'Constructor order: A parent constructor runs before statements in the child constructor. Printing from each constructor shows Parent first and Child second; this ensures inherited fields are ready before child setup.',
'Ordre des constructeurs : le constructeur parent s’exécute avant les instructions du constructeur enfant. Les affichages montrent Parent puis Child ; les champs hérités sont ainsi initialisés avant la configuration enfant.',
'Orden de constructores: El constructor padre se ejecuta antes de las instrucciones del hijo. Imprimir desde ambos muestra Parent y luego Child; los campos heredados quedan listos antes de la configuración del hijo.',
'Ordine dei costruttori: il costruttore padre viene eseguito prima delle istruzioni del figlio. Le stampe mostrano Parent e poi Child; i campi ereditati sono pronti prima della configurazione del figlio.',
'Konstruktorreihenfolge: Der Elternkonstruktor läuft vor den Anweisungen des Kindkonstruktors. Die Ausgaben zeigen Parent und danach Child; geerbte Felder sind vor der Initialisierung des Kindes bereit.',
'Ordem dos construtores: o construtor pai executa antes das instruções do construtor filho. As impressões mostram Parent e depois Child; os campos herdados ficam prontos antes da configuração do filho.'
],project('new Child();','Parent\nChild',{Parent:`public class Parent {
    public Parent() { System.out.println("Parent"); }
}`,Child:`public class Child extends Parent {
    public Child() {
        super();
        System.out.println("Child");
    }
}`})),
card([
'Protected access: protected permits access from subclasses according to Java’s protected-access rules (and classes in the same package). Employee can calculate a bonus from protected salaryCents; private would require a getter instead.',
'Accès protected : protected autorise l’accès depuis les sous-classes selon les règles Java (et depuis le même paquet). Employee peut calculer une prime depuis salaryCents protected ; private exigerait un accesseur.',
'Acceso protected: protected permite acceso desde subclases según las reglas de Java (y desde el mismo paquete). Employee calcula un bono desde salaryCents protected; private exigiría un getter.',
'Accesso protected: protected consente l’accesso dalle sottoclassi secondo le regole Java (e dallo stesso package). Employee calcola un premio da salaryCents protected; private richiederebbe un getter.',
'Protected-Zugriff: protected erlaubt Zugriff aus Unterklassen gemäß Java-Regeln (und aus demselben Paket). Employee kann einen Bonus aus protected salaryCents berechnen; private würde einen Getter erfordern.',
'Acesso protected: protected permite acesso de subclasses conforme as regras Java (e classes do mesmo pacote). Employee calcula bônus de salaryCents protected; private exigiria um getter.'
],project('Employee employee = new Employee(100000);\nSystem.out.println(employee.bonus());','10000',{Worker:`public class Worker {
    protected final int salaryCents;
    public Worker(int salaryCents) { this.salaryCents = salaryCents; }
}`,Employee:`public class Employee extends Worker {
    public Employee(int salaryCents) { super(salaryCents); }
    public int bonus() { return salaryCents / 10; }
}`})),
card([
'Inheritance or composition: A company has an employee; it is not an Employee. Store the Employee as a field and delegate to work() rather than using extends to force an unrelated class hierarchy.',
'Héritage ou composition : une entreprise possède un employé ; elle n’est pas un Employee. Stocker Employee dans un champ et déléguer à work() évite extends dans une hiérarchie qui n’a pas de sens.',
'Herencia o composición: Una empresa tiene un empleado; no es un Employee. Guarda Employee como campo y delega a work() en vez de forzar con extends una jerarquía sin relación.',
'Ereditarietà o composizione: un’azienda possiede un dipendente; non è un Employee. Conserva Employee in un campo e delega a work() invece di forzare con extends una gerarchia senza relazione.',
'Vererbung oder Komposition: Ein Unternehmen hat einen Mitarbeiter; es ist kein Employee. Speichere Employee als Feld und delegiere an work(), statt mit extends eine unpassende Hierarchie zu erzwingen.',
'Herança ou composição: uma empresa possui um funcionário; não é um Employee. Guarde Employee em um campo e delegue a work() em vez de forçar uma hierarquia sem relação usando extends.'
],project('Employee employee = new Employee("Maya", 200000);\nCompany company = new Company(employee);\ncompany.startWork();','Maya works',{Person:parentPerson,Employee:employee,Company:`public class Company {
    private final Employee employee;
    public Company(Employee employee) { this.employee = employee; }
    public void startWork() { employee.work(); }
}`}))
],
'jp-override':[
card([
'Inherited default behavior: Dog extends Animal and does not redefine eat(), so the original implementation runs. Eating demonstrates that inheritance alone does not replace a method.',
'Comportement hérité par défaut : Dog hérite de Animal sans redéfinir eat(), donc l’implémentation originale s’exécute. Eating montre que l’héritage seul ne remplace pas une méthode.',
'Comportamiento heredado por defecto: Dog extiende Animal y no redefine eat(), así que se ejecuta la implementación original. Eating demuestra que heredar no sustituye un método.',
'Comportamento ereditato predefinito: Dog estende Animal senza ridefinire eat(), perciò viene eseguita l’implementazione originale. Eating mostra che ereditare non sostituisce un metodo.',
'Geerbtes Standardverhalten: Dog erweitert Animal, definiert eat() aber nicht neu; die ursprüngliche Implementierung läuft. Eating zeigt, dass Vererbung allein keine Methode ersetzt.',
'Comportamento herdado padrão: Dog estende Animal sem redefinir eat(), então a implementação original executa. Eating demonstra que herança sozinha não substitui o método.'
],0),
card([
'Override and compiler check: Dog defines speak() with the same signature as Animal.speak(). @Override helps the compiler catch a misspelled name or wrong parameters; the new implementation prints Woof.',
'Redéfinition et contrôle du compilateur : Dog définit speak() avec la même signature que Animal.speak(). @Override aide à détecter un nom mal orthographié ou de mauvais paramètres ; la nouvelle version affiche Woof.',
'Sobrescritura y comprobación del compilador: Dog define speak() con la misma firma que Animal.speak(). @Override ayuda a detectar nombres o parámetros erróneos; la nueva implementación imprime Woof.',
'Override e controllo del compilatore: Dog definisce speak() con la stessa firma di Animal.speak(). @Override aiuta a rilevare nomi o parametri errati; la nuova implementazione stampa Woof.',
'Überschreiben und Compilerprüfung: Dog definiert speak() mit derselben Signatur wie Animal.speak(). @Override hilft, Namensfehler oder falsche Parameter zu erkennen; die neue Implementierung zeigt Woof.',
'Sobrescrita e verificação do compilador: Dog define speak() com a mesma assinatura de Animal.speak(). @Override ajuda a detectar nome ou parâmetros incorretos; a nova implementação imprime Woof.'
],1),
card([
'Dynamic dispatch: The variable type is Animal but its object is Dog. Java selects the overridden instance method using the runtime object, so animal.speak() prints Woof, not Sound.',
'Dispatch dynamique : le type de la variable est Animal, mais son objet est Dog. Java choisit la méthode d’instance redéfinie selon l’objet réel ; animal.speak() affiche Woof, pas Sound.',
'Despacho dinámico: El tipo de la variable es Animal pero el objeto es Dog. Java elige el método de instancia sobrescrito según el objeto real; animal.speak() imprime Woof, no Sound.',
'Dispatch dinamico: il tipo della variabile è Animal ma l’oggetto è Dog. Java seleziona il metodo d’istanza ridefinito in base all’oggetto reale; animal.speak() stampa Woof, non Sound.',
'Dynamischer Dispatch: Der Variablentyp ist Animal, das Objekt aber Dog. Java wählt die überschriebene Instanzmethode anhand des Laufzeitobjekts; animal.speak() zeigt Woof, nicht Sound.',
'Despacho dinâmico: o tipo da variável é Animal, mas o objeto é Dog. Java escolhe o método de instância sobrescrito conforme o objeto real; animal.speak() imprime Woof, não Sound.'
],2),
card([
'Notification base: A plain Notification uses its own generic send() implementation. This example only prints Notification; it does not send any real message.',
'Notification de base : une Notification ordinaire utilise sa propre implémentation générique de send(). L’exemple affiche seulement Notification ; aucun véritable message n’est envoyé.',
'Notification base: Una Notification ordinaria usa su propia implementación genérica de send(). El ejemplo solo imprime Notification; no envía ningún mensaje real.',
'Notification di base: una Notification ordinaria usa la propria implementazione generica di send(). L’esempio stampa solo Notification; non invia messaggi reali.',
'Basisklasse Notification: Eine gewöhnliche Notification nutzt ihre eigene generische send()-Implementierung. Das Beispiel zeigt nur Notification; es werden keine echten Nachrichten gesendet.',
'Notification base: uma Notification comum usa sua própria implementação genérica de send(). O exemplo imprime apenas Notification; nenhuma mensagem real é enviada.'
],notify('Notification notification = new Notification();\nnotification.send();','Notification')),
card([
'Two implementations: EmailNotification and SmsNotification share the Notification superclass but define their own send(). The same method call on different objects produces Email simulated and SMS simulated.',
'Deux implémentations : EmailNotification et SmsNotification partagent Notification mais définissent leur propre send(). Le même appel sur des objets distincts produit Email simulated et SMS simulated.',
'Dos implementaciones: EmailNotification y SmsNotification comparten Notification pero definen su propio send(). La misma llamada en objetos distintos produce Email simulated y SMS simulated.',
'Due implementazioni: EmailNotification e SmsNotification condividono Notification ma definiscono il proprio send(). La stessa chiamata su oggetti diversi produce Email simulated e SMS simulated.',
'Zwei Implementierungen: EmailNotification und SmsNotification teilen Notification als Basisklasse, definieren aber ihr eigenes send(). Derselbe Aufruf auf verschiedenen Objekten ergibt Email simulated und SMS simulated.',
'Duas implementações: EmailNotification e SmsNotification compartilham Notification, mas definem seu próprio send(). A mesma chamada em objetos diferentes produz Email simulated e SMS simulated.'
],notify('Notification first = new EmailNotification();\nNotification second = new SmsNotification();\nfirst.send();\nsecond.send();','Email simulated\nSMS simulated')),
card([
'Polymorphic loop: Store different notification subclasses in Notification[]. A for-each loop calls send() for each element; the implementation varies automatically without checking for email or SMS manually.',
'Boucle polymorphe : stocker différentes sous-classes de notification dans Notification[]. Une boucle for-each appelle send() pour chaque élément ; l’implémentation varie automatiquement sans test manuel email/SMS.',
'Bucle polimórfico: Guarda distintas subclases en Notification[]. Un for-each llama send() en cada elemento; la implementación varía automáticamente sin comprobar correo o SMS manualmente.',
'Ciclo polimorfico: conserva sottoclassi diverse in Notification[]. Un for-each chiama send() per ciascun elemento; l’implementazione varia automaticamente senza controlli manuali email/SMS.',
'Polymorphe Schleife: Speichere verschiedene Unterklassen in Notification[]. Eine for-each-Schleife ruft send() pro Element auf; die Implementierung variiert automatisch ohne manuelle Prüfung auf E-Mail oder SMS.',
'Laço polimórfico: armazene subclasses diferentes em Notification[]. Um for-each chama send() para cada elemento; a implementação varia automaticamente sem verificar e-mail ou SMS manualmente.'
],notify('Notification[] messages = {new EmailNotification(), new SmsNotification(), new Notification()};\nfor (Notification message : messages) message.send();','Email simulated\nSMS simulated\nNotification')),
card([
'Call the parent with super: An overriding method can keep part of the parent behavior. EmailNotification.send() first calls super.send() for common preparation, then prints its specialized simulation.',
'Appeler le parent avec super : une méthode redéfinie peut conserver une partie du comportement parent. EmailNotification.send() appelle d’abord super.send() pour la préparation commune, puis affiche sa simulation spécifique.',
'Llamar al padre con super: Un método sobrescrito conserva parte del comportamiento padre. EmailNotification.send() llama primero super.send() para la preparación común y luego imprime su simulación específica.',
'Chiamare il padre con super: un metodo ridefinito può conservare parte del comportamento padre. EmailNotification.send() chiama prima super.send() per la preparazione comune e poi stampa la simulazione specifica.',
'Elternmethode mit super aufrufen: Eine überschriebene Methode kann Teile des Elternverhaltens behalten. EmailNotification.send() ruft zuerst super.send() zur gemeinsamen Vorbereitung auf und zeigt dann die spezialisierte Simulation.',
'Chamar o pai com super: um método sobrescrito pode manter parte do comportamento pai. EmailNotification.send() chama super.send() para a preparação comum e depois imprime a simulação específica.'
],project('new EmailNotification().send();','Prepare notification\nEmail simulated',{Notification:`public class Notification {
    public void send() { System.out.println("Prepare notification"); }
}`,EmailNotification:`public class EmailNotification extends Notification {
    @Override
    public void send() {
        super.send();
        System.out.println("Email simulated");
    }
}`})),
card([
'Overloading is not overriding: send(String) adds another signature, but does not replace send(). Calling without arguments executes the inherited no-argument method; calling with text selects the overload.',
'La surcharge n’est pas la redéfinition : send(String) ajoute une signature sans remplacer send(). L’appel sans argument exécute la méthode héritée ; avec du texte, il sélectionne la surcharge.',
'Sobrecargar no es sobrescribir: send(String) añade una firma sin sustituir send(). Sin argumentos se ejecuta el método heredado; con texto se selecciona la sobrecarga.',
'Overload non significa override: send(String) aggiunge una firma senza sostituire send(). La chiamata senza argomenti esegue il metodo ereditato; con il testo seleziona l’overload.',
'Überladen ist nicht Überschreiben: send(String) ergänzt eine Signatur, ersetzt aber send() nicht. Ein Aufruf ohne Argumente verwendet die geerbte Methode; mit Text wird die Überladung gewählt.',
'Sobrecarga não é sobrescrita: send(String) acrescenta outra assinatura, mas não substitui send(). Sem argumentos executa o método herdado; com texto seleciona a sobrecarga.'
],project('EmailNotification email = new EmailNotification();\nemail.send();\nemail.send("Welcome");','Notification\nEmail simulated: Welcome',{Notification:notification,EmailNotification:`public class EmailNotification extends Notification {
    public void send(String text) { System.out.println("Email simulated: " + text); }
}`})),
card([
'Covariant return: An override may return a more specific reference type. Notification.copy() returns Notification, while the subclass override returns EmailNotification; the copied object still runs email behavior.',
'Retour covariant : une redéfinition peut renvoyer un type référence plus précis. Notification.copy() renvoie Notification, tandis que la sous-classe renvoie EmailNotification ; la copie conserve le comportement email.',
'Retorno covariante: Una sobrescritura puede devolver un tipo de referencia más específico. Notification.copy() devuelve Notification y la subclase EmailNotification; la copia conserva el comportamiento de correo.',
'Ritorno covariante: un override può restituire un tipo di riferimento più specifico. Notification.copy() restituisce Notification e la sottoclasse EmailNotification; la copia conserva il comportamento email.',
'Kovarianter Rückgabewert: Eine Überschreibung darf einen spezifischeren Referenztyp zurückgeben. Notification.copy() liefert Notification, die Unterklasse EmailNotification; die Kopie behält das E-Mail-Verhalten.',
'Retorno covariante: uma sobrescrita pode retornar um tipo de referência mais específico. Notification.copy() retorna Notification e a subclasse EmailNotification; a cópia mantém o comportamento de e-mail.'
],project('EmailNotification email = new EmailNotification();\nEmailNotification copy = email.copy();\ncopy.send();','Email simulated',{Notification:`public class Notification {
    public Notification copy() { return new Notification(); }
    public void send() { System.out.println("Notification"); }
}`,EmailNotification:`public class EmailNotification extends Notification {
    @Override public EmailNotification copy() { return new EmailNotification(); }
    @Override public void send() { System.out.println("Email simulated"); }
}`})),
card([
'Final method: The parent can declare prepare() final to prevent subclasses from overriding this common step. The child still overrides send(); a fixed preparation operation stays reusable.',
'Méthode final : le parent peut déclarer prepare() final pour empêcher les sous-classes de la redéfinir. L’enfant redéfinit toujours send() ; la préparation commune reste fixe et réutilisable.',
'Método final: El padre puede declarar prepare() final para impedir que las subclases lo sobrescriban. El hijo aún sobrescribe send(); la preparación común permanece fija y reutilizable.',
'Metodo final: il padre può dichiarare prepare() final per impedire alle sottoclassi di ridefinirlo. Il figlio ridefinisce comunque send(); la preparazione comune resta fissa e riutilizzabile.',
'Finale Methode: Der Elternteil kann prepare() als final deklarieren, um Überschreiben zu verhindern. Das Kind überschreibt weiterhin send(); die gemeinsame Vorbereitung bleibt fest und wiederverwendbar.',
'Método final: o pai pode declarar prepare() final para impedir que subclasses o sobrescrevam. O filho ainda sobrescreve send(); a preparação comum continua fixa e reutilizável.'
],project('Notification notification = new EmailNotification();\nnotification.prepare();\nnotification.send();','Prepared\nEmail simulated',{Notification:`public class Notification {
    public final void prepare() { System.out.println("Prepared"); }
    public void send() { System.out.println("Notification"); }
}`,EmailNotification:email})),
card([
'Visibility can widen: An overridden protected method may become public in the subclass, but not the reverse. The wider access allows other callers to use the specialized method while respecting the original contract.',
'La visibilité peut s’élargir : une méthode protected redéfinie peut devenir public dans la sous-classe, mais pas l’inverse. Cet accès élargi permet d’appeler la version spécialisée en respectant le contrat original.',
'La visibilidad puede ampliarse: Un método protected sobrescrito puede volverse public en la subclase, pero no al revés. El acceso ampliado permite usar la versión especializada respetando el contrato original.',
'La visibilità può ampliarsi: un metodo protected ridefinito può diventare public nella sottoclasse, non viceversa. L’accesso più ampio permette di chiamare la versione specializzata rispettando il contratto originale.',
'Sichtbarkeit darf erweitert werden: Eine überschriebene protected-Methode kann in der Unterklasse public werden, aber nicht umgekehrt. Der breitere Zugriff erlaubt den Aufruf der spezialisierten Methode unter Wahrung des Vertrags.',
'Visibilidade pode ampliar: um método protected sobrescrito pode virar public na subclasse, mas não o contrário. O acesso maior permite chamar a versão especializada respeitando o contrato original.'
],project('EmailNotification email = new EmailNotification();\nemail.send();','Public email simulation',{Notification:`public class Notification {
    protected void send() { System.out.println("Base"); }
}`,EmailNotification:`public class EmailNotification extends Notification {
    @Override public void send() { System.out.println("Public email simulation"); }
}`})),
card([
'Static method hiding: Static methods belong to classes, so they are not dynamically overridden like instance methods. Calling Notification.kind() and EmailNotification.kind() explicitly demonstrates the separate class methods.',
'Masquage statique : les méthodes static appartiennent aux classes ; elles ne sont pas redéfinies dynamiquement comme les méthodes d’instance. Notification.kind() et EmailNotification.kind() appellent explicitement des méthodes de classe différentes.',
'Ocultación estática: Los métodos static pertenecen a clases, así que no se sobrescriben dinámicamente como los de instancia. Notification.kind() y EmailNotification.kind() llaman explícitamente a métodos de clase distintos.',
'Metodo static nascosto: i metodi static appartengono alle classi, quindi non vengono ridefiniti dinamicamente come quelli d’istanza. Notification.kind() ed EmailNotification.kind() chiamano esplicitamente metodi di classe distinti.',
'Statische Methoden verdecken: static-Methoden gehören Klassen und werden nicht dynamisch wie Instanzmethoden überschrieben. Notification.kind() und EmailNotification.kind() rufen explizit verschiedene Klassenmethoden auf.',
'Ocultação estática: métodos static pertencem às classes e não são sobrescritos dinamicamente como métodos de instância. Notification.kind() e EmailNotification.kind() chamam explicitamente métodos de classe diferentes.'
],project('System.out.println(Notification.kind());\nSystem.out.println(EmailNotification.kind());','Base\nEmail',{Notification:`public class Notification {
    public static String kind() { return "Base"; }
}`,EmailNotification:`public class EmailNotification extends Notification {
    public static String kind() { return "Email"; }
}`}))
],
'jp-abstract-payment':[
card([
'Abstract base type: Payment describes a family of payment operations but cannot be instantiated directly. Payment payment = new Pix() uses a concrete subclass; calling pay() prints Pix in this simulation.',
'Type de base abstrait : Payment décrit une famille d’opérations mais ne peut être instanciée directement. Payment payment = new Pix() utilise une sous-classe concrète ; pay() affiche Pix dans cette simulation.',
'Tipo base abstracto: Payment describe una familia de operaciones pero no se instancia directamente. Payment payment = new Pix() usa una subclase concreta; pay() imprime Pix en esta simulación.',
'Tipo base astratto: Payment descrive una famiglia di operazioni ma non è istanziabile direttamente. Payment payment = new Pix() usa una sottoclasse concreta; pay() stampa Pix in questa simulazione.',
'Abstrakter Basistyp: Payment beschreibt eine Familie von Vorgängen, ist aber nicht direkt instanziierbar. Payment payment = new Pix() nutzt eine konkrete Unterklasse; pay() zeigt Pix in dieser Simulation.',
'Tipo base abstrato: Payment descreve uma família de operações, mas não pode ser instanciado diretamente. Payment payment = new Pix() utiliza uma subclasse concreta; pay() imprime Pix nesta simulação.'
],0),
card([
'Abstract method: abstract void pay(); declares the method contract with a semicolon and no body. Concrete Pix must supply the body, so callers can invoke the shared method without knowing implementation details.',
'Méthode abstraite : abstract void pay(); déclare le contrat avec un point-virgule sans corps. Pix concrète doit fournir le corps ; l’appelant utilise ainsi la méthode commune sans connaître les détails.',
'Método abstracto: abstract void pay(); declara el contrato con un punto y coma y sin cuerpo. Pix concreta debe proporcionar el cuerpo; los llamadores invocan la operación común sin conocer los detalles.',
'Metodo astratto: abstract void pay(); dichiara il contratto con un punto e virgola senza corpo. Pix concreta deve fornire il corpo; chi chiama usa il metodo comune senza conoscerne i dettagli.',
'Abstrakte Methode: abstract void pay(); deklariert den Vertrag mit Semikolon ohne Rumpf. Die konkrete Klasse Pix muss den Rumpf bereitstellen; Aufrufer nutzen die gemeinsame Methode ohne Implementierungsdetails.',
'Método abstrato: abstract void pay(); declara o contrato com ponto e vírgula, sem corpo. Pix concreta deve fornecer o corpo; os chamadores usam o método comum sem conhecer seus detalhes.'
],1),
card([
'Implement the missing operation: Card extends Payment and implements pay(), marked @Override to catch signature errors. new Card().pay() calls the concrete operation and prints Card; no actual transaction occurs.',
'Implémenter l’opération manquante : Card hérite de Payment et implémente pay(), marqué @Override pour détecter les erreurs de signature. new Card().pay() affiche Card ; aucune transaction réelle.',
'Implementar la operación faltante: Card extiende Payment e implementa pay(), marcado @Override para detectar errores de firma. new Card().pay() imprime Card; no hay una transacción real.',
'Implementare l’operazione mancante: Card estende Payment e implementa pay(), marcato @Override per rilevare errori di firma. new Card().pay() stampa Card; nessuna transazione reale.',
'Fehlenden Vorgang implementieren: Card erweitert Payment und implementiert pay(), markiert mit @Override zur Fehlerprüfung der Signatur. new Card().pay() zeigt Card; keine echte Transaktion.',
'Implementar a operação ausente: Card estende Payment e implementa pay(), marcado @Override para detectar erros de assinatura. new Card().pay() imprime Card; nenhuma transação real.'
],2),
card([
'Concrete shared behavior: An abstract class can provide ordinary methods with bodies. receipt() is implemented once in Payment and inherited by Pix, producing Receipt: 5000 without duplicating code.',
'Comportement concret partagé : une classe abstraite peut fournir des méthodes ordinaires avec corps. receipt() est implémentée une fois dans Payment et héritée par Pix, qui produit Receipt: 5000 sans duplication.',
'Comportamiento concreto compartido: Una clase abstracta puede proporcionar métodos ordinarios con cuerpo. receipt() se implementa una vez en Payment y Pix lo hereda, produciendo Receipt: 5000 sin duplicar código.',
'Comportamento concreto condiviso: una classe astratta può fornire metodi ordinari con corpo. receipt() è implementato una volta in Payment ed ereditato da Pix, producendo Receipt: 5000 senza duplicazione.',
'Gemeinsames konkretes Verhalten: Eine abstrakte Klasse kann gewöhnliche Methoden mit Rumpf besitzen. receipt() wird einmal in Payment implementiert und von Pix geerbt; Receipt: 5000 erscheint ohne Codeduplikat.',
'Comportamento concreto compartilhado: uma classe abstrata pode fornecer métodos comuns com corpo. receipt() é implementado uma vez em Payment e herdado por Pix, produzindo Receipt: 5000 sem duplicação.'
],payments('Payment payment = new Pix(5000);\npayment.pay();\npayment.receipt();','Pix simulated: 5000\nReceipt: 5000')),
card([
'Abstract-class constructor: Even though Payment cannot be instantiated directly, it has a constructor to initialize the cents field. Card calls super(cents), so the inherited getter returns 2500.',
'Constructeur abstrait : bien que Payment ne puisse être instanciée directement, son constructeur initialise le champ cents. Card appelle super(cents), donc l’accesseur hérité renvoie 2500.',
'Constructor abstracto: Aunque Payment no pueda instanciarse directamente, su constructor inicializa cents. Card llama super(cents), así que el getter heredado devuelve 2500.',
'Costruttore astratto: anche se Payment non si può istanziare direttamente, il suo costruttore inizializza cents. Card chiama super(cents), quindi il getter ereditato restituisce 2500.',
'Konstruktor abstrakter Klasse: Obwohl Payment nicht direkt instanziierbar ist, initialisiert sein Konstruktor das Feld cents. Card ruft super(cents) auf; der geerbte Getter liefert 2500.',
'Construtor de classe abstrata: embora Payment não possa ser instanciada diretamente, seu construtor inicializa cents. Card chama super(cents), então o getter herdado retorna 2500.'
],payments('Card card = new Card(2500);\nSystem.out.println(card.getCents());','2500')),
card([
'Validate shared state: The Payment constructor rejects nonpositive amounts before the object becomes usable. Both Pix(0) and Card(-100) throw the same exception, demonstrating one shared validation rule.',
'Valider l’état partagé : le constructeur Payment refuse les montants non positifs avant que l’objet soit utilisable. Pix(0) et Card(-100) lèvent la même exception ; une seule règle est partagée.',
'Validar estado compartido: El constructor Payment rechaza importes no positivos antes de que el objeto sea usable. Pix(0) y Card(-100) lanzan la misma excepción; una única regla se comparte.',
'Validare lo stato condiviso: il costruttore Payment rifiuta importi non positivi prima che l’oggetto sia utilizzabile. Pix(0) e Card(-100) lanciano la stessa eccezione, dimostrando una sola regola condivisa.',
'Gemeinsamen Zustand validieren: Der Payment-Konstruktor lehnt nichtpositive Beträge ab, bevor das Objekt nutzbar wird. Pix(0) und Card(-100) werfen dieselbe Ausnahme; eine gemeinsame Regel gilt für beide.',
'Validar estado compartilhado: o construtor Payment rejeita valores não positivos antes de o objeto ficar utilizável. Pix(0) e Card(-100) lançam a mesma exceção; uma regra só é compartilhada.'
],payments('try { new Pix(0); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }\ntry { new Card(-100); } catch (IllegalArgumentException e) { System.out.println(e.getMessage()); }','Amount must be positive\nAmount must be positive')),
card([
'Encapsulated amount: Payment owns a private final cents field and exposes getCents(). Subclasses can read the amount without changing it, which keeps the displayed receipt consistent.',
'Montant encapsulé : Payment possède le champ private final cents et expose getCents(). Les sous-classes lisent le montant sans le modifier, ce qui garantit la cohérence du reçu affiché.',
'Importe encapsulado: Payment posee el campo private final cents y expone getCents(). Las subclases leen el importe sin modificarlo, manteniendo coherencia del recibo mostrado.',
'Importo incapsulato: Payment possiede il campo private final cents ed espone getCents(). Le sottoclassi leggono l’importo senza modificarlo, mantenendo coerente la ricevuta visualizzata.',
'Gekapselter Betrag: Payment besitzt das private final-Feld cents und bietet getCents(). Unterklassen lesen den Betrag, ohne ihn zu verändern; der angezeigte Beleg bleibt konsistent.',
'Valor encapsulado: Payment possui o campo private final cents e expõe getCents(). Subclasses leem o valor sem modificá-lo, mantendo o recibo exibido consistente.'
],payments('Payment payment = new Card(1750);\nSystem.out.println(payment.getCents());\npayment.receipt();','1750\nReceipt: 1750')),
card([
'Multiple concrete choices: One Payment reference or collection can store Pix and Card objects. The loop calls pay() according to the actual subtype; receipt() remains shared across both simulations.',
'Choix concrets multiples : une référence ou collection Payment peut stocker Pix et Card. La boucle appelle pay() selon le sous-type réel ; receipt() reste partagée par les deux simulations.',
'Múltiples opciones concretas: Una referencia o colección Payment admite objetos Pix y Card. El bucle llama pay() según el subtipo real; receipt() sigue compartido por ambas simulaciones.',
'Più scelte concrete: un riferimento o una collezione Payment può conservare oggetti Pix e Card. Il ciclo chiama pay() in base al sottotipo reale; receipt() resta condiviso dalle simulazioni.',
'Mehrere konkrete Varianten: Eine Payment-Referenz oder -Sammlung kann Pix- und Card-Objekte speichern. Die Schleife ruft pay() gemäß dem realen Untertyp auf; receipt() bleibt in beiden Simulationen gemeinsam.',
'Múltiplas escolhas concretas: uma referência ou coleção Payment pode guardar objetos Pix e Card. O laço chama pay() conforme o subtipo real; receipt() continua compartilhado nas duas simulações.'
],payments('Payment[] payments = {new Pix(1000), new Card(2000)};\nfor (Payment payment : payments) {\n    payment.pay();\n    payment.receipt();\n}','Pix simulated: 1000\nReceipt: 1000\nCard simulated: 2000\nReceipt: 2000')),
card([
'Extend the design: Add BankSlip as a new concrete Payment subclass with its own pay() method. Existing consumers use the same Payment method contract; no change to Pix or Card is needed.',
'Étendre la conception : ajouter BankSlip comme sous-classe Payment concrète avec son propre pay(). Les consommateurs existants utilisent le même contrat Payment ; Pix et Card ne changent pas.',
'Extender el diseño: Añade BankSlip como nueva subclase concreta Payment con su propio pay(). Los consumidores existentes usan el mismo contrato Payment; no necesitas cambiar Pix ni Card.',
'Estendere il design: aggiungi BankSlip come nuova sottoclasse concreta Payment con il proprio pay(). I consumatori esistenti usano lo stesso contratto Payment; Pix e Card non cambiano.',
'Design erweitern: Füge BankSlip als neue konkrete Payment-Unterklasse mit eigener pay()-Methode hinzu. Bestehende Aufrufer nutzen denselben Payment-Vertrag; Pix oder Card müssen nicht angepasst werden.',
'Estender o design: adicione BankSlip como nova subclasse concreta Payment com seu próprio pay(). Consumidores existentes usam o mesmo contrato Payment; Pix e Card não precisam mudar.'
],project('Payment payment = new BankSlip(3000);\npayment.pay();\npayment.receipt();','Bank slip simulated\nReceipt: 3000',{Payment:payment,BankSlip:`public class BankSlip extends Payment {
    public BankSlip(int cents) { super(cents); }
    @Override public void pay() { System.out.println("Bank slip simulated"); }
}`})),
card([
'An intermediate abstract subclass: OnlinePayment adds shared validation information but leaves pay() abstract. Concrete OnlinePix finishes the implementation; an abstract subclass does not have to implement every inherited abstract method.',
'Sous-classe abstraite intermédiaire : OnlinePayment ajoute des données partagées mais laisse pay() abstraite. OnlinePix concrète termine l’implémentation ; une sous-classe abstraite n’est pas tenue d’implémenter toutes les méthodes abstraites héritées.',
'Subclase abstracta intermedia: OnlinePayment añade información compartida pero deja pay() abstracto. OnlinePix concreta completa la implementación; una subclase abstracta no tiene que implementar todos los métodos abstractos heredados.',
'Sottoclasse astratta intermedia: OnlinePayment aggiunge dati condivisi ma lascia pay() astratto. OnlinePix concreta completa l’implementazione; una sottoclasse astratta non deve implementare tutti i metodi astratti ereditati.',
'Abstrakte Zwischenklasse: OnlinePayment ergänzt gemeinsame Daten, lässt pay() aber abstrakt. Das konkrete OnlinePix vervollständigt die Implementierung; eine abstrakte Unterklasse muss nicht alle geerbten abstrakten Methoden implementieren.',
'Subclasse abstrata intermediária: OnlinePayment adiciona dados compartilhados, mas deixa pay() abstrato. OnlinePix concreta completa a implementação; uma subclasse abstrata não precisa implementar todos os métodos abstratos herdados.'
],project('Payment payment = new OnlinePix(1200);\npayment.pay();\npayment.receipt();','Online Pix simulated\nReceipt: 1200',{Payment:payment,OnlinePayment:`public abstract class OnlinePayment extends Payment {
    protected OnlinePayment(int cents) { super(cents); }
    public String channel() { return "Online"; }
}`,OnlinePix:`public class OnlinePix extends OnlinePayment {
    public OnlinePix(int cents) { super(cents); }
    @Override public void pay() { System.out.println(channel() + " Pix simulated"); }
}`})),
card([
'An abstract class without abstract methods: abstract can be used solely to prevent direct construction even if every method has a body. DemoPayment inherits the existing receipt() behavior without overriding anything.',
'Classe abstraite sans méthodes abstraites : abstract peut seulement empêcher l’instanciation directe, même si toutes les méthodes ont un corps. DemoPayment hérite de receipt() sans rien redéfinir.',
'Clase abstracta sin métodos abstractos: abstract puede impedir únicamente la construcción directa aunque todos los métodos tengan cuerpo. DemoPayment hereda receipt() sin sobrescribir nada.',
'Classe astratta senza metodi astratti: abstract può servire solo a impedire l’istanziazione diretta anche quando tutti i metodi hanno un corpo. DemoPayment eredita receipt() senza ridefinire nulla.',
'Abstrakte Klasse ohne abstrakte Methoden: abstract kann allein die direkte Instanziierung verhindern, obwohl alle Methoden einen Rumpf haben. DemoPayment erbt receipt(), ohne etwas zu überschreiben.',
'Classe abstrata sem métodos abstratos: abstract pode impedir apenas a instanciação direta mesmo quando todos os métodos têm corpo. DemoPayment herda receipt() sem sobrescrever nada.'
],project('new DemoPayment().receipt();','Demo receipt',{PaymentBase:`public abstract class PaymentBase {
    public void receipt() { System.out.println("Demo receipt"); }
}`,DemoPayment:`public class DemoPayment extends PaymentBase {}`})),
card([
'Depend on the abstraction: A method show(Payment payment) accepts any concrete subclass and calls only the common contract. Passing Pix and Card demonstrates reusable calling code that does not branch on concrete types.',
'Dépendre de l’abstraction : show(Payment payment) accepte chaque sous-classe concrète et appelle seulement le contrat commun. Passer Pix puis Card démontre un code appelant réutilisable sans branchement sur les types concrets.',
'Depender de la abstracción: show(Payment payment) acepta cualquier subclase concreta y llama solo al contrato común. Pasar Pix y Card demuestra código llamador reutilizable sin ramificar según tipos concretos.',
'Dipendere dall’astrazione: show(Payment payment) accetta qualsiasi sottoclasse concreta e chiama solo il contratto comune. Passare Pix e Card dimostra codice chiamante riutilizzabile senza ramificazioni per tipo concreto.',
'Von Abstraktion abhängen: show(Payment payment) akzeptiert jede konkrete Unterklasse und nutzt nur den gemeinsamen Vertrag. Pix und Card zeigen wiederverwendbaren Aufrufercode ohne Verzweigung nach konkreten Typen.',
'Depender da abstração: show(Payment payment) aceita qualquer subclasse concreta e chama apenas o contrato comum. Passar Pix e Card demonstra código chamador reutilizável sem ramificar por tipos concretos.'
],project('PaymentService service = new PaymentService();\nservice.show(new Pix(500));\nservice.show(new Card(600));','Pix simulated: 500\nCard simulated: 600',{Payment:payment,Pix:pix,Card:cardPayment,PaymentService:`public class PaymentService {
    public void show(Payment payment) { payment.pay(); }
}`}))
],
'jp-payment-workflow':[
card([
'Guard clause: execute(-100) checks cents <= 0 and returns immediately. The invalid amount is rejected before Paid can appear; putting validation first prevents side effects for invalid inputs.',
'Clause de garde : execute(-100) vérifie cents <= 0 et retourne immédiatement. Le montant invalide est refusé avant l’affichage de Paid ; vérifier en premier évite les effets pour des entrées invalides.',
'Cláusula de guarda: execute(-100) comprueba cents <= 0 y retorna inmediatamente. El importe inválido se rechaza antes de mostrar Paid; validar primero evita efectos de entradas inválidas.',
'Clausola di guardia: execute(-100) verifica cents <= 0 e ritorna subito. L’importo invalido viene rifiutato prima di Paid; validare all’inizio evita effetti per input errati.',
'Guard-Klausel: execute(-100) prüft cents <= 0 und kehrt sofort zurück. Der ungültige Betrag wird vor der Ausgabe Paid abgelehnt; frühzeitige Validierung verhindert unerwünschte Effekte.',
'Cláusula de guarda: execute(-100) verifica cents <= 0 e retorna imediatamente. O valor inválido é rejeitado antes de Paid aparecer; validar primeiro evita efeitos de entradas inválidas.'
],0),
card([
'Template method: Payment.execute() defines a fixed sequence: validate, call the subclass-specific pay(), then display Receipt. Declaring execute() final prevents the child from replacing this common ordering.',
'Méthode template : Payment.execute() définit une séquence fixe : valider, appeler pay() propre à la sous-classe, puis afficher Receipt. Déclarer execute() final empêche l’enfant de remplacer cet ordre commun.',
'Método plantilla: Payment.execute() define una secuencia fija: validar, llamar pay() de la subclase y mostrar Receipt. Declarar execute() final impide al hijo reemplazar ese orden común.',
'Metodo template: Payment.execute() definisce una sequenza fissa: convalidare, chiamare pay() della sottoclasse e mostrare Receipt. Dichiarare execute() final impedisce al figlio di sostituire l’ordine comune.',
'Schablonenmethode: Payment.execute() definiert eine feste Reihenfolge: validieren, das spezifische pay() aufrufen, dann Receipt anzeigen. final verhindert, dass die Unterklasse diese gemeinsame Reihenfolge ersetzt.',
'Método template: Payment.execute() define uma sequência fixa: validar, chamar pay() específico da subclasse e exibir Receipt. Declarar execute() final impede o filho de substituir essa ordem comum.'
],1),
card([
'Subclass hook: Card provides pay(int cents), while the parent owns execute() and decides when pay() may run. execute(100) reaches Card: 100 only because 100 is positive; this is not a real card payment.',
'Point d’extension : Card fournit pay(int cents), tandis que le parent possède execute() et décide quand pay() s’exécute. execute(100) affiche Card: 100 seulement car 100 est positif ; aucun paiement réel.',
'Punto de extensión: Card proporciona pay(int cents), mientras el padre controla execute() y cuándo corre pay(). execute(100) llega a Card: 100 solo porque 100 es positivo; no es un pago real.',
'Punto di estensione: Card fornisce pay(int cents), mentre il padre controlla execute() e quando eseguire pay(). execute(100) arriva a Card: 100 solo perché 100 è positivo; non è un pagamento reale.',
'Erweiterungspunkt: Card stellt pay(int cents) bereit, während der Elternteil execute() besitzt und bestimmt, wann pay() läuft. execute(100) erreicht Card: 100 nur bei positivem Betrag; keine echte Kartenzahlung.',
'Ponto de extensão: Card fornece pay(int cents), enquanto o pai controla execute() e quando pay() pode rodar. execute(100) chega a Card: 100 somente porque 100 é positivo; não é pagamento real.'
],2),
card([
'Success path: A positive amount reaches the simulated Pix step; pay() returns true and a receipt is printed with the amount. This shows validation, simulated processing and receipt in one execution.',
'Chemin de réussite : un montant positif atteint l’étape Pix simulée ; pay() renvoie true et un reçu affiche le montant. Une exécution montre validation, traitement simulé et reçu.',
'Ruta de éxito: Un importe positivo llega al paso Pix simulado; pay() devuelve true y se imprime el recibo con el importe. Una ejecución muestra validación, proceso simulado y recibo.',
'Percorso di successo: un importo positivo raggiunge il passo Pix simulato; pay() restituisce true e una ricevuta mostra l’importo. Un’esecuzione mostra validazione, elaborazione simulata e ricevuta.',
'Erfolgspfad: Ein positiver Betrag erreicht den simulierten Pix-Schritt; pay() liefert true und ein Beleg mit dem Betrag wird ausgegeben. Ein Durchlauf zeigt Validierung, Simulation und Beleg.',
'Caminho de sucesso: um valor positivo chega à etapa Pix simulada; pay() retorna true e um recibo exibe o valor. Uma execução mostra validação, processamento simulado e recibo.'
],workflows('Payment payment = new Pix();\npayment.execute(750);','Pix simulated: 750\nReceipt: 750')),
card([
'Zero boundary: Zero is not a positive amount. execute(0) prints Invalid amount and returns before processing or printing a receipt; testing zero catches the difference between < 0 and <= 0.',
'Limite zéro : zéro n’est pas un montant positif. execute(0) affiche Invalid amount puis retourne avant traitement ou reçu ; tester zéro révèle la différence entre < 0 et <= 0.',
'Límite cero: Cero no es un importe positivo. execute(0) imprime Invalid amount y retorna antes de procesar o emitir recibo; probar cero distingue < 0 de <= 0.',
'Limite zero: zero non è un importo positivo. execute(0) stampa Invalid amount e ritorna prima dell’elaborazione o ricevuta; testare zero distingue < 0 da <= 0.',
'Nullgrenze: Null ist kein positiver Betrag. execute(0) zeigt Invalid amount und kehrt vor Verarbeitung oder Beleg zurück; ein Nulltest unterscheidet < 0 von <= 0.',
'Limite zero: zero não é valor positivo. execute(0) imprime Invalid amount e retorna antes de processar ou emitir recibo; testar zero diferencia < 0 de <= 0.'
],workflows('Payment payment = new Pix();\npayment.execute(0);','Invalid amount')),
card([
'Declined processing: A positive amount may still exceed the card’s simulated available limit. pay() returns false, and execute() prints Declined without a receipt; validation success is not the same as processing success.',
'Traitement refusé : un montant positif peut dépasser la limite disponible simulée. pay() renvoie false et execute() affiche Declined sans reçu ; validation réussie ne signifie pas traitement réussi.',
'Proceso rechazado: Un importe positivo aún puede superar el límite disponible simulado. pay() devuelve false y execute() imprime Declined sin recibo; validar no equivale a procesar correctamente.',
'Elaborazione rifiutata: un importo positivo può superare il limite simulato disponibile. pay() restituisce false ed execute() stampa Declined senza ricevuta; successo della validazione non significa successo dell’elaborazione.',
'Verarbeitung abgelehnt: Ein positiver Betrag kann das simulierte verfügbare Limit überschreiten. pay() liefert false und execute() zeigt Declined ohne Beleg; erfolgreiche Validierung bedeutet nicht erfolgreiche Verarbeitung.',
'Processamento recusado: um valor positivo ainda pode superar o limite simulado disponível. pay() retorna false e execute() imprime Declined sem recibo; validar não significa processar com sucesso.'
],workflows('Payment payment = new Card(2000);\npayment.execute(2500);','Declined')),
card([
'Exact available limit: The Card hook rejects only cents > availableCents, permitting an amount exactly equal to the limit. Processing 2000 with a simulated available limit of 2000 prints the receipt.',
'Limite disponible exacte : le point d’extension Card refuse uniquement cents > availableCents, permettant un montant égal à la limite. Traiter 2000 avec une limite simulée de 2000 affiche le reçu.',
'Límite disponible exacto: El hook de Card rechaza solo cents > availableCents, permitiendo igualdad con el límite. Procesar 2000 con límite simulado de 2000 imprime el recibo.',
'Limite disponibile esatto: il metodo Card rifiuta solo cents > availableCents, consentendo un importo pari al limite. Elaborare 2000 con limite simulato di 2000 stampa la ricevuta.',
'Exakte verfügbare Grenze: Card lehnt nur cents > availableCents ab; Gleichheit ist erlaubt. Die Verarbeitung von 2000 bei einem simulierten Limit von 2000 gibt den Beleg aus.',
'Limite disponível exato: o hook Card rejeita somente cents > availableCents, permitindo igualdade ao limite. Processar 2000 com limite simulado de 2000 imprime o recibo.'
],workflows('Payment payment = new Card(2000);\npayment.execute(2000);','Card simulated: 2000\nReceipt: 2000')),
card([
'One workflow, multiple providers: Both implementations inherit final execute() and supply only their differing simulated pay() logic. The same calling loop handles both, preserving the order of steps without duplicating validation.',
'Un flux, plusieurs implémentations : les deux héritent de execute() final et fournissent seulement leur logique pay() simulée. Une même boucle les traite, conservant l’ordre sans dupliquer la validation.',
'Un flujo, varios proveedores: Ambos heredan execute() final y proporcionan solo su lógica pay() simulada. El mismo bucle maneja ambos, manteniendo el orden sin duplicar validación.',
'Un flusso, più implementazioni: entrambe ereditano execute() final e forniscono soltanto la propria logica pay() simulata. Lo stesso ciclo gestisce entrambe, mantenendo l’ordine senza duplicare validazione.',
'Ein Ablauf, mehrere Anbieter: Beide erben final execute() und liefern nur ihre unterschiedliche simulierte pay()-Logik. Dieselbe Schleife behandelt beide und bewahrt die Reihenfolge ohne doppelte Validierung.',
'Um fluxo, vários provedores: ambos herdam execute() final e fornecem apenas sua lógica pay() simulada. O mesmo laço trata ambos, mantendo a ordem sem duplicar validação.'
],workflows('Payment[] methods = {new Pix(), new Card(1500)};\nfor (Payment payment : methods) payment.execute(1000);','Pix simulated: 1000\nReceipt: 1000\nCard simulated: 1000\nReceipt: 1000')),
card([
'Hook visibility: protected pay() expresses an internal extension point for subclasses, whereas execute() is the public entry point. A new Voucher implementation returns true only for its simple simulated rule.',
'Visibilité du point d’extension : protected pay() exprime un point interne aux sous-classes, tandis que execute() est l’entrée publique. Voucher renvoie true uniquement pour sa règle simulée simple.',
'Visibilidad del hook: protected pay() expresa un punto de extensión interno para subclases, mientras execute() es la entrada pública. Voucher devuelve true solo para su regla simulada sencilla.',
'Visibilità del punto di estensione: protected pay() esprime un metodo interno per sottoclassi; execute() è l’ingresso pubblico. Voucher restituisce true solo per la sua semplice regola simulata.',
'Sichtbarkeit des Erweiterungspunkts: protected pay() beschreibt einen internen Punkt für Unterklassen; execute() ist der öffentliche Einstieg. Voucher gibt nur gemäß seiner einfachen simulierten Regel true zurück.',
'Visibilidade do hook: protected pay() expressa um ponto interno para subclasses, enquanto execute() é a entrada pública. Voucher retorna true somente para sua regra simulada simples.'
],project('Payment voucher = new Voucher();\nvoucher.execute(500);\nvoucher.execute(600);','Voucher simulated\nReceipt: 500\nDeclined',{Payment:workflow,Voucher:`public class Voucher extends Payment {
    @Override protected boolean pay(int cents) {
        if (cents != 500) return false;
        System.out.println("Voucher simulated");
        return true;
    }
}`})),
card([
'Count processing attempts: A test double records every invocation of the hook. Calling execute(-10) and execute(0) must not increment it; one valid execution prints one receipt and the counter proves validation ran first.',
'Compter les tentatives : un double de test enregistre chaque appel du point d’extension. execute(-10) et execute(0) ne doivent pas l’incrémenter ; une exécution valide imprime un reçu et le compteur prouve la validation préalable.',
'Contar intentos: Un doble de prueba registra cada llamada al hook. execute(-10) y execute(0) no deben incrementarlo; una ejecución válida imprime un recibo y el contador prueba la validación previa.',
'Contare i tentativi: un oggetto di test registra ogni chiamata al punto di estensione. execute(-10) ed execute(0) non devono incrementarlo; un’esecuzione valida stampa una ricevuta e il contatore dimostra la validazione precedente.',
'Versuche zählen: Ein Test-Dummy zählt jeden Aufruf des Erweiterungspunkts. execute(-10) und execute(0) dürfen ihn nicht erhöhen; ein gültiger Ablauf erzeugt einen Beleg und der Zähler belegt die frühere Validierung.',
'Contar tentativas: um dublê de teste registra cada chamada ao hook. execute(-10) e execute(0) não devem incrementá-lo; uma execução válida imprime recibo e o contador prova a validação prévia.'
],project('FakePayment payment = new FakePayment();\npayment.execute(-10);\npayment.execute(0);\npayment.execute(100);\nSystem.out.println("Attempts: " + payment.getAttempts());','Invalid amount\nInvalid amount\nReceipt: 100\nAttempts: 1',{Payment:workflow,FakePayment:`public class FakePayment extends Payment {
    private int attempts;
    @Override protected boolean pay(int cents) {
        attempts++;
        return true;
    }
    public int getAttempts() { return attempts; }
}`})),
card([
'Report a result to the caller: A workflow may return a boolean instead of forcing its caller to interpret console text. Here execute() returns false for invalid amounts, true after successful simulation, and the caller chooses the message.',
'Renvoyer un résultat : le flux peut renvoyer un boolean au lieu d’obliger l’appelant à interpréter le texte console. execute() renvoie false pour les montants invalides, true après simulation réussie, et l’appelant choisit le message.',
'Devolver un resultado: Un flujo puede retornar boolean en vez de obligar al llamador a interpretar texto de consola. execute() devuelve false para importes inválidos y true tras simulación exitosa; el llamador elige el mensaje.',
'Restituire un risultato: un flusso può restituire boolean anziché costringere il chiamante a interpretare testo console. execute() restituisce false per importi invalidi e true dopo simulazione riuscita; il chiamante sceglie il messaggio.',
'Ergebnis zurückgeben: Ein Ablauf kann boolean liefern, statt den Aufrufer Konsolentext interpretieren zu lassen. execute() liefert false für ungültige Beträge und true nach erfolgreicher Simulation; der Aufrufer wählt die Meldung.',
'Retornar resultado: um fluxo pode retornar boolean em vez de obrigar o chamador a interpretar texto do console. execute() retorna false para valores inválidos e true após simulação bem-sucedida; o chamador escolhe a mensagem.'
],project('Payment payment = new Pix();\nSystem.out.println(payment.execute(0) ? "Success" : "Rejected");\nSystem.out.println(payment.execute(100) ? "Success" : "Rejected");','Rejected\nSuccess',{Payment:`public abstract class Payment {
    public final boolean execute(int cents) {
        if (cents <= 0) return false;
        return pay(cents);
    }
    protected abstract boolean pay(int cents);
}`,Pix:`public class Pix extends Payment {
    @Override protected boolean pay(int cents) { return true; }
}`})),
card([
'Failure interrupts the sequence: If the hook throws an exception rather than returning false, execute() does not reach its receipt statement. The caller handles the simulated service error explicitly; real systems need additional failure handling and persistence.',
'Une exception interrompt le flux : si le point d’extension lève une exception au lieu de renvoyer false, execute() n’atteint pas son reçu. L’appelant traite explicitement l’erreur de service simulée ; les systèmes réels exigent aussi gestion et persistance des défaillances.',
'El fallo interrumpe la secuencia: Si el hook lanza excepción en vez de devolver false, execute() no alcanza la impresión del recibo. El llamador maneja explícitamente el error simulado de servicio; los sistemas reales requieren gestión y persistencia de fallos.',
'Il fallimento interrompe il flusso: se il metodo lancia un’eccezione anziché restituire false, execute() non raggiunge la ricevuta. Il chiamante gestisce esplicitamente l’errore simulato; i sistemi reali richiedono ulteriori gestione e persistenza degli errori.',
'Fehler unterbricht den Ablauf: Wirft der Erweiterungspunkt eine Ausnahme statt false zurückzugeben, erreicht execute() die Beleganweisung nicht. Der Aufrufer behandelt den simulierten Dienstfehler explizit; reale Systeme benötigen weitere Fehlerbehandlung und Persistenz.',
'Falha interrompe o fluxo: se o hook lança exceção em vez de retornar false, execute() não chega à instrução do recibo. O chamador trata explicitamente o erro de serviço simulado; sistemas reais precisam de tratamento e persistência adicionais.'
],project('Payment payment = new OfflinePayment();\ntry { payment.execute(500); } catch (IllegalStateException e) { System.out.println(e.getMessage()); }','Simulated service unavailable',{Payment:workflow,OfflinePayment:`public class OfflinePayment extends Payment {
    @Override protected boolean pay(int cents) {
        throw new IllegalStateException("Simulated service unavailable");
    }
}`}))
]
} satisfies ExpansionPack;

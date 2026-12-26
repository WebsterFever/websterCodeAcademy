import {card,main,util,type ExpansionPack} from './types';

export default {
'jp-interface': [
card([
"An interface is a contract: Payment declares pay() without saying how a payment is processed. The Pix class supplies that behavior, so invoking pay() on the Payment reference prints Pix.",
"Une interface est un contrat : Payment déclare pay() sans définir comment payer. La classe Pix fournit le comportement, donc appeler pay() via Payment affiche Pix.",
"Una interfaz es un contrato: Payment declara pay() sin definir cómo pagar. La clase Pix aporta el comportamiento, así que llamar a pay() mediante Payment muestra Pix.",
"Un'interfaccia è un contratto: Payment dichiara pay() senza definire come pagare. La classe Pix fornisce il comportamento, quindi chiamare pay() tramite Payment stampa Pix.",
"Ein Interface ist ein Vertrag: Payment deklariert pay(), ohne den Bezahlvorgang festzulegen. Pix liefert die Implementierung, daher gibt pay() über die Payment-Referenz Pix aus.",
"Uma interface é um contrato: Payment declara pay() sem definir como pagar. A classe Pix fornece o comportamento, então chamar pay() pela referência Payment imprime Pix."
],0),
card([
"The implements keyword makes Card promise to implement the abstract methods in Payment. The public method pay() matches its signature, and @Override asks the compiler to verify the implementation.",
"Le mot-clé implements engage Card à implémenter les méthodes abstraites de Payment. La méthode publique pay() respecte sa signature et @Override demande au compilateur de vérifier cette implémentation.",
"La palabra implements obliga a Card a implementar los métodos abstractos de Payment. El método público pay() coincide con su firma y @Override pide al compilador verificar la implementación.",
"La parola implements impegna Card a implementare i metodi astratti di Payment. Il metodo pubblico pay() rispetta la firma e @Override chiede al compilatore di verificare l'implementazione.",
"implements verpflichtet Card, die abstrakten Methoden von Payment zu implementieren. Die öffentliche Methode pay() hat die passende Signatur; @Override lässt die Implementierung vom Compiler prüfen.",
"A palavra implements compromete Card a implementar os métodos abstratos de Payment. O método público pay() respeita a assinatura e @Override pede ao compilador que verifique a implementação."
],1),
card([
"checkout receives a Payment rather than demanding a specific Card object. The caller can pass any implementation, so the checkout method can remain unchanged when a new payment method is introduced.",
"checkout reçoit un Payment plutôt qu'un objet Card précis. L'appelant peut transmettre n'importe quelle implémentation, donc checkout peut rester inchangé lorsqu'un nouveau moyen de paiement est ajouté.",
"checkout recibe un Payment en vez de exigir un objeto Card específico. El llamador puede pasar cualquier implementación y checkout puede quedar sin cambios al introducir otro medio de pago.",
"checkout riceve un Payment invece di pretendere un oggetto Card specifico. Chi lo chiama può passare qualsiasi implementazione e checkout può restare invariato quando si aggiunge un nuovo metodo di pagamento.",
"checkout erwartet Payment statt eines konkreten Card-Objekts. Der Aufrufer kann jede Implementierung übergeben; bei einer neuen Zahlungsart muss checkout nicht geändert werden.",
"checkout recebe um Payment em vez de exigir um objeto Card específico. Quem chama pode passar qualquer implementação, portanto checkout pode continuar igual quando um novo meio de pagamento for adicionado."
],2),
card([
"A contract can require several methods, including validation and execution. Call isValid before pay so a negative amount never reaches the processing step; the simulation prints only the rejection for that amount.",
"Un contrat peut exiger plusieurs méthodes, dont la validation et l'exécution. Appelez isValid avant pay pour qu'un montant négatif ne soit jamais traité ; la simulation affiche seulement le refus pour ce montant.",
"Un contrato puede exigir varios métodos, incluidas la validación y la ejecución. Llama a isValid antes de pay para que un importe negativo nunca se procese; la simulación muestra solo el rechazo de ese importe.",
"Un contratto può richiedere più metodi, tra cui validazione ed esecuzione. Chiama isValid prima di pay affinché un importo negativo non venga elaborato; la simulazione stampa solo il rifiuto di quell'importo.",
"Ein Vertrag kann mehrere Methoden für Prüfung und Ausführung verlangen. Rufe isValid vor pay auf, damit negative Beträge nicht verarbeitet werden; für diesen Betrag zeigt die Simulation nur die Ablehnung.",
"Um contrato pode exigir vários métodos, incluindo validação e execução. Chame isValid antes de pay para que um valor negativo nunca seja processado; a simulação imprime somente a rejeição para esse valor."
],main('Payment payment = new Pix();\nfor (int cents : new int[]{-100, 250}) {\n    if (payment.isValid(cents)) payment.pay(cents);\n    else System.out.println("Invalid");\n}','Invalid\nPix: 250','interface Payment {\n    boolean isValid(int cents);\n    void pay(int cents);\n}\nstatic class Pix implements Payment {\n    public boolean isValid(int cents) { return cents > 0; }\n    public void pay(int cents) { System.out.println("Pix: " + cents); }\n}')),
card([
"Interface methods can take arguments and return a result. Here the caller passes cents to fee(), receives an int and adds it to the original amount; the calculation is a simulated fee, not a real price.",
"Les méthodes d'interface peuvent recevoir des arguments et renvoyer un résultat. Ici l'appelant transmet des centimes à fee(), reçoit un int et l'ajoute au montant initial ; les frais sont simulés.",
"Los métodos de una interfaz pueden recibir argumentos y devolver resultados. Aquí el llamador pasa centavos a fee(), recibe un int y lo suma al importe inicial; la comisión es simulada.",
"I metodi dell'interfaccia possono ricevere argomenti e restituire risultati. Qui chi chiama passa centesimi a fee(), riceve un int e lo aggiunge all'importo iniziale; il costo è simulato.",
"Interface-Methoden können Argumente annehmen und Ergebnisse zurückgeben. Hier übergibt der Aufrufer Cent an fee(), erhält ein int und addiert es zum Ausgangsbetrag; die Gebühr ist simuliert.",
"Métodos de interface podem receber argumentos e retornar resultados. Aqui quem chama passa centavos para fee(), recebe um int e soma ao valor original; a taxa é simulada."
],main('FeePolicy policy = new FixedFee();\nint cents = 1000;\nSystem.out.println(cents + policy.fee(cents));','1025','interface FeePolicy { int fee(int cents); }\nstatic class FixedFee implements FeePolicy {\n    public int fee(int cents) { return 25; }\n}')),
card([
"A default method has a body in the interface, allowing implementations to reuse a common operation. Pix implements pay() but inherits receipt(), which prints the standard receipt without duplicate code.",
"Une méthode default possède un corps dans l'interface et permet de réutiliser une opération commune. Pix implémente pay() mais hérite de receipt(), qui affiche le reçu standard sans code dupliqué.",
"Un método default tiene cuerpo en la interfaz y permite reutilizar una operación común. Pix implementa pay() pero hereda receipt(), que muestra el recibo estándar sin duplicar código.",
"Un metodo default ha un corpo nell'interfaccia e permette di riutilizzare un'operazione comune. Pix implementa pay() ma eredita receipt(), che stampa la ricevuta standard senza duplicare codice.",
"Eine default-Methode hat einen Rumpf im Interface und ermöglicht gemeinsame Funktionalität. Pix implementiert pay(), erbt aber receipt(), welches den Standardbeleg ohne doppelten Code ausgibt.",
"Um método default tem corpo na interface e permite reutilizar uma operação comum. Pix implementa pay(), mas herda receipt(), que imprime o recibo padrão sem duplicar código."
],main('Payment payment = new Pix();\npayment.pay();\npayment.receipt();','Pix\nReceipt issued','interface Payment {\n    void pay();\n    default void receipt() { System.out.println("Receipt issued"); }\n}\nstatic class Pix implements Payment {\n    public void pay() { System.out.println("Pix"); }\n}')),
card([
"An interface may also provide static utility methods. Unlike default methods, call isPositive on the interface name Payment, not on an instance; it checks the amount without needing a payment object.",
"Une interface peut aussi fournir des méthodes utilitaires static. Contrairement aux méthodes default, appelez isPositive sur le nom Payment, pas sur une instance ; elle vérifie le montant sans objet de paiement.",
"Una interfaz también puede proporcionar métodos utilitarios static. A diferencia de los métodos default, llama a isPositive sobre el nombre Payment, no una instancia; comprueba el importe sin necesitar un objeto de pago.",
"Un'interfaccia può offrire anche metodi di utilità static. A differenza dei metodi default, chiama isPositive sul nome Payment, non su un'istanza; verifica l'importo senza un oggetto di pagamento.",
"Ein Interface kann auch static-Hilfsmethoden bereitstellen. Anders als default-Methoden rufst du isPositive über den Namen Payment auf, nicht über eine Instanz; die Betragsprüfung benötigt kein Zahlungsobjekt.",
"Uma interface também pode fornecer métodos utilitários static. Ao contrário dos métodos default, chame isPositive pelo nome Payment, não por uma instância; ele verifica o valor sem precisar de um objeto de pagamento."
],main('System.out.println(Payment.isPositive(500));\nSystem.out.println(Payment.isPositive(0));','true\nfalse','interface Payment {\n    static boolean isPositive(int cents) { return cents > 0; }\n}')),
card([
"Fields declared in an interface are implicitly public static final constants. Access MIN_CENTS by the interface name; it is a shared rule and not a mutable per-payment field.",
"Les champs déclarés dans une interface sont implicitement des constantes public static final. Accédez à MIN_CENTS via le nom de l'interface ; c'est une règle partagée, pas un champ mutable de chaque paiement.",
"Los campos declarados en una interfaz son implícitamente constantes public static final. Accede a MIN_CENTS mediante el nombre de la interfaz; es una regla compartida, no un campo mutable de cada pago.",
"I campi dichiarati in un'interfaccia sono implicitamente costanti public static final. Accedi a MIN_CENTS tramite il nome dell'interfaccia; è una regola condivisa, non un campo mutabile del singolo pagamento.",
"Felder in Interfaces sind implizit public static final-Konstanten. Greife auf MIN_CENTS über den Interface-Namen zu; es ist eine gemeinsame Regel, kein veränderliches Feld pro Zahlung.",
"Campos declarados em uma interface são implicitamente constantes public static final. Acesse MIN_CENTS pelo nome da interface; é uma regra compartilhada, não um campo mutável de cada pagamento."
],main('System.out.println(Payment.MIN_CENTS);\nSystem.out.println(25 >= Payment.MIN_CENTS);','100\nfalse','interface Payment { int MIN_CENTS = 100; }')),
card([
"A class can implement multiple interfaces, each representing a separate capability. Terminal implements Payment and Receipt, so the same object can be passed to code that needs either contract.",
"Une classe peut implémenter plusieurs interfaces, chacune représentant une capacité distincte. Terminal implémente Payment et Receipt, donc le même objet peut être transmis à du code qui exige l'un ou l'autre contrat.",
"Una clase puede implementar varias interfaces, cada una con una capacidad distinta. Terminal implementa Payment y Receipt, por lo que el mismo objeto puede pasarse a código que necesite cualquiera de esos contratos.",
"Una classe può implementare più interfacce, ciascuna per una capacità distinta. Terminal implementa Payment e Receipt, quindi lo stesso oggetto può essere passato a codice che richiede uno dei due contratti.",
"Eine Klasse kann mehrere Interfaces mit unterschiedlichen Fähigkeiten implementieren. Terminal implementiert Payment und Receipt; dasselbe Objekt kann an Code mit einem der beiden Verträge übergeben werden.",
"Uma classe pode implementar várias interfaces, cada uma representando uma capacidade diferente. Terminal implementa Payment e Receipt, então o mesmo objeto pode ser passado a código que exige qualquer um dos contratos."
],main('Terminal terminal = new Terminal();\nPayment payment = terminal;\nReceipt receipt = terminal;\npayment.pay();\nreceipt.print();','Paid\nReceipt','interface Payment { void pay(); }\ninterface Receipt { void print(); }\nstatic class Terminal implements Payment, Receipt {\n    public void pay() { System.out.println("Paid"); }\n    public void print() { System.out.println("Receipt"); }\n}')),
card([
"Interfaces use extends to build a more specialized contract. RefundablePayment inherits pay() from Payment and adds refund(); a concrete implementation must supply both methods.",
"Les interfaces utilisent extends pour créer un contrat plus spécialisé. RefundablePayment hérite de pay() dans Payment et ajoute refund() ; une implémentation concrète doit fournir les deux méthodes.",
"Las interfaces usan extends para crear un contrato más especializado. RefundablePayment hereda pay() de Payment y añade refund(); una implementación concreta debe proporcionar ambos métodos.",
"Le interfacce usano extends per creare un contratto più specializzato. RefundablePayment eredita pay() da Payment e aggiunge refund(); un'implementazione concreta deve fornire entrambi i metodi.",
"Interfaces verwenden extends für speziellere Verträge. RefundablePayment erbt pay() von Payment und ergänzt refund(); eine konkrete Implementierung muss beide Methoden bereitstellen.",
"Interfaces usam extends para criar um contrato mais especializado. RefundablePayment herda pay() de Payment e adiciona refund(); uma implementação concreta deve fornecer ambos os métodos."
],main('RefundablePayment payment = new Card();\npayment.pay();\npayment.refund();','Paid\nRefunded','interface Payment { void pay(); }\ninterface RefundablePayment extends Payment { void refund(); }\nstatic class Card implements RefundablePayment {\n    public void pay() { System.out.println("Paid"); }\n    public void refund() { System.out.println("Refunded"); }\n}')),
card([
"An interface cannot be directly instantiated because it is a contract rather than a complete object type. A Payment reference can be null, but attempting payment.pay() then would throw NullPointerException; the guard avoids that.",
"Une interface ne peut pas être instanciée directement car c'est un contrat et non un type d'objet complet. Une référence Payment peut être null, mais payment.pay() déclencherait alors NullPointerException ; la condition évite cela.",
"No se puede instanciar directamente una interfaz porque es un contrato, no un tipo de objeto completo. Una referencia Payment puede ser null, pero payment.pay() produciría NullPointerException; la comprobación lo evita.",
"Un'interfaccia non può essere istanziata direttamente perché è un contratto, non un tipo di oggetto completo. Un riferimento Payment può essere null, ma payment.pay() genererebbe NullPointerException; il controllo lo evita.",
"Ein Interface kann nicht direkt instanziiert werden, weil es einen Vertrag und keinen vollständigen Objekttyp darstellt. Eine Payment-Referenz kann null sein; payment.pay() würde dann NullPointerException auslösen, was die Prüfung verhindert.",
"Uma interface não pode ser instanciada diretamente porque representa um contrato, não um tipo de objeto completo. Uma referência Payment pode ser null, mas payment.pay() lançaria NullPointerException; a verificação evita isso."
],main('Payment payment = null;\n// Payment another = new Payment(); // does not compile\nif (payment == null) System.out.println("Choose a method first");\nelse payment.pay();','Choose a method first','interface Payment { void pay(); }')),
card([
"An abstract class can store common instance fields, while an interface describes a capability. Card inherits cents through BasePayment and implements Payment; this combines shared state with a common payment contract.",
"Une classe abstraite peut stocker des champs d'instance communs, tandis qu'une interface décrit une capacité. Card hérite de cents via BasePayment et implémente Payment ; on combine ainsi l'état commun et le contrat.",
"Una clase abstracta puede almacenar campos de instancia comunes, mientras una interfaz describe una capacidad. Card hereda cents de BasePayment e implementa Payment; así se combinan estado común y contrato.",
"Una classe astratta può conservare campi di istanza comuni, mentre un'interfaccia descrive una capacità. Card eredita cents da BasePayment e implementa Payment; si combinano stato comune e contratto.",
"Eine abstrakte Klasse kann gemeinsame Instanzfelder speichern; ein Interface beschreibt eine Fähigkeit. Card erbt cents über BasePayment und implementiert Payment; gemeinsamer Zustand und Vertrag werden kombiniert.",
"Uma classe abstrata pode armazenar campos de instância comuns, enquanto uma interface descreve uma capacidade. Card herda cents de BasePayment e implementa Payment; assim se combinam estado compartilhado e contrato."
],main('Payment payment = new Card(300);\npayment.pay();','Card: 300','interface Payment { void pay(); }\nstatic abstract class BasePayment {\n    protected final int cents;\n    BasePayment(int cents) { this.cents = cents; }\n}\nstatic class Card extends BasePayment implements Payment {\n    Card(int cents) { super(cents); }\n    public void pay() { System.out.println("Card: " + cents); }\n}'))
],
'jp-interface-service': [
card([
"A service that depends on Payment can focus on its workflow rather than the concrete payment implementation. execute receives the interface, delegates to pay(), and the supplied Pix object determines the output.",
"Un service qui dépend de Payment peut se concentrer sur son déroulement plutôt que sur l'implémentation concrète. execute reçoit l'interface, délègue à pay() et l'objet Pix fourni détermine la sortie.",
"Un servicio que depende de Payment puede centrarse en su flujo y no en la implementación concreta. execute recibe la interfaz, delega en pay() y el objeto Pix proporcionado determina la salida.",
"Un servizio che dipende da Payment può concentrarsi sul suo flusso anziché sull'implementazione concreta. execute riceve l'interfaccia, delega a pay() e l'oggetto Pix fornito determina l'output.",
"Ein Service, der von Payment abhängt, konzentriert sich auf seinen Ablauf statt auf konkrete Implementierungen. execute erhält das Interface, delegiert an pay(), und das übergebene Pix-Objekt bestimmt die Ausgabe.",
"Um serviço que depende de Payment pode focar no fluxo em vez da implementação concreta. execute recebe a interface, delega para pay() e o objeto Pix recebido determina a saída."
],0),
card([
"Pass two different implementations to the exact same service method. No change inside execute is necessary; the variable's interface type guarantees the methods while the object determines the behavior.",
"Transmettez deux implémentations différentes à la même méthode du service. Aucun changement dans execute n'est nécessaire ; le type interface garantit les méthodes alors que l'objet détermine le comportement.",
"Pasa dos implementaciones diferentes al mismo método del servicio. No hace falta cambiar execute; el tipo interfaz garantiza los métodos mientras que el objeto determina el comportamiento.",
"Passa due implementazioni diverse allo stesso metodo del servizio. Non occorre modificare execute; il tipo interfaccia garantisce i metodi mentre l'oggetto determina il comportamento.",
"Übergib zwei verschiedene Implementierungen an dieselbe Service-Methode. execute bleibt unverändert; der Interface-Typ garantiert die Methoden, das Objekt bestimmt das Verhalten.",
"Passe duas implementações diferentes para o mesmo método do serviço. Não é preciso alterar execute; o tipo da interface garante os métodos, enquanto o objeto determina o comportamento."
],1),
card([
"A fake implementation lets you test the service without performing a real payment. This one-method interface accepts a lambda that simply prints Test payment; the lambda supplies the behavior expected by execute.",
"Une fausse implémentation permet de tester le service sans effectuer de vrai paiement. Cette interface à une méthode accepte une lambda qui affiche simplement Test payment ; elle fournit le comportement attendu par execute.",
"Una implementación falsa permite probar el servicio sin realizar un pago real. Esta interfaz de un solo método acepta una lambda que muestra Test payment; la lambda aporta el comportamiento esperado por execute.",
"Una finta implementazione permette di verificare il servizio senza effettuare un vero pagamento. L'interfaccia a un metodo accetta una lambda che stampa Test payment; essa fornisce il comportamento atteso da execute.",
"Eine Scheinimplementierung ermöglicht Tests ohne echte Zahlung. Dieses Interface mit einer Methode akzeptiert ein Lambda, das Test payment ausgibt; es liefert das von execute erwartete Verhalten.",
"Uma implementação falsa permite testar o serviço sem efetuar um pagamento real. Esta interface de um método aceita uma lambda que imprime Test payment; ela fornece o comportamento esperado por execute."
],2),
card([
"Business rules belong in the workflow: reject nonpositive amounts before invoking a payment method. The guard returns early, so an invalid request does not call the processing dependency.",
"Les règles métier appartiennent au déroulement : refusez les montants non positifs avant d'appeler le moyen de paiement. La garde termine la méthode immédiatement, et une demande invalide n'appelle pas la dépendance de traitement.",
"Las reglas de negocio pertenecen al flujo: rechaza importes no positivos antes de llamar al medio de pago. La guarda termina el método de inmediato y una petición inválida no llama a la dependencia de procesamiento.",
"Le regole di business appartengono al flusso: rifiuta importi non positivi prima di chiamare il metodo di pagamento. La guardia termina subito il metodo e una richiesta non valida non chiama la dipendenza.",
"Geschäftsregeln gehören zum Ablauf: Lehne nicht positive Beträge vor dem Aufruf der Zahlungsart ab. Die Guard Clause beendet die Methode frühzeitig, sodass eine ungültige Anfrage die Verarbeitungsabhängigkeit nicht aufruft.",
"Regras de negócio pertencem ao fluxo: rejeite valores não positivos antes de chamar o meio de pagamento. A guarda termina o método antecipadamente, então uma solicitação inválida não chama a dependência de processamento."
],main('execute(new Pix(), -50);\nexecute(new Pix(), 50);','Invalid amount\nPix: 50','interface Payment { void pay(int cents); }\nstatic void execute(Payment p, int cents) {\n    if (cents <= 0) { System.out.println("Invalid amount"); return; }\n    p.pay(cents);\n}\nstatic class Pix implements Payment {\n    public void pay(int cents) { System.out.println("Pix: " + cents); }\n}')),
card([
"Different payment methods may have their own validation policy. The service checks the same isValid() contract, while each implementation owns its limits; Card rejects 500 but Pix processes it.",
"Différents moyens de paiement peuvent avoir leurs propres règles de validation. Le service vérifie le même contrat isValid(), tandis que chaque implémentation gère ses limites ; Card refuse 500 mais Pix le traite.",
"Distintos medios de pago pueden tener su propia política de validación. El servicio comprueba el mismo contrato isValid(), mientras cada implementación gestiona sus límites; Card rechaza 500 pero Pix lo procesa.",
"Diversi metodi di pagamento possono avere regole di validazione diverse. Il servizio verifica lo stesso contratto isValid(), mentre ogni implementazione gestisce i suoi limiti; Card rifiuta 500 ma Pix lo elabora.",
"Verschiedene Zahlungsarten können eigene Validierungsregeln haben. Der Service prüft denselben isValid()-Vertrag, während jede Implementierung ihre Grenzen verwaltet; Card lehnt 500 ab, Pix verarbeitet den Betrag.",
"Meios de pagamento diferentes podem ter suas próprias regras de validação. O serviço verifica o mesmo contrato isValid(), enquanto cada implementação gerencia seus limites; Card rejeita 500, mas Pix processa."
],main('execute(new Card(), 500);\nexecute(new Pix(), 500);','Rejected\nPix: 500','interface Payment {\n    boolean isValid(int cents);\n    void pay(int cents);\n}\nstatic void execute(Payment p, int cents) {\n    if (p.isValid(cents)) p.pay(cents);\n    else System.out.println("Rejected");\n}\nstatic class Card implements Payment {\n    public boolean isValid(int cents) { return cents >= 1000; }\n    public void pay(int cents) { System.out.println("Card: " + cents); }\n}\nstatic class Pix implements Payment {\n    public boolean isValid(int cents) { return cents > 0; }\n    public void pay(int cents) { System.out.println("Pix: " + cents); }\n}')),
card([
"Constructor injection supplies a dependency when creating a service. The final Payment field holds that reference, making the intended payment method explicit for the lifetime of this service object.",
"L'injection par constructeur fournit une dépendance lors de la création du service. Le champ final Payment conserve cette référence et rend explicite le moyen de paiement pour la durée de vie de cet objet.",
"La inyección por constructor suministra una dependencia al crear el servicio. El campo final Payment conserva esa referencia y hace explícito el medio de pago durante la vida de ese objeto.",
"L'iniezione tramite costruttore fornisce una dipendenza alla creazione del servizio. Il campo final Payment conserva il riferimento, rendendo esplicito il metodo di pagamento per la vita dell'oggetto.",
"Konstruktorinjektion liefert eine Abhängigkeit beim Erstellen des Services. Das final-Feld Payment hält diese Referenz fest und macht die vorgesehene Zahlungsart für die Lebensdauer des Objekts explizit.",
"A injeção pelo construtor fornece uma dependência ao criar o serviço. O campo final Payment mantém essa referência e deixa explícito o meio de pagamento durante a vida desse objeto."
],main('Service service = new Service(new Pix());\nservice.execute(100);\nservice.execute(200);','Pix: 100\nPix: 200','interface Payment { void pay(int cents); }\nstatic class Service {\n    private final Payment payment;\n    Service(Payment payment) { this.payment = payment; }\n    void execute(int cents) { payment.pay(cents); }\n}\nstatic class Pix implements Payment {\n    public void pay(int cents) { System.out.println("Pix: " + cents); }\n}')),
card([
"A fake can remember the amount it receives instead of printing or transferring anything. Checking its saved value afterward shows that the service delegated the correct amount; this is a simple test double.",
"Une fausse implémentation peut mémoriser le montant reçu plutôt que l'afficher ou le transférer. Vérifier ensuite la valeur enregistrée montre que le service a délégué le bon montant ; c'est un simple double de test.",
"Una implementación falsa puede guardar el importe recibido en vez de imprimirlo o transferirlo. Comprobar después el valor guardado demuestra que el servicio delegó el importe correcto; es un doble de prueba sencillo.",
"Una finta implementazione può memorizzare l'importo ricevuto anziché stamparlo o trasferirlo. Controllare poi il valore salvato dimostra che il servizio ha delegato l'importo corretto; è un semplice test double.",
"Eine Scheinimplementierung kann den empfangenen Betrag speichern, statt ihn auszugeben oder zu übertragen. Die anschließende Prüfung zeigt, dass der Service den richtigen Betrag delegiert hat; dies ist ein einfacher Test Double.",
"Uma implementação falsa pode guardar o valor recebido em vez de imprimir ou transferir. Verificar depois o valor armazenado mostra que o serviço delegou o valor correto; é um test double simples."
],main('FakePayment fake = new FakePayment();\nexecute(fake, 700);\nSystem.out.println(fake.received == 700);','true','interface Payment { void pay(int cents); }\nstatic void execute(Payment p, int cents) { p.pay(cents); }\nstatic class FakePayment implements Payment {\n    int received;\n    public void pay(int cents) { received = cents; }\n}')),
card([
"A processing operation can return a boolean instead of assuming success. The service prints the receipt only when pay() returns true, preventing a misleading receipt for a declined payment.",
"Une opération de traitement peut renvoyer un boolean au lieu de supposer le succès. Le service affiche le reçu uniquement si pay() renvoie true, évitant un reçu trompeur pour un paiement refusé.",
"Una operación de procesamiento puede devolver un boolean en lugar de asumir éxito. El servicio muestra el recibo solo cuando pay() devuelve true, evitando un recibo engañoso para un pago rechazado.",
"Un'operazione di elaborazione può restituire un boolean invece di presumere il successo. Il servizio stampa la ricevuta solo se pay() restituisce true, evitando una ricevuta fuorviante per un pagamento rifiutato.",
"Ein Verarbeitungsvorgang kann boolean zurückgeben, statt Erfolg vorauszusetzen. Der Service gibt den Beleg nur aus, wenn pay() true liefert; so vermeidet er einen irreführenden Beleg bei Ablehnung.",
"Uma operação de processamento pode retornar boolean em vez de presumir sucesso. O serviço imprime o recibo somente quando pay() retorna true, evitando um recibo enganoso para um pagamento recusado."
],main('execute(new Accepted());\nexecute(new Declined());','Receipt\nDeclined','interface Payment { boolean pay(); }\nstatic void execute(Payment p) {\n    if (p.pay()) System.out.println("Receipt");\n    else System.out.println("Declined");\n}\nstatic class Accepted implements Payment { public boolean pay() { return true; } }\nstatic class Declined implements Payment { public boolean pay() { return false; } }')),
card([
"Extend the application by adding a new implementation rather than editing its workflow. The Voucher method is new, but execute still accepts Payment and needs no special if for it.",
"Étendez l'application en ajoutant une implémentation au lieu de modifier son déroulement. Le moyen Voucher est nouveau, mais execute accepte toujours Payment et n'a besoin d'aucun if spécifique.",
"Amplía la aplicación añadiendo una implementación en vez de modificar el flujo. Voucher es nuevo, pero execute sigue aceptando Payment y no necesita un if especial.",
"Estendi l'applicazione aggiungendo un'implementazione anziché modificare il flusso. Voucher è nuovo, ma execute accetta ancora Payment e non richiede un if speciale.",
"Erweitere die Anwendung durch eine neue Implementierung statt durch Änderungen am Ablauf. Voucher ist neu, aber execute erwartet weiterhin Payment und braucht dafür kein spezielles if.",
"Amplie a aplicação adicionando uma implementação em vez de mudar o fluxo. Voucher é novo, mas execute ainda aceita Payment e não precisa de um if especial."
],main('execute(new Voucher(), 400);','Voucher: 400','interface Payment { void pay(int cents); }\nstatic void execute(Payment p, int cents) { p.pay(cents); }\nstatic class Voucher implements Payment {\n    public void pay(int cents) { System.out.println("Voucher: " + cents); }\n}')),
card([
"Separate processing and receipt delivery into two dependency contracts. The service calls the receipt sender after successful processing, so replacing email with another receipt channel does not change the payment logic.",
"Séparez le traitement et l'envoi du reçu en deux contrats de dépendance. Le service appelle l'expéditeur du reçu après traitement réussi, donc remplacer l'e-mail par un autre canal ne change pas la logique de paiement.",
"Separa el procesamiento y el envío del recibo en dos contratos de dependencia. El servicio llama al emisor del recibo tras procesar con éxito, así que sustituir el correo por otro canal no cambia la lógica de pago.",
"Separa elaborazione e invio della ricevuta in due contratti di dipendenza. Il servizio chiama il mittente della ricevuta dopo un'elaborazione riuscita, quindi sostituire l'email non modifica la logica di pagamento.",
"Trenne Verarbeitung und Belegversand in zwei Abhängigkeitsverträge. Der Service ruft den Belegversand nach erfolgreicher Verarbeitung auf; ein anderer Versandkanal verändert die Zahlungslogik nicht.",
"Separe processamento e envio do recibo em dois contratos de dependência. O serviço chama o emissor do recibo após processar com sucesso, então substituir e-mail por outro canal não altera a lógica de pagamento."
],main('checkout(new Pix(), new EmailReceipt(), 800);','Pix: 800\nEmail receipt: 800','interface Payment { void pay(int cents); }\ninterface Receipt { void send(int cents); }\nstatic void checkout(Payment p, Receipt r, int cents) {\n    p.pay(cents);\n    r.send(cents);\n}\nstatic class Pix implements Payment { public void pay(int cents) { System.out.println("Pix: " + cents); } }\nstatic class EmailReceipt implements Receipt { public void send(int cents) { System.out.println("Email receipt: " + cents); } }')),
card([
"The null check prevents an unavailable dependency from causing NullPointerException. In a real service, missing configuration should be handled deliberately rather than ignored; this demo rejects the request with a readable message.",
"La vérification de null empêche une dépendance indisponible de provoquer NullPointerException. Dans un vrai service, une configuration manquante doit être traitée explicitement ; cette démo refuse la demande avec un message lisible.",
"La comprobación de null evita que una dependencia no disponible cause NullPointerException. En un servicio real, una configuración ausente debe tratarse expresamente; esta demo rechaza la petición con un mensaje legible.",
"Il controllo di null evita che una dipendenza non disponibile provochi NullPointerException. In un vero servizio, una configurazione mancante va gestita esplicitamente; questa demo rifiuta la richiesta con un messaggio leggibile.",
"Die null-Prüfung verhindert NullPointerException bei einer fehlenden Abhängigkeit. Im echten Service sollte fehlende Konfiguration bewusst behandelt werden; diese Demo lehnt die Anfrage mit einer verständlichen Meldung ab.",
"A verificação de null impede que uma dependência indisponível provoque NullPointerException. Em um serviço real, configuração ausente deve ser tratada explicitamente; esta demo rejeita a solicitação com uma mensagem legível."
],main('execute(null, 100);','Payment method unavailable','interface Payment { void pay(int cents); }\nstatic void execute(Payment p, int cents) {\n    if (p == null) { System.out.println("Payment method unavailable"); return; }\n    p.pay(cents);\n}'))
,
card([
"Test the negative path by counting calls to a fake payment implementation. Two rejected amounts leave its call count at zero; the valid request increments it once, proving that validation protects the processing step.",
"Testez le cas négatif en comptant les appels à une fausse implémentation de paiement. Deux montants refusés laissent le compteur à zéro ; la demande valide l'incrémente une fois, prouvant que la validation protège le traitement.",
"Prueba el caso negativo contando llamadas a una implementación falsa de pago. Dos importes rechazados dejan el contador en cero; la petición válida lo incrementa una vez, demostrando que la validación protege el procesamiento.",
"Verifica il caso negativo contando le chiamate a una finta implementazione di pagamento. Due importi rifiutati lasciano il contatore a zero; la richiesta valida lo incrementa una volta, dimostrando che la validazione protegge l'elaborazione.",
"Teste den Negativpfad durch Zählen der Aufrufe einer Scheinzahlung. Zwei abgelehnte Beträge lassen den Zähler bei null; die gültige Anfrage erhöht ihn einmal, was den Schutz der Verarbeitung durch die Validierung zeigt.",
"Teste o caminho negativo contando chamadas de uma implementação falsa de pagamento. Dois valores rejeitados deixam a contagem em zero; a solicitação válida aumenta uma vez, provando que a validação protege o processamento."
],main('FakePayment fake = new FakePayment();\nexecute(fake, -30);\nexecute(fake, 0);\nSystem.out.println(fake.calls);\nexecute(fake, 100);\nSystem.out.println(fake.calls);','0\n1','interface Payment { void pay(int cents); }\nstatic void execute(Payment p, int cents) {\n    if (cents > 0) p.pay(cents);\n}\nstatic class FakePayment implements Payment {\n    int calls;\n    public void pay(int cents) { calls++; }\n}'))
],
'jp-polymorphism': [
card([
"Polymorphism means a Payment reference can hold different concrete payment objects. Assign it to Pix, call pay(), then assign Card and call pay() again: Java chooses the object's method at runtime.",
"Le polymorphisme signifie qu'une référence Payment peut contenir différents objets de paiement concrets. Affectez-lui Pix, appelez pay(), puis Card et pay() à nouveau : Java choisit la méthode de l'objet à l'exécution.",
"El polimorfismo significa que una referencia Payment puede contener distintos objetos concretos de pago. Asigna Pix, llama a pay(), después asigna Card y llama otra vez: Java elige el método del objeto en ejecución.",
"Il polimorfismo significa che un riferimento Payment può contenere oggetti di pagamento concreti diversi. Assegna Pix e chiama pay(), poi Card e di nuovo pay(): Java sceglie a runtime il metodo dell'oggetto.",
"Polymorphie bedeutet, dass eine Payment-Referenz unterschiedliche konkrete Zahlungsobjekte halten kann. Weise Pix zu, rufe pay() auf, dann Card und erneut pay(): Java wählt zur Laufzeit die Methode des Objekts.",
"Polimorfismo significa que uma referência Payment pode conter diferentes objetos concretos de pagamento. Atribua Pix, chame pay(), depois Card e pay() novamente: Java escolhe o método do objeto em tempo de execução."
],0),
card([
"One List<Payment> accepts every implementation of Payment, including Pix and Card. The loop uses only the shared pay() method, processing each object in order without type-specific branching.",
"Une seule List<Payment> accepte toute implémentation de Payment, dont Pix et Card. La boucle utilise uniquement pay(), traitant chaque objet dans l'ordre sans branchement par type.",
"Una sola List<Payment> acepta toda implementación de Payment, incluidas Pix y Card. El bucle usa únicamente pay(), procesando cada objeto por orden sin decidir según su tipo.",
"Una singola List<Payment> accetta tutte le implementazioni di Payment, incluse Pix e Card. Il ciclo usa solo pay(), elaborando ogni oggetto in ordine senza diramazioni specifiche del tipo.",
"Eine List<Payment> akzeptiert alle Implementierungen von Payment, einschließlich Pix und Card. Die Schleife verwendet nur pay() und verarbeitet jedes Objekt der Reihe nach ohne typspezifische Verzweigung.",
"Uma List<Payment> aceita todas as implementações de Payment, incluindo Pix e Card. O laço usa somente pay(), processando cada objeto em ordem sem ramificações específicas de tipo."
],1),
card([
"A method can use polymorphism even without a collection: checkout accepts any Payment. Calling checkout with Card invokes Card.pay(), and the same signature would also accept Pix.",
"Une méthode peut utiliser le polymorphisme sans collection : checkout accepte tout Payment. Appeler checkout avec Card exécute Card.pay(), et la même signature accepterait aussi Pix.",
"Un método puede usar polimorfismo sin una colección: checkout acepta cualquier Payment. Llamar a checkout con Card ejecuta Card.pay(), y la misma firma aceptaría Pix.",
"Un metodo può usare il polimorfismo anche senza una collezione: checkout accetta qualsiasi Payment. Chiamare checkout con Card esegue Card.pay(), e la stessa firma accetterebbe Pix.",
"Eine Methode kann Polymorphie auch ohne Sammlung nutzen: checkout akzeptiert jedes Payment. Der Aufruf mit Card führt Card.pay() aus; dieselbe Signatur akzeptiert auch Pix.",
"Um método pode usar polimorfismo mesmo sem coleção: checkout aceita qualquer Payment. Chamar checkout com Card executa Card.pay(), e a mesma assinatura também aceitaria Pix."
],2),
card([
"Dynamic dispatch also works with inherited classes, not just interfaces. Animal is the declared type, but the actual Dog object overrides sound(), so the runtime chooses Bark rather than the parent's default.",
"La liaison dynamique fonctionne aussi avec les classes héritées, pas seulement les interfaces. Animal est le type déclaré, mais l'objet Dog redéfinit sound() : l'exécution choisit Bark plutôt que le comportement parent.",
"El despacho dinámico funciona también con clases heredadas, no solo interfaces. Animal es el tipo declarado, pero Dog sobrescribe sound(): en ejecución se elige Bark en vez del valor del padre.",
"Il dispatch dinamico funziona anche con classi ereditate, non solo interfacce. Animal è il tipo dichiarato, ma Dog ridefinisce sound(): a runtime viene scelto Bark anziché il comportamento padre.",
"Dynamische Bindung funktioniert auch bei Vererbung, nicht nur bei Interfaces. Animal ist der deklarierte Typ, doch Dog überschreibt sound(): Zur Laufzeit wird Bark statt des Standardverhaltens gewählt.",
"O despacho dinâmico também funciona com classes herdadas, não apenas interfaces. Animal é o tipo declarado, mas Dog sobrescreve sound(): em tempo de execução escolhe-se Bark em vez do padrão da classe pai."
],main('Animal animal = new Dog();\nanimal.sound();','Bark','static class Animal { void sound() { System.out.println("Animal"); } }\nstatic class Dog extends Animal { @Override void sound() { System.out.println("Bark"); } }')),
card([
"An overridden method can extend the superclass behavior by calling super. Since Dog.sound() runs first, it can explicitly call the inherited implementation and then add its own output.",
"Une méthode redéfinie peut étendre le comportement parent en appelant super. Comme Dog.sound() s'exécute d'abord, elle peut appeler explicitement l'implémentation héritée puis ajouter sa propre sortie.",
"Un método sobrescrito puede ampliar el comportamiento padre llamando a super. Como Dog.sound() se ejecuta primero, puede llamar explícitamente a la implementación heredada y añadir su propia salida.",
"Un metodo ridefinito può estendere il comportamento della superclasse chiamando super. Poiché Dog.sound() viene eseguito per primo, può chiamare l'implementazione ereditata e aggiungere il proprio output.",
"Eine überschriebene Methode kann das Verhalten der Oberklasse durch super erweitern. Da Dog.sound() aufgerufen wird, kann sie die geerbte Implementierung ausdrücklich ausführen und anschließend eigene Ausgabe ergänzen.",
"Um método sobrescrito pode estender o comportamento da classe pai chamando super. Como Dog.sound() é executado primeiro, pode chamar explicitamente a implementação herdada e adicionar sua própria saída."
],main('Animal animal = new Dog();\nanimal.sound();','Animal sound\nBark','static class Animal { void sound() { System.out.println("Animal sound"); } }\nstatic class Dog extends Animal {\n    @Override void sound() {\n        super.sound();\n        System.out.println("Bark");\n    }\n}')),
card([
"The same method signature can produce different results depending on the object. FeePolicy exposes fee(int), and the loop computes a total from two simulated strategies without knowing their class names.",
"La même signature peut produire des résultats différents selon l'objet. FeePolicy expose fee(int), et la boucle calcule un total de deux stratégies simulées sans connaître leurs noms de classe.",
"La misma firma puede dar resultados distintos según el objeto. FeePolicy expone fee(int), y el bucle calcula un total de dos estrategias simuladas sin conocer sus nombres de clase.",
"La stessa firma può produrre risultati diversi secondo l'oggetto. FeePolicy espone fee(int), e il ciclo calcola il totale di due strategie simulate senza conoscere i nomi delle classi.",
"Dieselbe Methodensignatur kann je nach Objekt unterschiedliche Ergebnisse liefern. FeePolicy bietet fee(int); die Schleife summiert zwei simulierte Strategien ohne Kenntnis ihrer Klassennamen.",
"A mesma assinatura pode produzir resultados diferentes conforme o objeto. FeePolicy expõe fee(int), e o laço calcula a soma de duas estratégias simuladas sem conhecer seus nomes de classe."
],main('FeePolicy[] policies = { new Fixed(), new Percent() };\nint total = 0;\nfor (FeePolicy policy : policies) total += policy.fee(1000);\nSystem.out.println(total);','120','interface FeePolicy { int fee(int cents); }\nstatic class Fixed implements FeePolicy { public int fee(int cents) { return 20; } }\nstatic class Percent implements FeePolicy { public int fee(int cents) { return cents / 10; } }')),
card([
"Do not confuse overloading with overriding: overloaded methods are chosen at compile time from the declared argument types. Here describe(Animal) is selected even with a Dog object; the overridden sound() still uses Dog's runtime behavior.",
"Ne confondez pas surcharge et redéfinition : les surcharges sont choisies à la compilation selon les types déclarés des arguments. Ici describe(Animal) est choisi même avec Dog ; sound() redéfinie utilise toujours son comportement réel.",
"No confundas sobrecarga con sobrescritura: las sobrecargas se eligen al compilar según los tipos declarados de los argumentos. Aquí se elige describe(Animal) incluso con Dog; sound() sobrescrito usa su comportamiento real.",
"Non confondere overload e override: gli overload sono scelti a compilazione in base ai tipi dichiarati degli argomenti. Qui è scelto describe(Animal) anche con Dog; sound() ridefinito usa il comportamento reale.",
"Verwechsle Überladen nicht mit Überschreiben: Überladungen werden zur Compile-Zeit anhand deklarierter Argumenttypen gewählt. Hier wird describe(Animal) trotz Dog-Objekt gewählt; sound() nutzt weiterhin das Laufzeitverhalten von Dog.",
"Não confunda sobrecarga com sobrescrita: sobrecargas são escolhidas na compilação pelos tipos declarados dos argumentos. Aqui describe(Animal) é escolhido mesmo com Dog; sound() sobrescrito ainda usa o comportamento real de Dog."
],main('Animal animal = new Dog();\ndescribe(animal);\nanimal.sound();','Animal overload\nBark','static class Animal { void sound() { System.out.println("Animal"); } }\nstatic class Dog extends Animal { @Override void sound() { System.out.println("Bark"); } }\nstatic void describe(Animal a) { System.out.println("Animal overload"); }\nstatic void describe(Dog d) { System.out.println("Dog overload"); }')),
card([
"The declared reference type controls which members are visible. A Payment reference cannot call Card's extra method directly; instanceof pattern matching checks the actual type and safely exposes the Card-specific capability.",
"Le type déclaré de la référence détermine les membres visibles. Payment ne peut pas appeler directement la méthode supplémentaire de Card ; le pattern instanceof vérifie le type réel et expose cette capacité en toute sécurité.",
"El tipo declarado de la referencia controla los miembros visibles. Payment no puede llamar directamente al método extra de Card; el patrón instanceof comprueba el tipo real y permite acceder a esa capacidad de forma segura.",
"Il tipo dichiarato del riferimento determina i membri visibili. Payment non può chiamare direttamente il metodo aggiuntivo di Card; il pattern instanceof verifica il tipo reale ed espone in sicurezza quella capacità.",
"Der deklarierte Referenztyp bestimmt die sichtbaren Member. Payment kann die Zusatzmethode von Card nicht direkt aufrufen; instanceof mit Muster prüft den tatsächlichen Typ und macht die spezielle Fähigkeit sicher verfügbar.",
"O tipo declarado da referência controla os membros visíveis. Payment não pode chamar diretamente o método extra de Card; o padrão instanceof verifica o tipo real e expõe essa capacidade com segurança."
],main('Payment payment = new Card();\npayment.pay();\nif (payment instanceof Card card) card.printLastFour();','Paid\n1234','interface Payment { void pay(); }\nstatic class Card implements Payment {\n    public void pay() { System.out.println("Paid"); }\n    void printLastFour() { System.out.println("1234"); }\n}')),
card([
"A factory method can return an interface instead of exposing the specific class it creates. The caller receives Payment in both cases and calls pay(), while create() handles the choice of implementation.",
"Une méthode de fabrique peut renvoyer une interface plutôt qu'exposer la classe qu'elle crée. L'appelant reçoit Payment dans les deux cas et appelle pay(), tandis que create() choisit l'implémentation.",
"Un método fábrica puede devolver una interfaz en vez de exponer la clase que crea. El llamador recibe Payment en ambos casos y llama a pay(), mientras create() decide la implementación.",
"Un metodo factory può restituire un'interfaccia anziché esporre la classe creata. Chi chiama riceve Payment in entrambi i casi e chiama pay(), mentre create() decide l'implementazione.",
"Eine Factory-Methode kann ein Interface zurückgeben, statt die konkrete Klasse offenzulegen. Der Aufrufer erhält in beiden Fällen Payment und ruft pay() auf; create() wählt die Implementierung.",
"Um método fábrica pode retornar uma interface em vez de expor a classe criada. Quem chama recebe Payment nos dois casos e chama pay(), enquanto create() escolhe a implementação."
],main('Payment first = create(true);\nPayment second = create(false);\nfirst.pay();\nsecond.pay();','Pix\nCard','interface Payment { void pay(); }\nstatic Payment create(boolean instant) {\n    return instant ? new Pix() : new Card();\n}\nstatic class Pix implements Payment { public void pay() { System.out.println("Pix"); } }\nstatic class Card implements Payment { public void pay() { System.out.println("Card"); } }')),
card([
"Static methods are associated with their class and are not dynamically dispatched like overridden instance methods. Call them explicitly on Parent and Child to avoid confusing method hiding with polymorphism.",
"Les méthodes static sont associées à leur classe et ne sont pas sélectionnées dynamiquement comme les méthodes d'instance redéfinies. Appelez-les explicitement sur Parent et Child pour ne pas confondre masquage et polymorphisme.",
"Los métodos static están asociados a su clase y no tienen despacho dinámico como los métodos de instancia sobrescritos. Llámalos explícitamente en Parent y Child para no confundir ocultación y polimorfismo.",
"I metodi static sono associati alla classe e non scelti dinamicamente come i metodi di istanza ridefiniti. Chiamali esplicitamente su Parent e Child per non confondere occultamento e polimorfismo.",
"static-Methoden gehören zu ihrer Klasse und werden nicht dynamisch wie überschriebene Instanzmethoden gebunden. Rufe sie ausdrücklich über Parent und Child auf, um Methodenverdeckung nicht mit Polymorphie zu verwechseln.",
"Métodos static pertencem à classe e não têm despacho dinâmico como métodos de instância sobrescritos. Chame-os explicitamente em Parent e Child para não confundir ocultação com polimorfismo."
],main('Parent.info();\nChild.info();','Parent\nChild','static class Parent { static void info() { System.out.println("Parent"); } }\nstatic class Child extends Parent { static void info() { System.out.println("Child"); } }')),
card([
"Add a new class to a common workflow without changing the loop. Each Exporter implements export(), so adding Csv and Json objects keeps the caller independent of how the formats are produced.",
"Ajoutez une classe à un déroulement commun sans changer la boucle. Chaque Exporter implémente export(), donc ajouter des objets Csv et Json garde l'appelant indépendant de la production des formats.",
"Añade una clase al mismo flujo sin cambiar el bucle. Cada Exporter implementa export(), por lo que añadir objetos Csv y Json mantiene al llamador independiente de la producción de formatos.",
"Aggiungi una classe a un flusso comune senza modificare il ciclo. Ogni Exporter implementa export(), quindi aggiungere Csv e Json mantiene il chiamante indipendente dalla produzione dei formati.",
"Füge eine Klasse zu einem gemeinsamen Ablauf hinzu, ohne die Schleife zu ändern. Jeder Exporter implementiert export(); Csv und Json können eingefügt werden, ohne dass der Aufrufer die Formaterzeugung kennen muss.",
"Adicione uma nova classe ao fluxo comum sem mudar o laço. Cada Exporter implementa export(), então incluir Csv e Json mantém quem chama independente da produção dos formatos."
],main('Exporter[] exporters = { new Csv(), new Json() };\nfor (Exporter exporter : exporters) exporter.export();','CSV exported\nJSON exported','interface Exporter { void export(); }\nstatic class Csv implements Exporter { public void export() { System.out.println("CSV exported"); } }\nstatic class Json implements Exporter { public void export() { System.out.println("JSON exported"); } }')),
card([
"Polymorphism helps aggregate values from different domain objects. Rectangle and Square both provide area(), so a List<Shape> can total their areas without formulas in the caller.",
"Le polymorphisme aide à agréger des valeurs provenant d'objets métier différents. Rectangle et Square fournissent area(), donc List<Shape> peut additionner leurs surfaces sans formules dans l'appelant.",
"El polimorfismo facilita agregar valores de distintos objetos del dominio. Rectangle y Square proporcionan area(), por lo que List<Shape> puede sumar sus áreas sin fórmulas en el llamador.",
"Il polimorfismo aiuta ad aggregare valori da oggetti di dominio diversi. Rectangle e Square forniscono area(), quindi List<Shape> può sommare le aree senza formule nel chiamante.",
"Polymorphie erleichtert das Aggregieren von Werten verschiedener Fachobjekte. Rectangle und Square bieten area(); eine List<Shape> kann die Flächen summieren, ohne dass der Aufrufer die Formeln kennt.",
"O polimorfismo ajuda a agregar valores de diferentes objetos de domínio. Rectangle e Square fornecem area(), então List<Shape> pode somar suas áreas sem fórmulas em quem chama."
],main('List<Shape> shapes = List.of(new Rectangle(3, 4), new Square(5));\nint total = 0;\nfor (Shape shape : shapes) total += shape.area();\nSystem.out.println(total);','37','interface Shape { int area(); }\nrecord Rectangle(int width, int height) implements Shape { public int area() { return width * height; } }\nrecord Square(int side) implements Shape { public int area() { return side * side; } }',util))
],
'jp-record': [
card([
"A record declares its data components in the header. Java generates a constructor, private final fields, accessors, equals(), hashCode() and toString(), so printing User shows the component names and values.",
"Un record déclare ses composants dans l'en-tête. Java génère un constructeur, des champs private final, des accesseurs, equals(), hashCode() et toString(), donc afficher User montre les noms et valeurs des composants.",
"Un record declara sus componentes en el encabezado. Java genera constructor, campos private final, accesores, equals(), hashCode() y toString(); al mostrar User aparecen los nombres y valores de los componentes.",
"Un record dichiara i componenti nell'intestazione. Java genera costruttore, campi private final, accessori, equals(), hashCode() e toString(), quindi stampare User mostra nomi e valori dei componenti.",
"Ein Record deklariert seine Datenkomponenten im Kopf. Java erzeugt Konstruktor, private final-Felder, Zugriffsmethoden, equals(), hashCode() und toString(); die Ausgabe von User zeigt Komponentennamen und Werte.",
"Um record declara os componentes de dados no cabeçalho. Java gera construtor, campos private final, acessores, equals(), hashCode() e toString(), então imprimir User mostra os nomes e valores dos componentes."
],0),
card([
"Record accessors use the exact component names, not the traditional getName() style. Call user.name() and user.age() to retrieve the two stored values without writing getters yourself.",
"Les accesseurs d'un record portent exactement les noms des composants, pas la forme getName(). Appelez user.name() et user.age() pour lire les deux valeurs sans écrire de getters vous-même.",
"Los accesores de record usan exactamente el nombre del componente, no el estilo getName(). Llama a user.name() y user.age() para recuperar los valores sin escribir getters.",
"Gli accessori di un record usano esattamente i nomi dei componenti, non lo stile getName(). Chiama user.name() e user.age() per leggere i due valori senza scrivere getter.",
"Record-Zugriffsmethoden verwenden genau die Komponentennamen, nicht den getName()-Stil. Rufe user.name() und user.age() auf, um die gespeicherten Werte ohne eigene Getter zu lesen.",
"Os acessores de um record usam os nomes exatos dos componentes, não o estilo getName(). Chame user.name() e user.age() para obter os valores sem escrever getters."
],1),
card([
"A record is only shallowly immutable: its component references are final but referenced objects may still be mutable. Group stores an ArrayList, so adding Alex through names() changes that list, not the record's reference.",
"Un record n'est immuable qu'en surface : les références de ses composants sont final mais les objets référencés peuvent rester mutables. Group stocke une ArrayList, donc ajouter Alex via names() modifie cette liste, pas la référence.",
"Un record es inmutable solo superficialmente: las referencias son final pero los objetos referenciados pueden ser mutables. Group contiene una ArrayList, así que añadir Alex mediante names() modifica la lista, no la referencia.",
"Un record è immutabile solo superficialmente: i riferimenti dei componenti sono final ma gli oggetti referenziati possono essere mutabili. Group contiene un'ArrayList, quindi aggiungere Alex tramite names() modifica la lista, non il riferimento.",
"Ein Record ist nur flach unveränderlich: Komponentenreferenzen sind final, referenzierte Objekte können aber veränderlich sein. Group enthält eine ArrayList; Alex über names() hinzuzufügen verändert die Liste, nicht die Referenz.",
"Um record é apenas superficialmente imutável: as referências são final, mas os objetos referenciados podem ser mutáveis. Group guarda uma ArrayList, então adicionar Alex por names() altera a lista, não a referência."
],2),
card([
"Record equality compares component values rather than object identity. Two distinct Product objects with identical components are equal using equals(), even though == is false.",
"L'égalité des records compare les valeurs des composants plutôt que l'identité des objets. Deux objets Product distincts avec les mêmes composants sont égaux via equals(), bien que == soit faux.",
"La igualdad de records compara los valores de los componentes, no la identidad. Dos objetos Product distintos con componentes idénticos son iguales mediante equals(), aunque == sea false.",
"L'uguaglianza dei record confronta i valori dei componenti anziché l'identità. Due oggetti Product distinti con gli stessi componenti sono uguali tramite equals(), anche se == è false.",
"Record-Gleichheit vergleicht Komponentenwerte statt Objektidentität. Zwei verschiedene Product-Objekte mit identischen Komponenten gelten bei equals() als gleich, obwohl == false ergibt.",
"A igualdade de records compara os valores dos componentes, não a identidade. Dois objetos Product distintos com componentes iguais são iguais por equals(), embora == seja false."
],main('Product a = new Product("Book", 3);\nProduct b = new Product("Book", 3);\nSystem.out.println(a.equals(b));\nSystem.out.println(a == b);','true\nfalse','record Product(String name, int stock) {}')),
card([
"Equal records also have equal hash codes, which helps collections find their keys. A HashSet stores only one of these two equal Product records, without your own equals/hashCode implementation.",
"Des records égaux ont aussi des codes de hachage égaux, ce qui aide les collections à retrouver leurs clés. Un HashSet ne garde qu'un des deux Product égaux, sans implémenter equals/hashCode vous-même.",
"Records iguales tienen también códigos hash iguales, lo que ayuda a las colecciones a encontrar sus claves. Un HashSet conserva solo uno de los dos Product iguales sin implementar equals/hashCode manualmente.",
"Record uguali hanno anche hash code uguali, utili alle collezioni per trovare le chiavi. Un HashSet conserva uno solo dei due Product uguali senza implementare equals/hashCode a mano.",
"Gleiche Records besitzen auch gleiche Hashcodes, wodurch Sammlungen ihre Schlüssel finden können. Ein HashSet speichert nur einen der beiden gleichen Product-Records ohne eigene equals/hashCode-Implementierung.",
"Records iguais também possuem hash codes iguais, o que ajuda coleções a localizar chaves. Um HashSet guarda apenas um dos dois Product iguais sem implementar equals/hashCode manualmente."
],main('Product a = new Product("Book", 3);\nProduct b = new Product("Book", 3);\nSet<Product> products = new HashSet<>();\nproducts.add(a);\nproducts.add(b);\nSystem.out.println(a.hashCode() == b.hashCode());\nSystem.out.println(products.size());','true\n1','record Product(String name, int stock) {}',util)),
card([
"Records have no generated setters; construct a replacement when values change. updateStock creates a new Product with the same name and new stock, leaving the original untouched.",
"Les records n'ont pas de setters générés ; créez un remplacement lorsque les valeurs changent. updateStock crée un nouveau Product avec le même nom et un nouveau stock, laissant l'original intact.",
"Los records no tienen setters generados; construye un reemplazo cuando cambien valores. updateStock crea otro Product con el mismo nombre y nuevo stock, dejando intacto el original.",
"I record non hanno setter generati; costruisci un nuovo oggetto quando i valori cambiano. updateStock crea un altro Product con lo stesso nome e nuovo stock, senza modificare l'originale.",
"Records haben keine generierten Setter; bei Wertänderungen wird ein Ersatzobjekt erstellt. updateStock erzeugt ein neues Product mit gleichem Namen und neuem Bestand, ohne das Original zu ändern.",
"Records não possuem setters gerados; construa uma substituição quando valores mudarem. updateStock cria outro Product com o mesmo nome e novo estoque, deixando o original intacto."
],main('Product oldProduct = new Product("Book", 3);\nProduct newProduct = oldProduct.updateStock(8);\nSystem.out.println(oldProduct.stock());\nSystem.out.println(newProduct.stock());','3\n8','record Product(String name, int stock) {\n    Product updateStock(int newStock) { return new Product(name, newStock); }\n}')),
card([
"A compact constructor uses the record name without repeating its parameter list. Validate the stock before Java assigns the fields; a negative stock causes IllegalArgumentException and the caller handles it.",
"Un constructeur compact utilise le nom du record sans répéter la liste des paramètres. Validez le stock avant que Java affecte les champs ; un stock négatif déclenche IllegalArgumentException, gérée par l'appelant.",
"Un constructor compacto usa el nombre del record sin repetir los parámetros. Valida stock antes de que Java asigne los campos; uno negativo lanza IllegalArgumentException y el llamador la maneja.",
"Un costruttore compatto usa il nome del record senza ripetere la lista dei parametri. Valida stock prima che Java assegni i campi; uno stock negativo genera IllegalArgumentException, gestita dal chiamante.",
"Ein kompakter Konstruktor verwendet den Record-Namen ohne erneute Parameterliste. Prüfe stock vor der Feldzuweisung durch Java; negativer Bestand löst IllegalArgumentException aus, die der Aufrufer behandelt.",
"Um construtor compacto usa o nome do record sem repetir a lista de parâmetros. Valide stock antes que Java atribua os campos; estoque negativo lança IllegalArgumentException, tratada por quem chama."
],main('try {\n    new Product("Book", -1);\n} catch (IllegalArgumentException error) {\n    System.out.println(error.getMessage());\n}','Stock cannot be negative','record Product(String name, int stock) {\n    Product {\n        if (stock < 0) throw new IllegalArgumentException("Stock cannot be negative");\n    }\n}')),
card([
"The compact constructor can normalize inputs before the generated field assignments occur. Assign the trimmed name to the constructor parameter, not this.name; Java stores the normalized value.",
"Le constructeur compact peut normaliser les entrées avant les affectations générées. Affectez le nom nettoyé au paramètre du constructeur, pas à this.name ; Java enregistre la valeur normalisée.",
"El constructor compacto puede normalizar entradas antes de las asignaciones generadas. Asigna el nombre recortado al parámetro del constructor, no a this.name; Java guarda el valor normalizado.",
"Il costruttore compatto può normalizzare gli input prima delle assegnazioni generate. Assegna il nome troncato degli spazi al parametro, non a this.name; Java salva il valore normalizzato.",
"Der kompakte Konstruktor kann Eingaben vor den generierten Feldzuweisungen normalisieren. Weise den bereinigten Namen dem Konstruktorparameter zu, nicht this.name; Java speichert den normalisierten Wert.",
"O construtor compacto pode normalizar entradas antes das atribuições geradas. Atribua o nome sem espaços extras ao parâmetro, não a this.name; Java armazena o valor normalizado."
],main('Product product = new Product("  Book  ");\nSystem.out.println("[" + product.name() + "]");','[Book]','record Product(String name) {\n    Product { name = name.trim(); }\n}')),
card([
"A record can contain normal instance methods for calculations based on its components. LineTotal computes quantity times unit price in integer cents, so the derived value does not need a separate stored field.",
"Un record peut contenir des méthodes d'instance normales pour des calculs à partir de ses composants. LineTotal calcule quantité fois prix unitaire en centimes entiers, sans champ supplémentaire pour le résultat.",
"Un record puede contener métodos de instancia normales para calcular a partir de los componentes. LineTotal calcula cantidad por precio unitario en centavos enteros, sin otro campo almacenado para el resultado.",
"Un record può contenere metodi di istanza normali per calcoli basati sui componenti. LineTotal calcola quantità per prezzo unitario in centesimi interi, senza un campo aggiuntivo per il risultato.",
"Ein Record kann normale Instanzmethoden für Berechnungen aus Komponenten enthalten. LineTotal berechnet Menge mal Einzelpreis in ganzen Cent, ohne ein zusätzliches Feld für das Ergebnis.",
"Um record pode conter métodos de instância normais para cálculos baseados em componentes. LineTotal calcula quantidade vezes preço unitário em centavos inteiros, sem campo armazenado separado para o resultado."
],main('LineTotal line = new LineTotal(3, 250);\nSystem.out.println(line.totalCents());','750','record LineTotal(int quantity, int unitCents) {\n    int totalCents() { return quantity * unitCents; }\n}')),
card([
"Records can implement interfaces even though they cannot extend another class. The Student record implements Named using its generated name() accessor, so it works wherever that interface is expected.",
"Les records peuvent implémenter des interfaces même s'ils ne peuvent pas étendre une autre classe. Le record Student implémente Named via son accesseur name() généré, donc il fonctionne partout où Named est attendu.",
"Los records pueden implementar interfaces aunque no extender otra clase. Student implementa Named usando su accesor generado name(), por lo que funciona donde se espera esa interfaz.",
"I record possono implementare interfacce pur non potendo estendere un'altra classe. Student implementa Named usando l'accessore name() generato, quindi funziona dove è attesa l'interfaccia.",
"Records können Interfaces implementieren, aber keine andere Klasse erweitern. Student implementiert Named mit der generierten name()-Zugriffsmethode und passt überall dort, wo Named erwartet wird.",
"Records podem implementar interfaces, embora não possam estender outra classe. Student implementa Named com seu acessor name() gerado, então funciona onde essa interface for esperada."
],main('Named named = new Student("Maya", 20);\nSystem.out.println(named.name());','Maya','interface Named { String name(); }\nrecord Student(String name, int age) implements Named {}')),
card([
"An additional record constructor must delegate to another constructor with this(...). Provide a convenient one-argument constructor for a new Product, which initializes the stock to zero.",
"Un constructeur supplémentaire de record doit déléguer à un autre constructeur avec this(...). Fournissez un constructeur pratique à un argument pour Product, qui initialise le stock à zéro.",
"Un constructor adicional de record debe delegar en otro constructor mediante this(...). Proporciona uno práctico de un argumento para Product, que inicializa el stock a cero.",
"Un costruttore aggiuntivo del record deve delegare a un altro costruttore tramite this(...). Fornisci un comodo costruttore con un argomento per Product, che inizializza lo stock a zero.",
"Ein zusätzlicher Record-Konstruktor muss über this(...) an einen anderen Konstruktor delegieren. Biete einen praktischen Konstruktor mit einem Argument für Product, der den Bestand auf null setzt.",
"Um construtor adicional de record deve delegar para outro construtor com this(...). Forneça um construtor prático de um argumento para Product, que inicializa o estoque com zero."
],main('System.out.println(new Product("Book"));','Product[name=Book, stock=0]','record Product(String name, int stock) {\n    Product(String name) { this(name, 0); }\n}')),
card([
"Defensively copy mutable input in a compact constructor to protect the record from outside list changes. List.copyOf creates an unmodifiable snapshot of the list's elements; adding Jules to the original list does not change Group.",
"Copiez défensivement l'entrée mutable dans un constructeur compact pour protéger le record des modifications externes de la liste. List.copyOf crée une copie non modifiable des éléments ; ajouter Jules à la liste d'origine ne change pas Group.",
"Copia defensivamente la entrada mutable en un constructor compacto para proteger el record de cambios externos. List.copyOf crea una copia no modificable de los elementos; añadir Jules a la lista original no modifica Group.",
"Copia in modo difensivo l'input mutabile nel costruttore compatto per proteggere il record dalle modifiche esterne. List.copyOf crea una copia non modificabile degli elementi; aggiungere Jules alla lista originale non cambia Group.",
"Kopiere veränderliche Eingaben defensiv im kompakten Konstruktor, um den Record vor externen Listenänderungen zu schützen. List.copyOf erstellt eine unveränderliche Kopie der Elemente; Jules in der Ursprungsliste ändert Group nicht.",
"Copie defensivamente a entrada mutável no construtor compacto para proteger o record de mudanças externas. List.copyOf cria uma cópia não modificável dos elementos; adicionar Jules à lista original não altera Group."
],main('List<String> names = new ArrayList<>(List.of("Alex"));\nGroup group = new Group(names);\nnames.add("Jules");\nSystem.out.println(group.names());','[Alex]','record Group(List<String> names) {\n    Group { names = List.copyOf(names); }\n}',util))
],
'jp-anonymous': [
card([
"An anonymous class is a one-time implementation with no separate class name. new Greeting() { ... } defines and creates an object that implements Greeting; sayHello() executes its supplied body.",
"Une classe anonyme est une implémentation ponctuelle sans nom de classe séparé. new Greeting() { ... } définit et crée un objet qui implémente Greeting ; sayHello() exécute le corps fourni.",
"Una clase anónima es una implementación puntual sin nombre de clase separado. new Greeting() { ... } define y crea un objeto que implementa Greeting; sayHello() ejecuta el cuerpo proporcionado.",
"Una classe anonima è un'implementazione occasionale senza nome di classe separato. new Greeting() { ... } definisce e crea un oggetto che implementa Greeting; sayHello() esegue il corpo fornito.",
"Eine anonyme Klasse ist eine einmalige Implementierung ohne eigenen Klassennamen. new Greeting() { ... } definiert und erzeugt ein Greeting-Objekt; sayHello() führt den bereitgestellten Rumpf aus.",
"Uma classe anônima é uma implementação pontual sem nome de classe separado. new Greeting() { ... } define e cria um objeto que implementa Greeting; sayHello() executa o corpo fornecido."
],0),
card([
"The anonymous implementation must satisfy every abstract method in its interface, just like a named class. Device requires start() and stop(), so both methods must appear in the body, and calling them prints On then Off.",
"L'implémentation anonyme doit satisfaire chaque méthode abstraite de son interface, comme une classe nommée. Device exige start() et stop() ; les deux doivent figurer dans le corps, et leur appel affiche On puis Off.",
"La implementación anónima debe cumplir todos los métodos abstractos de la interfaz, igual que una clase con nombre. Device exige start() y stop(); ambos deben aparecer y al llamarlos se muestra On y después Off.",
"L'implementazione anonima deve rispettare tutti i metodi astratti dell'interfaccia, come una classe con nome. Device richiede start() e stop(); entrambi devono essere presenti e la chiamata stampa On poi Off.",
"Die anonyme Implementierung muss wie eine benannte Klasse jede abstrakte Interface-Methode erfüllen. Device verlangt start() und stop(); beide Methoden müssen im Rumpf stehen und ihre Aufrufe geben On und Off aus.",
"A implementação anônima deve cumprir todos os métodos abstratos da interface, como uma classe nomeada. Device exige start() e stop(); ambos precisam estar no corpo, e chamá-los imprime On e depois Off."
],1),
card([
"Store the anonymous object in a variable declared as its interface type. Runnable is an existing Java interface with run(); this calls the method directly on the current thread, not on a new thread.",
"Stockez l'objet anonyme dans une variable déclarée avec son type interface. Runnable est une interface Java existante avec run() ; cet appel exécute directement la méthode sur le thread actuel, pas un nouveau thread.",
"Guarda el objeto anónimo en una variable declarada con su tipo interfaz. Runnable es una interfaz Java existente con run(); esta llamada ejecuta el método en el hilo actual, no crea otro hilo.",
"Conserva l'oggetto anonimo in una variabile dichiarata con il tipo interfaccia. Runnable è un'interfaccia Java esistente con run(); la chiamata esegue il metodo sul thread corrente, non ne crea uno nuovo.",
"Speichere das anonyme Objekt in einer Variable mit seinem Interface-Typ. Runnable ist ein vorhandenes Java-Interface mit run(); hier wird die Methode direkt im aktuellen Thread ausgeführt, kein neuer Thread entsteht.",
"Armazene o objeto anônimo em uma variável declarada com o tipo da interface. Runnable é uma interface Java existente com run(); essa chamada executa o método diretamente na thread atual, não cria outra thread."
],2),
card([
"An anonymous class can also extend an existing class and override behavior locally. new Printer() supplies a different print() body for this object only; ordinary Printer instances retain the original output.",
"Une classe anonyme peut aussi étendre une classe existante et redéfinir localement son comportement. new Printer() fournit un autre corps de print() pour cet objet seulement ; les Printer ordinaires gardent la sortie originale.",
"Una clase anónima también puede extender una clase existente y sobrescribir su comportamiento localmente. new Printer() proporciona otro cuerpo de print() solo para ese objeto; los Printer normales mantienen la salida original.",
"Una classe anonima può anche estendere una classe esistente e ridefinire localmente il comportamento. new Printer() fornisce un corpo diverso di print() solo per quell'oggetto; i Printer normali mantengono l'output originale.",
"Eine anonyme Klasse kann auch eine vorhandene Klasse erweitern und Verhalten lokal überschreiben. new Printer() liefert nur für dieses Objekt einen anderen print()-Rumpf; gewöhnliche Printer-Instanzen behalten die ursprüngliche Ausgabe.",
"Uma classe anônima também pode estender uma classe existente e sobrescrever o comportamento localmente. new Printer() fornece outro corpo de print() somente para esse objeto; instâncias normais de Printer mantêm a saída original."
],main('Printer original = new Printer();\nPrinter custom = new Printer() {\n    @Override void print() { System.out.println("Custom"); }\n};\noriginal.print();\ncustom.print();','Default\nCustom','static class Printer { void print() { System.out.println("Default"); } }')),
card([
"An anonymous class can read a local variable from its enclosing method if it is final or effectively final. message never changes after assignment, so the anonymous Action can capture and print it.",
"Une classe anonyme peut lire une variable locale de la méthode englobante si elle est final ou effectivement final. message ne change jamais après affectation, donc Action peut le capturer et l'afficher.",
"Una clase anónima puede leer una variable local del método que la contiene si es final o efectivamente final. message nunca cambia tras asignarse, por lo que Action puede capturarlo y mostrarlo.",
"Una classe anonima può leggere una variabile locale del metodo contenitore se è final o effettivamente final. message non cambia dopo l'assegnazione, quindi Action può catturarlo e stamparlo.",
"Eine anonyme Klasse darf eine lokale Variable der umgebenden Methode lesen, wenn sie final oder effektiv final ist. message ändert sich nach der Zuweisung nicht, daher kann Action sie erfassen und ausgeben.",
"Uma classe anônima pode ler uma variável local do método externo se ela for final ou efetivamente final. message nunca muda depois da atribuição, então Action pode capturá-la e imprimir."
],main('String message = "Hello Maya";\nAction action = new Action() {\n    public void execute() { System.out.println(message); }\n};\naction.execute();','Hello Maya','interface Action { void execute(); }')),
card([
"Captured references must remain effectively final, but the referenced object's state can still change. The captured StringBuilder receives text when execute() runs; printing it afterward reveals the change.",
"Les références capturées doivent rester effectivement final, mais l'état de l'objet référencé peut changer. Le StringBuilder capturé reçoit du texte lors de execute() ; son affichage révèle la modification.",
"Las referencias capturadas deben permanecer efectivamente final, pero el estado del objeto referenciado puede cambiar. El StringBuilder capturado recibe texto al ejecutar execute(); al mostrarlo después se observa el cambio.",
"I riferimenti catturati devono restare effettivamente final, ma lo stato dell'oggetto può cambiare. Lo StringBuilder catturato riceve testo quando execute() viene eseguito; stamparlo mostra la modifica.",
"Erfasste Referenzen müssen effektiv final bleiben, doch der Zustand des referenzierten Objekts darf sich ändern. Der erfasste StringBuilder erhält Text bei execute(); die spätere Ausgabe zeigt die Änderung.",
"Referências capturadas devem continuar efetivamente final, mas o estado do objeto referenciado pode mudar. O StringBuilder capturado recebe texto quando execute() é chamado; imprimi-lo depois revela a mudança."
],main('StringBuilder log = new StringBuilder("Start");\nAction action = new Action() {\n    public void execute() { log.append(" done"); }\n};\naction.execute();\nSystem.out.println(log);','Start done','interface Action { void execute(); }')),
card([
"Anonymous classes can define their own instance fields and methods. The counter field belongs to this object, so two calls to next() increment its state instead of restarting at zero.",
"Les classes anonymes peuvent définir leurs propres champs et méthodes d'instance. Le champ counter appartient à cet objet, donc deux appels à next() incrémentent son état au lieu de recommencer à zéro.",
"Las clases anónimas pueden definir sus propios campos y métodos de instancia. El campo counter pertenece a este objeto, así que dos llamadas a next() incrementan su estado en vez de empezar de cero.",
"Le classi anonime possono definire campi e metodi di istanza propri. Il campo counter appartiene all'oggetto, quindi due chiamate a next() incrementano lo stato invece di ripartire da zero.",
"Anonyme Klassen können eigene Instanzfelder und Methoden definieren. Das Feld counter gehört diesem Objekt; zwei next()-Aufrufe erhöhen den Zustand, statt bei null neu zu beginnen.",
"Classes anônimas podem definir seus próprios campos e métodos de instância. O campo counter pertence a esse objeto, então duas chamadas a next() incrementam o estado em vez de reiniciar do zero."
],main('Counter counter = new Counter() {\n    private int count;\n    public int next() { return ++count; }\n};\nSystem.out.println(counter.next());\nSystem.out.println(counter.next());','1\n2','interface Counter { int next(); }')),
card([
"Inside an anonymous class method, this refers to that anonymous object. The this.label expression reads its own field, not the enclosing method's local variable label.",
"Dans une méthode de classe anonyme, this désigne l'objet anonyme. L'expression this.label lit son propre champ, et non la variable locale label de la méthode englobante.",
"Dentro de un método de clase anónima, this se refiere al propio objeto anónimo. this.label lee su campo, no la variable local label del método exterior.",
"Dentro il metodo di una classe anonima, this si riferisce all'oggetto anonimo. this.label legge il campo proprio, non la variabile locale label del metodo contenitore.",
"In einer Methode einer anonymen Klasse bezeichnet this dieses anonyme Objekt. this.label liest sein eigenes Feld, nicht die lokale Variable label der umgebenden Methode.",
"Dentro de um método de classe anônima, this se refere ao próprio objeto anônimo. this.label lê seu campo, não a variável local label do método externo."
],main('String label = "Outside";\nAction action = new Action() {\n    private final String label = "Inside";\n    public void execute() { System.out.println(this.label); }\n};\nSystem.out.println(label);\naction.execute();','Outside\nInside','interface Action { void execute(); }')),
card([
"Pass an anonymous implementation directly to a method when it is needed just once. runAction receives the interface and calls execute(), so the caller does not need a special named class or a local variable.",
"Transmettez une implémentation anonyme directement à une méthode si elle ne sert qu'une fois. runAction reçoit l'interface et appelle execute(), donc pas besoin de classe nommée spéciale ni de variable locale.",
"Pasa una implementación anónima directamente a un método si solo se necesita una vez. runAction recibe la interfaz y llama a execute(), de modo que el llamador no necesita clase con nombre ni variable local.",
"Passa direttamente un'implementazione anonima a un metodo se serve una sola volta. runAction riceve l'interfaccia e chiama execute(), quindi non servono una classe nominata né una variabile locale.",
"Übergib eine anonyme Implementierung direkt an eine Methode, wenn sie nur einmal benötigt wird. runAction erhält das Interface und ruft execute() auf; eine eigene benannte Klasse oder lokale Variable ist nicht nötig.",
"Passe uma implementação anônima diretamente para um método quando ela for necessária apenas uma vez. runAction recebe a interface e chama execute(), então não é preciso criar classe nomeada ou variável local."
],main('runAction(new Action() {\n    public void execute() { System.out.println("Report generated"); }\n});','Report generated','interface Action { void execute(); }\nstatic void runAction(Action action) { action.execute(); }')),
card([
"Every execution of new creates a new object, even when the anonymous class definition is unchanged. Two counters returned by create() keep independent count fields.",
"Chaque exécution de new crée un nouvel objet, même si la définition de classe anonyme ne change pas. Deux compteurs renvoyés par create() conservent des champs count indépendants.",
"Cada ejecución de new crea un objeto nuevo, aunque la definición anónima no cambie. Dos contadores devueltos por create() mantienen campos count independientes.",
"Ogni esecuzione di new crea un nuovo oggetto, anche se la definizione della classe anonima non cambia. Due contatori restituiti da create() mantengono campi count indipendenti.",
"Jeder new-Aufruf erzeugt ein neues Objekt, auch wenn dieselbe anonyme Klassendefinition verwendet wird. Zwei von create() zurückgegebene Zähler besitzen unabhängige count-Felder.",
"Cada execução de new cria outro objeto, mesmo com a mesma definição anônima. Dois contadores retornados por create() mantêm campos count independentes."
],main('Counter a = create();\nCounter b = create();\nSystem.out.println(a.next());\nSystem.out.println(a.next());\nSystem.out.println(b.next());','1\n2\n1','interface Counter { int next(); }\nstatic Counter create() {\n    return new Counter() {\n        private int count;\n        public int next() { return ++count; }\n    };\n}')),
card([
"A functional interface has a single abstract method and can use a lambda for short behavior. The anonymous class and the lambda below implement the same Action contract; use the lambda when no separate object state or extra methods are needed.",
"Une interface fonctionnelle possède une seule méthode abstraite et peut utiliser une lambda pour un comportement court. La classe anonyme et la lambda ci-dessous implémentent Action ; utilisez la lambda si aucun état ni méthode supplémentaire n'est nécessaire.",
"Una interfaz funcional tiene un solo método abstracto y admite una lambda para comportamiento breve. La clase anónima y la lambda implementan Action; utiliza lambda cuando no necesites estado propio ni métodos adicionales.",
"Un'interfaccia funzionale ha un solo metodo astratto e può usare una lambda per un comportamento breve. La classe anonima e la lambda implementano Action; usa la lambda quando non servono stato proprio o metodi aggiuntivi.",
"Ein funktionales Interface hat eine abstrakte Methode und erlaubt ein Lambda für kurzes Verhalten. Die anonyme Klasse und das Lambda erfüllen Action; nutze das Lambda, wenn kein eigener Zustand und keine zusätzlichen Methoden nötig sind.",
"Uma interface funcional possui um único método abstrato e aceita uma lambda para comportamentos curtos. A classe anônima e a lambda implementam Action; use lambda quando não precisar de estado próprio nem métodos adicionais."
],main('Action anonymous = new Action() {\n    public void execute() { System.out.println("Anonymous"); }\n};\nAction lambda = () -> System.out.println("Lambda");\nanonymous.execute();\nlambda.execute();','Anonymous\nLambda','@FunctionalInterface\ninterface Action { void execute(); }')),
card([
"Use a named implementation when behavior is reused or becomes substantial. ReportAction has a descriptive name and can be instantiated in multiple places, while an anonymous implementation stays suitable for one-off behavior.",
"Utilisez une implémentation nommée si le comportement est réutilisé ou devient important. ReportAction a un nom descriptif et peut être instanciée à plusieurs endroits, tandis qu'une classe anonyme convient aux comportements ponctuels.",
"Utiliza una implementación con nombre si se reutiliza el comportamiento o se vuelve complejo. ReportAction tiene un nombre descriptivo y puede instanciarse en varios lugares; la clase anónima queda para usos puntuales.",
"Usa un'implementazione con nome se il comportamento viene riutilizzato o diventa complesso. ReportAction ha un nome descrittivo e può essere istanziata in più punti, mentre una classe anonima resta adatta agli usi occasionali.",
"Nutze eine benannte Implementierung, wenn Verhalten wiederverwendet oder umfangreich wird. ReportAction besitzt einen aussagekräftigen Namen und kann an mehreren Stellen erzeugt werden; anonyme Klassen eignen sich für einmaliges Verhalten.",
"Use uma implementação nomeada se o comportamento for reutilizado ou ficar complexo. ReportAction tem nome descritivo e pode ser instanciada em vários lugares, enquanto a classe anônima serve para usos pontuais."
],main('Action first = new ReportAction("Sales");\nAction second = new ReportAction("Stock");\nfirst.execute();\nsecond.execute();','Report: Sales\nReport: Stock','interface Action { void execute(); }\nstatic class ReportAction implements Action {\n    private final String name;\n    ReportAction(String name) { this.name = name; }\n    public void execute() { System.out.println("Report: " + name); }\n}'))
],
'jp-list': [
card([
"List<String> uses a generic type parameter to restrict its elements to strings. ArrayList is a common mutable List implementation; trying names.add(42) would fail to compile, preventing an incorrect element type.",
"List<String> utilise un paramètre générique pour limiter ses éléments aux chaînes. ArrayList est une implémentation modifiable courante de List ; names.add(42) ne compilerait pas, évitant un élément de mauvais type.",
"List<String> usa un parámetro genérico para limitar sus elementos a cadenas. ArrayList es una implementación mutable común de List; names.add(42) no compilaría, evitando un elemento de tipo incorrecto.",
"List<String> usa un parametro generico per limitare gli elementi alle stringhe. ArrayList è un'implementazione mutabile comune di List; names.add(42) non compilerebbe, evitando un tipo errato.",
"List<String> verwendet einen generischen Typparameter und begrenzt Elemente auf Strings. ArrayList ist eine häufige veränderliche List-Implementierung; names.add(42) würde nicht kompilieren, was falsche Elementtypen verhindert.",
"List<String> usa um parâmetro genérico para limitar seus elementos a strings. ArrayList é uma implementação mutável comum de List; names.add(42) não compilaria, evitando elemento de tipo incorreto."
],0),
card([
"add(value) appends an element at the end of the list, preserving its insertion order. Indexes begin at zero; get(1) accesses the second element, Maya, not the first.",
"add(value) ajoute un élément à la fin de la liste en conservant l'ordre d'insertion. Les indices commencent à zéro ; get(1) accède au deuxième élément, Maya, et non au premier.",
"add(value) añade un elemento al final de la lista y conserva el orden de inserción. Los índices empiezan en cero; get(1) accede al segundo elemento, Maya, no al primero.",
"add(value) aggiunge un elemento in fondo alla lista, conservando l'ordine di inserimento. Gli indici partono da zero; get(1) accede al secondo elemento, Maya, non al primo.",
"add(value) fügt ein Element am Listenende hinzu und bewahrt die Einfügereihenfolge. Indizes beginnen bei null; get(1) greift auf das zweite Element Maya zu, nicht auf das erste.",
"add(value) adiciona um elemento ao final da lista, preservando a ordem de inserção. Os índices começam em zero; get(1) acessa o segundo elemento, Maya, não o primeiro."
],1),
card([
"size() returns the number of elements currently stored, not the underlying array capacity. After adding Alex, the list contains exactly one element; size() returns 1.",
"size() renvoie le nombre d'éléments actuellement stockés, pas la capacité du tableau interne. Après l'ajout d'Alex, la liste contient exactement un élément ; size() renvoie 1.",
"size() devuelve el número de elementos almacenados en ese momento, no la capacidad del array interno. Tras añadir Alex, la lista contiene un solo elemento; size() devuelve 1.",
"size() restituisce il numero di elementi conservati al momento, non la capacità dell'array interno. Dopo aver aggiunto Alex, la lista contiene un solo elemento; size() restituisce 1.",
"size() gibt die Zahl der aktuell gespeicherten Elemente zurück, nicht die Kapazität des internen Arrays. Nach dem Hinzufügen von Alex enthält die Liste genau ein Element; size() ergibt 1.",
"size() retorna a quantidade de elementos armazenados atualmente, não a capacidade do array interno. Depois de adicionar Alex, a lista contém um elemento; size() retorna 1."
],2),
card([
"A List<Student> holds Student objects rather than independent name and age lists. Use a for-each loop to access each record's components, keeping the name and age of each student together.",
"Une List<Student> contient des objets Student plutôt que des listes séparées de noms et d'âges. Utilisez une boucle for-each pour lire les composants de chaque record et conserver ensemble nom et âge.",
"Una List<Student> contiene objetos Student en lugar de listas independientes de nombres y edades. Usa un bucle for-each para acceder a los componentes de cada record, manteniendo unidos nombre y edad.",
"Una List<Student> contiene oggetti Student invece di liste separate di nomi ed età. Usa un ciclo for-each per accedere ai componenti del record, mantenendo insieme nome ed età.",
"Eine List<Student> enthält Student-Objekte statt getrennter Namens- und Alterslisten. Verwende for-each, um die Komponenten jedes Records zu lesen und Name und Alter zusammenzuhalten.",
"Uma List<Student> contém objetos Student em vez de listas separadas de nomes e idades. Use um for-each para acessar os componentes de cada record, mantendo nome e idade juntos."
],main('List<Student> students = new ArrayList<>();\nstudents.add(new Student("Alex", 19));\nstudents.add(new Student("Maya", 22));\nfor (Student student : students) {\n    System.out.println(student.name() + ": " + student.age());\n}','Alex: 19\nMaya: 22','record Student(String name, int age) {}',util)),
card([
"Unlike a Set, a List accepts repeated equal elements as separate entries. Adding a second Student with the same values increases size() to 2, which demonstrates why a list alone does not enforce unique registrations.",
"Contrairement à un Set, une List accepte des éléments répétés égaux comme entrées distinctes. Ajouter un deuxième Student identique porte size() à 2, montrant que la liste seule ne garantit pas des inscriptions uniques.",
"A diferencia de un Set, una List acepta elementos iguales repetidos como entradas separadas. Añadir un segundo Student con los mismos valores sube size() a 2, mostrando que una lista sola no garantiza registros únicos.",
"A differenza di un Set, una List accetta elementi uguali ripetuti come entrate distinte. Aggiungere un secondo Student con gli stessi valori porta size() a 2: la lista da sola non garantisce iscrizioni univoche.",
"Anders als ein Set akzeptiert eine List gleiche Elemente mehrfach als getrennte Einträge. Ein zweiter identischer Student erhöht size() auf 2; die Liste allein erzwingt keine eindeutigen Registrierungen.",
"Ao contrário de um Set, List aceita elementos iguais repetidos como entradas separadas. Adicionar outro Student com os mesmos valores aumenta size() para 2, mostrando que uma lista sozinha não garante matrículas únicas."
],main('List<Student> students = new ArrayList<>();\nstudents.add(new Student("Maya", 20));\nstudents.add(new Student("Maya", 20));\nSystem.out.println(students.size());','2','record Student(String name, int age) {}',util)),
card([
"add(index, value) inserts an element at a specific position and shifts later elements right. Inserting a student at index 1 puts that student between the original first and second entries.",
"add(index, value) insère un élément à une position précise et décale les suivants vers la droite. Insérer un étudiant à l'indice 1 le place entre les deux entrées originales.",
"add(index, value) inserta un elemento en una posición específica y desplaza los siguientes a la derecha. Insertar un estudiante en índice 1 lo sitúa entre las entradas primera y segunda originales.",
"add(index, value) inserisce un elemento in una posizione specifica e sposta gli elementi successivi a destra. Inserire uno studente all'indice 1 lo mette tra le due voci originali.",
"add(index, value) fügt an einer bestimmten Position ein und verschiebt spätere Elemente nach rechts. Ein Schüler an Index 1 wird zwischen die ersten beiden ursprünglichen Einträge gesetzt.",
"add(index, value) insere um elemento em uma posição específica e desloca os seguintes para a direita. Inserir um estudante no índice 1 coloca-o entre as duas entradas originais."
],main('List<String> names = new ArrayList<>(List.of("Alex", "Maya"));\nnames.add(1, "Jules");\nSystem.out.println(names);','[Alex, Jules, Maya]','',util)),
card([
"set(index, value) replaces an existing element without changing the list size. A record has no setters, so this code stores a corrected Student object at index 0.",
"set(index, value) remplace un élément existant sans changer la taille de la liste. Un record n'a pas de setters, donc ce code stocke un objet Student corrigé à l'indice 0.",
"set(index, value) reemplaza un elemento existente sin cambiar el tamaño de la lista. Un record no tiene setters, así que este código guarda un Student corregido en índice 0.",
"set(index, value) sostituisce un elemento esistente senza cambiare la dimensione della lista. Un record non ha setter, quindi il codice salva uno Student corretto all'indice 0.",
"set(index, value) ersetzt ein bestehendes Element, ohne die Listengröße zu ändern. Ein Record hat keine Setter; dieser Code speichert deshalb ein korrigiertes Student-Objekt an Index 0.",
"set(index, value) substitui um elemento existente sem alterar o tamanho da lista. Um record não possui setters, então o código guarda um Student corrigido no índice 0."
],main('List<Student> students = new ArrayList<>(List.of(new Student("Alex", 19)));\nstudents.set(0, new Student("Alex", 20));\nSystem.out.println(students.get(0).age());\nSystem.out.println(students.size());','20\n1','record Student(String name, int age) {}',util)),
card([
"List<Integer> has two remove overloads: remove(1) removes at index 1, whereas remove(Integer.valueOf(1)) removes the first occurrence of the value 1. Choose explicitly to avoid deleting the wrong element.",
"List<Integer> possède deux surcharges de remove : remove(1) retire à l'indice 1, tandis que remove(Integer.valueOf(1)) retire la première occurrence de la valeur 1. Choisissez explicitement pour éviter une suppression incorrecte.",
"List<Integer> tiene dos sobrecargas de remove: remove(1) elimina en el índice 1, y remove(Integer.valueOf(1)) elimina la primera aparición del valor 1. Elige explícitamente para no borrar el elemento incorrecto.",
"List<Integer> ha due overload di remove: remove(1) rimuove all'indice 1, mentre remove(Integer.valueOf(1)) rimuove la prima occorrenza del valore 1. Scegli esplicitamente per non eliminare l'elemento sbagliato.",
"List<Integer> hat zwei remove-Überladungen: remove(1) entfernt an Index 1, remove(Integer.valueOf(1)) entfernt das erste Vorkommen von Wert 1. Wähle ausdrücklich, um nicht das falsche Element zu löschen.",
"List<Integer> tem duas sobrecargas de remove: remove(1) remove no índice 1, enquanto remove(Integer.valueOf(1)) remove a primeira ocorrência do valor 1. Escolha explicitamente para não excluir o elemento errado."
],main('List<Integer> byIndex = new ArrayList<>(List.of(1, 8, 9));\nList<Integer> byValue = new ArrayList<>(byIndex);\nbyIndex.remove(1);\nbyValue.remove(Integer.valueOf(1));\nSystem.out.println(byIndex);\nSystem.out.println(byValue);','[1, 9]\n[8, 9]','',util)),
card([
"Search for a student by a stable registration ID rather than by list position. The loop compares each ID using equals(), returns the matching object and prints its name; the fallback null represents no match.",
"Recherchez un étudiant par un identifiant d'inscription stable plutôt que sa position. La boucle compare chaque ID avec equals(), renvoie l'objet trouvé et affiche son nom ; null représente l'absence de résultat.",
"Busca un estudiante por un ID de inscripción estable, no por posición. El bucle compara cada ID con equals(), devuelve el objeto coincidente y muestra su nombre; null representa ausencia de resultado.",
"Cerca uno studente tramite un ID di registrazione stabile anziché la posizione. Il ciclo confronta ogni ID con equals(), restituisce l'oggetto trovato e stampa il nome; null rappresenta l'assenza di risultati.",
"Suche einen Schüler anhand einer stabilen Registrierungs-ID statt der Listenposition. Die Schleife vergleicht IDs mit equals(), gibt das passende Objekt zurück und zeigt seinen Namen; null steht für keinen Treffer.",
"Busque um estudante pela matrícula estável, não pela posição. O laço compara cada ID com equals(), retorna o objeto encontrado e imprime seu nome; null representa ausência de resultado."
],main('List<Student> students = List.of(new Student("A01", "Alex"), new Student("B02", "Maya"));\nStudent found = find(students, "B02");\nif (found != null) System.out.println(found.name());\nelse System.out.println("Not found");','Maya','record Student(String id, String name) {}\nstatic Student find(List<Student> students, String id) {\n    for (Student student : students) {\n        if (student.id().equals(id)) return student;\n    }\n    return null;\n}',util)),
card([
"contains() checks equality of the supplied object against list elements, not reference identity. Student is a record, so a freshly constructed Student with equal components is found, while a different age is not.",
"contains() vérifie l'égalité de l'objet fourni avec les éléments, pas l'identité de référence. Student est un record, donc un nouvel objet aux mêmes composants est trouvé, alors qu'un âge différent ne l'est pas.",
"contains() comprueba igualdad del objeto con los elementos, no identidad de referencia. Student es un record, así que se encuentra un Student nuevo de componentes iguales, pero no uno de edad distinta.",
"contains() verifica l'uguaglianza dell'oggetto con gli elementi, non l'identità dei riferimenti. Student è un record, quindi un nuovo Student con componenti uguali viene trovato, mentre uno di età diversa no.",
"contains() prüft Gleichheit des Objekts mit Listenelementen, nicht Referenzidentität. Student ist ein Record, daher wird ein neuer Student mit gleichen Komponenten gefunden, nicht aber einer mit anderem Alter.",
"contains() verifica igualdade do objeto com os elementos, não identidade de referência. Student é um record, então um Student novo com componentes iguais é encontrado, mas outro de idade diferente não."
],main('List<Student> students = List.of(new Student("Maya", 20));\nSystem.out.println(students.contains(new Student("Maya", 20)));\nSystem.out.println(students.contains(new Student("Maya", 21)));','true\nfalse','record Student(String name, int age) {}',util)),
card([
"Before reading a list index, ensure it is at least zero and smaller than size(). Also check isEmpty() before accessing the first element; otherwise get() can throw IndexOutOfBoundsException.",
"Avant de lire un indice de liste, assurez-vous qu'il est supérieur ou égal à zéro et inférieur à size(). Vérifiez aussi isEmpty() avant d'accéder au premier élément ; sinon get() peut déclencher IndexOutOfBoundsException.",
"Antes de leer un índice comprueba que sea mayor o igual a cero y menor que size(). Comprueba también isEmpty() antes de acceder al primero; de lo contrario get() puede lanzar IndexOutOfBoundsException.",
"Prima di leggere un indice verifica che sia almeno zero e minore di size(). Controlla anche isEmpty() prima di accedere al primo elemento; altrimenti get() può generare IndexOutOfBoundsException.",
"Prüfe vor einem Indexzugriff, ob der Index mindestens null und kleiner als size() ist. Prüfe isEmpty() vor dem ersten Zugriff; sonst kann get() eine IndexOutOfBoundsException auslösen.",
"Antes de ler um índice, verifique se ele é maior ou igual a zero e menor que size(). Verifique isEmpty() antes de acessar o primeiro elemento; caso contrário get() pode lançar IndexOutOfBoundsException."
],main('List<String> names = new ArrayList<>();\nif (names.isEmpty()) System.out.println("Empty");\nnames.add("Maya");\nint index = 2;\nif (index >= 0 && index < names.size()) System.out.println(names.get(index));\nelse System.out.println("Invalid index");','Empty\nInvalid index','',util)),
card([
"List.of() creates an unmodifiable list: adding or removing elements would throw UnsupportedOperationException. Build a separate ArrayList when changes are needed; adding Jules to the mutable copy leaves the original list unchanged.",
"List.of() crée une liste non modifiable : ajouter ou supprimer des éléments déclencherait UnsupportedOperationException. Créez une ArrayList séparée si des modifications sont nécessaires ; ajouter Jules à la copie laisse l'original intact.",
"List.of() crea una lista no modificable: añadir o eliminar elementos lanzaría UnsupportedOperationException. Crea otra ArrayList para cambios; añadir Jules a la copia deja intacta la lista original.",
"List.of() crea una lista non modificabile: aggiungere o rimuovere elementi genererebbe UnsupportedOperationException. Crea un'ArrayList separata per modifiche; aggiungere Jules alla copia lascia intatto l'originale.",
"List.of() erzeugt eine unveränderbare Liste: Hinzufügen oder Entfernen würde UnsupportedOperationException auslösen. Erstelle für Änderungen eine eigene ArrayList; Jules in der veränderlichen Kopie lässt das Original unverändert.",
"List.of() cria uma lista não modificável: adicionar ou remover elementos lançaria UnsupportedOperationException. Crie outra ArrayList para mudanças; adicionar Jules à cópia deixa a lista original intacta."
],main('List<String> original = List.of("Alex");\nList<String> editable = new ArrayList<>(original);\neditable.add("Jules");\nSystem.out.println(original);\nSystem.out.println(editable);','[Alex]\n[Alex, Jules]','',util))
]
} satisfies ExpansionPack;

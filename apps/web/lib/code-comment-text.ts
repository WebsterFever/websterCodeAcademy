import type {Locale} from './i18n';

const strings = {
    class: [
        'Define the {name} class, which groups data and behavior.',
        'Déclarer la classe {name}, qui regroupe données et comportements.',
        'Declarar la clase {name}, que reúne datos y comportamiento.',
        'Dichiarare la classe {name}, che raggruppa dati e comportamento.',
        'Die Klasse {name} bündelt Daten und Verhalten.',
        'Declarar a classe {name}, que agrupa dados e comportamentos.'
    ],
    inheritance: [
        '{name} inherits behavior from {parent}.',
        '{name} hérite du comportement de {parent}.',
        '{name} hereda el comportamiento de {parent}.',
        '{name} eredita il comportamento di {parent}.',
        '{name} erbt Verhalten von {parent}.',
        '{name} herda o comportamento de {parent}.'
    ],
    implementation: [
        '{name} promises to implement the {parent} contract.',
        '{name} s’engage à respecter le contrat {parent}.',
        '{name} se compromete a implementar el contrato {parent}.',
        '{name} si impegna a implementare il contratto {parent}.',
        '{name} erfüllt den Vertrag {parent}.',
        '{name} se compromete a implementar o contrato {parent}.'
    ],
    abstractClass: [
        'Define abstract class {name}; it cannot be instantiated directly.',
        'Déclarer la classe abstraite {name} ; impossible de l’instancier directement.',
        'Declarar la clase abstracta {name}; no se puede instanciar directamente.',
        'Dichiarare la classe astratta {name}; non si può istanziare direttamente.',
        'Die abstrakte Klasse {name} kann nicht direkt instanziiert werden.',
        'Declarar a classe abstrata {name}; não pode ser instanciada diretamente.'
    ],
    main: [
        'Program entry point. Java calls main without creating a Main object.',
        'Point d’entrée. Java appelle main sans créer d’objet Main.',
        'Punto de entrada. Java llama a main sin crear un objeto Main.',
        'Punto di ingresso. Java chiama main senza creare un oggetto Main.',
        'Einstiegspunkt. Java ruft main ohne ein Main-Objekt auf.',
        'Ponto de entrada. Java chama main sem criar um objeto Main.'
    ],
    method: [
        'Define the {name} method; it runs only when called.',
        'Définir la méthode {name} ; elle s’exécute lorsqu’elle est appelée.',
        'Definir el método {name}; se ejecuta al llamarlo.',
        'Definire il metodo {name}; viene eseguito quando viene chiamato.',
        'Die Methode {name} wird ausgeführt, wenn sie aufgerufen wird.',
        'Definir o método {name}; ele é executado quando chamado.'
    ],
    abstractMethod: [
        'Declare the {name} contract; an implementation provides the body.',
        'Déclarer le contrat {name} ; une implémentation fournit le corps.',
        'Declarar el contrato {name}; una implementación aporta el cuerpo.',
        'Dichiarare il contratto {name}; un’implementazione fornisce il corpo.',
        'Die Deklaration von {name} legt den Vertrag fest; die Implementierung liefert den Rumpf.',
        'Declarar o contrato {name}; uma implementação fornece o corpo.'
    ],
    constructor: [
        'The {name} constructor initializes a new object.',
        'Le constructeur {name} initialise un nouvel objet.',
        'El constructor {name} inicializa un objeto nuevo.',
        'Il costruttore {name} inizializza un nuovo oggetto.',
        'Der Konstruktor {name} initialisiert ein neues Objekt.',
        'O construtor {name} inicializa um novo objeto.'
    ],
    interface: [
        'The {name} interface defines a contract for implementations.',
        'L’interface {name} définit un contrat pour les implémentations.',
        'La interfaz {name} define un contrato para las implementaciones.',
        'L’interfaccia {name} definisce un contratto per le implementazioni.',
        'Das Interface {name} definiert einen Vertrag für Implementierungen.',
        'A interface {name} define um contrato para as implementações.'
    ],
    enum: [
        'The {name} enum limits the possible values to named constants.',
        'L’énumération {name} limite les valeurs aux constantes nommées.',
        'El enum {name} limita los valores a constantes con nombre.',
        'L’enum {name} limita i valori alle costanti definite.',
        'Das Enum {name} beschränkt Werte auf benannte Konstanten.',
        'O enum {name} limita os valores às constantes nomeadas.'
    ],
    enumValue: [
        '{name} is one of the allowed enum values.',
        '{name} est une valeur autorisée de l’énumération.',
        '{name} es uno de los valores permitidos del enum.',
        '{name} è uno dei valori consentiti dell’enum.',
        '{name} ist einer der zulässigen Enum-Werte.',
        '{name} é um dos valores permitidos do enum.'
    ],
    record: [
        'A record stores components and generates accessors, equals, hashCode and toString.',
        'Un record stocke les composants et génère accesseurs, equals, hashCode et toString.',
        'Un record guarda componentes y genera accesores, equals, hashCode y toString.',
        'Un record conserva i componenti e genera accessori, equals, hashCode e toString.',
        'Ein Record speichert Komponenten und erzeugt Zugriffsmethoden, equals, hashCode und toString.',
        'Um record armazena componentes e gera acessores, equals, hashCode e toString.'
    ],
    annotation: [
        'Define {name}, a custom annotation that can attach metadata.',
        'Définir {name}, une annotation personnalisée qui ajoute des métadonnées.',
        'Definir {name}, una anotación personalizada que añade metadatos.',
        'Definire {name}, un’annotazione personalizzata che aggiunge metadati.',
        '{name} ist eine eigene Annotation für Metadaten.',
        'Definir {name}, uma anotação personalizada para metadados.'
    ],
    override: [
        'Ask the compiler to check that this method overrides inherited behavior.',
        'Demander au compilateur de vérifier la redéfinition d’une méthode héritée.',
        'Pedir al compilador que verifique que se sobrescribe un método heredado.',
        'Chiedere al compilatore di verificare la ridefinizione di un metodo ereditato.',
        'Der Compiler prüft, ob diese Methode geerbtes Verhalten überschreibt.',
        'Pedir ao compilador para verificar a sobrescrita de um método herdado.'
    ],
    retention: [
        'RUNTIME keeps the annotation available to reflection while the program runs.',
        'RUNTIME rend l’annotation accessible par réflexion pendant l’exécution.',
        'RUNTIME permite consultar la anotación mediante reflexión durante la ejecución.',
        'RUNTIME rende l’annotazione accessibile tramite reflection durante l’esecuzione.',
        'RUNTIME hält die Annotation zur Laufzeit für Reflection verfügbar.',
        'RUNTIME mantém a anotação acessível por reflection durante a execução.'
    ],
    target: [
        'Restrict where this annotation may be used: {value}.',
        'Limiter l’utilisation de l’annotation à : {value}.',
        'Limitar el uso de la anotación a: {value}.',
        'Limitare l’uso dell’annotazione a: {value}.',
        'Die Annotation darf nur hier verwendet werden: {value}.',
        'Limitar o uso da anotação a: {value}.'
    ],
    import: [
        'Import {name} so this file can use the library types by their short names.',
        'Importer {name} pour utiliser les types de la bibliothèque par leur nom court.',
        'Importar {name} para usar los tipos de la biblioteca por su nombre corto.',
        'Importare {name} per usare i tipi della libreria con il nome breve.',
        '{name} importieren, um Bibliothekstypen mit kurzen Namen zu verwenden.',
        'Importar {name} para usar os tipos da biblioteca pelo nome curto.'
    ],
    variable: [
        'Declare {name} as {type} and initialize it with {value}.',
        'Déclarer {name} de type {type} et l’initialiser avec {value}.',
        'Declarar {name} como {type} e inicializarlo con {value}.',
        'Dichiarare {name} di tipo {type} e inizializzarlo con {value}.',
        '{name} als {type} deklarieren und mit {value} initialisieren.',
        'Declarar {name} como {type} e inicializar com {value}.'
    ],
    declaration: [
        'Declare {name} with type {type}; no explicit starting value is assigned here.',
        'Déclarer {name} de type {type} ; aucune valeur initiale explicite ici.',
        'Declarar {name} con tipo {type}; aquí no se asigna un valor inicial explícito.',
        'Dichiarare {name} di tipo {type}; qui non è assegnato un valore iniziale esplicito.',
        '{name} als {type} deklarieren; hier wird kein expliziter Anfangswert zugewiesen.',
        'Declarar {name} com o tipo {type}; nenhum valor inicial explícito aqui.'
    ],
    field: [
        'Store {name} as a {type} field of the class.',
        'Stocker {name} comme champ de type {type} dans la classe.',
        'Guardar {name} como un campo de tipo {type} de la clase.',
        'Conservare {name} come campo di tipo {type} nella classe.',
        '{name} ist ein Feld der Klasse vom Typ {type}.',
        'Armazenar {name} como um campo de tipo {type} da classe.'
    ],
    constant: [
        '{name} is final: once assigned, this variable cannot be reassigned.',
        '{name} est final : après affectation, cette variable ne peut plus être réaffectée.',
        '{name} es final: una vez asignada, esta variable no se puede reasignar.',
        '{name} è final: una volta assegnata, la variabile non può essere riassegnata.',
        '{name} ist final: Nach der Zuweisung kann die Variable nicht neu zugewiesen werden.',
        '{name} é final: após a atribuição, a variável não pode ser reatribuída.'
    ],
    inferred: [
        'Java infers the fixed type of {name} from {value}.',
        'Java déduit le type fixe de {name} à partir de {value}.',
        'Java infiere el tipo fijo de {name} a partir de {value}.',
        'Java deduce il tipo fisso di {name} da {value}.',
        'Java leitet den festen Typ von {name} aus {value} ab.',
        'Java infere o tipo fixo de {name} a partir de {value}.'
    ],
    cast: [
        'Explicitly convert {value} to {type} and assign the result to {name}.',
        'Convertir explicitement {value} en {type} et affecter le résultat à {name}.',
        'Convertir explícitamente {value} a {type} y asignar el resultado a {name}.',
        'Convertire esplicitamente {value} in {type} e assegnare il risultato a {name}.',
        '{value} explizit in {type} umwandeln und das Ergebnis {name} zuweisen.',
        'Converter explicitamente {value} para {type} e atribuir o resultado a {name}.'
    ],
    intCast: [
        'Convert {value} to int; a fractional part is truncated toward zero.',
        'Convertir {value} en int ; la partie fractionnaire est tronquée vers zéro.',
        'Convertir {value} a int; la parte fraccionaria se trunca hacia cero.',
        'Convertire {value} in int; la parte frazionaria viene troncata verso zero.',
        '{value} in int umwandeln; Nachkommastellen werden in Richtung null abgeschnitten.',
        'Converter {value} para int; a parte fracionária é truncada em direção a zero.'
    ],
    widen: [
        'Store {value} in long {name}; a smaller integral value fits without an explicit cast.',
        'Stocker {value} dans long {name} ; un entier plus petit tient sans conversion explicite.',
        'Guardar {value} en long {name}; un entero de menor rango cabe sin conversión explícita.',
        'Salvare {value} in long {name}; un intero di intervallo minore entra senza cast esplicito.',
        '{value} in long {name} speichern; ein kleinerer Ganzzahltyp passt ohne expliziten Cast.',
        'Armazenar {value} em long {name}; um inteiro de menor alcance cabe sem cast explícito.'
    ],
    newObject: [
        'Create a new {type} instance and store its reference in {name}.',
        'Créer une instance de {type} et stocker sa référence dans {name}.',
        'Crear una instancia de {type} y guardar su referencia en {name}.',
        'Creare un’istanza di {type} e salvare il riferimento in {name}.',
        'Eine neue {type}-Instanz erzeugen und die Referenz in {name} speichern.',
        'Criar uma instância de {type} e guardar a referência em {name}.'
    ],
    array: [
        'Create an array for {name}; its indices start at zero.',
        'Créer le tableau {name} ; ses indices commencent à zéro.',
        'Crear el array {name}; sus índices empiezan en cero.',
        'Creare l’array {name}; gli indici iniziano da zero.',
        'Das Array {name} erstellen; seine Indizes beginnen bei null.',
        'Criar o vetor {name}; seus índices começam em zero.'
    ],
    print: [
        'Print {value} to the console, followed by a new line.',
        'Afficher {value} dans la console, puis passer à la ligne.',
        'Mostrar {value} en la consola y después saltar de línea.',
        'Stampare {value} nella console e andare a capo.',
        '{value} in der Konsole ausgeben und eine neue Zeile beginnen.',
        'Exibir {value} no console e avançar para a próxima linha.'
    ],
    assign: [
        'Update {name} with the result of {value}.',
        'Mettre à jour {name} avec le résultat de {value}.',
        'Actualizar {name} con el resultado de {value}.',
        'Aggiornare {name} con il risultato di {value}.',
        '{name} mit dem Ergebnis von {value} aktualisieren.',
        'Atualizar {name} com o resultado de {value}.'
    ],
    update: [
        'Change {name} by one with {value}.',
        'Modifier {name} d’une unité avec {value}.',
        'Cambiar {name} en una unidad con {value}.',
        'Modificare {name} di un’unità con {value}.',
        '{name} mit {value} um eins ändern.',
        'Alterar {name} em uma unidade com {value}.'
    ],
    call: [
        'Call {name} to perform this operation.',
        'Appeler {name} pour effectuer cette opération.',
        'Llamar a {name} para realizar esta operación.',
        'Chiamare {name} per eseguire questa operazione.',
        '{name} aufrufen, um diese Operation auszuführen.',
        'Chamar {name} para realizar esta operação.'
    ],
    returnValue: [
        'Return {value} to the caller and finish the method.',
        'Renvoyer {value} à l’appelant et terminer la méthode.',
        'Devolver {value} al llamador y terminar el método.',
        'Restituire {value} al chiamante e terminare il metodo.',
        '{value} an den Aufrufer zurückgeben und die Methode beenden.',
        'Retornar {value} ao chamador e encerrar o método.'
    ],
    returnVoid: [
        'Exit the method immediately without returning a value.',
        'Quitter immédiatement la méthode sans renvoyer de valeur.',
        'Salir del método inmediatamente sin devolver un valor.',
        'Uscire immediatamente dal metodo senza restituire un valore.',
        'Die Methode sofort ohne Rückgabewert beenden.',
        'Sair imediatamente do método sem retornar valor.'
    ],
    condition: [
        'Run the following branch only if {value} evaluates to true.',
        'Exécuter cette branche uniquement si {value} vaut true.',
        'Ejecutar esta rama solo si {value} es true.',
        'Eseguire questo ramo solo se {value} è true.',
        'Diesen Zweig nur ausführen, wenn {value} true ergibt.',
        'Executar este bloco apenas se {value} resultar em true.'
    ],
    else: [
        'Run this alternative when the preceding if condition is false.',
        'Exécuter cette alternative si la condition if précédente est fausse.',
        'Ejecutar esta alternativa si la condición if anterior es falsa.',
        'Eseguire questa alternativa se la condizione if precedente è falsa.',
        'Diesen alternativen Zweig ausführen, wenn die if-Bedingung falsch ist.',
        'Executar esta alternativa quando a condição if anterior for falsa.'
    ],
    for: [
        'Repeat using this initialization, condition and update: {value}.',
        'Répéter avec cette initialisation, condition et mise à jour : {value}.',
        'Repetir con esta inicialización, condición y actualización: {value}.',
        'Ripetere con inizializzazione, condizione e aggiornamento: {value}.',
        'Schleife mit Initialisierung, Bedingung und Aktualisierung: {value}.',
        'Repetir com inicialização, condição e atualização: {value}.'
    ],
    foreach: [
        'Visit each element of the collection or array: {value}.',
        'Parcourir chaque élément de la collection ou du tableau : {value}.',
        'Recorrer cada elemento de la colección o array: {value}.',
        'Visitare ogni elemento della collezione o array: {value}.',
        'Jedes Element der Sammlung oder des Arrays durchlaufen: {value}.',
        'Percorrer cada elemento da coleção ou vetor: {value}.'
    ],
    while: [
        'Check {value} before each repetition; stop when false.',
        'Vérifier {value} avant chaque itération ; arrêter si faux.',
        'Comprobar {value} antes de cada repetición; detenerse si es falso.',
        'Controllare {value} prima di ogni iterazione; fermarsi quando è falso.',
        '{value} vor jedem Durchlauf prüfen; bei false stoppen.',
        'Verificar {value} antes de cada repetição; parar quando for falso.'
    ],
    do: [
        'Execute the body at least once; the condition is checked afterward.',
        'Exécuter le bloc au moins une fois ; la condition est testée ensuite.',
        'Ejecutar el bloque al menos una vez; la condición se comprueba después.',
        'Eseguire il blocco almeno una volta; la condizione viene verificata dopo.',
        'Den Rumpf mindestens einmal ausführen; danach die Bedingung prüfen.',
        'Executar o bloco pelo menos uma vez; a condição é verificada depois.'
    ],
    break: [
        'Leave the nearest enclosing loop or switch.',
        'Quitter la boucle ou le switch englobant le plus proche.',
        'Salir del bucle o switch envolvente más cercano.',
        'Uscire dal ciclo o switch contenitore più vicino.',
        'Die nächste umgebende Schleife oder switch-Anweisung verlassen.',
        'Sair do laço ou switch mais próximo.'
    ],
    continue: [
        'Skip the rest of this iteration and continue with the loop.',
        'Ignorer le reste de cette itération et poursuivre la boucle.',
        'Saltar el resto de esta iteración y continuar el bucle.',
        'Saltare il resto di questa iterazione e continuare il ciclo.',
        'Den Rest dieses Durchlaufs überspringen und die Schleife fortsetzen.',
        'Pular o restante desta iteração e continuar o laço.'
    ],
    switch: [
        'Choose a branch based on {value}.',
        'Choisir une branche selon {value}.',
        'Elegir una rama según {value}.',
        'Scegliere un ramo in base a {value}.',
        'Einen Zweig anhand von {value} auswählen.',
        'Escolher um caso com base em {value}.'
    ],
    case: [
        'Handle the matching choice: {value}.',
        'Traiter le choix correspondant : {value}.',
        'Procesar la opción correspondiente: {value}.',
        'Gestire la scelta corrispondente: {value}.',
        'Die passende Auswahl behandeln: {value}.',
        'Tratar a opção correspondente: {value}.'
    ],
    defaultCase: [
        'Use this fallback when no other case matches.',
        'Utiliser ce cas par défaut si aucun autre ne correspond.',
        'Usar este caso por defecto si no coincide otro.',
        'Usare questo caso predefinito quando nessun altro corrisponde.',
        'Diesen Standardfall verwenden, wenn kein anderer passt.',
        'Usar este caso padrão quando nenhum outro corresponder.'
    ],
    try: [
        'Attempt code that may throw an exception.',
        'Essayer le code susceptible de lever une exception.',
        'Intentar código que puede lanzar una excepción.',
        'Tentare il codice che può generare un’eccezione.',
        'Code ausführen, der eine Exception auslösen kann.',
        'Tentar executar código que pode lançar uma exceção.'
    ],
    resources: [
        'Automatically close the declared resource when leaving this try block.',
        'Fermer automatiquement la ressource en quittant ce bloc try.',
        'Cerrar automáticamente el recurso al salir de este bloque try.',
        'Chiudere automaticamente la risorsa quando si esce da questo blocco try.',
        'Die deklarierte Ressource beim Verlassen dieses try-Blocks automatisch schließen.',
        'Fechar automaticamente o recurso ao sair deste bloco try.'
    ],
    catch: [
        'Handle exceptions matching {value}.',
        'Traiter les exceptions correspondant à {value}.',
        'Manejar excepciones que coincidan con {value}.',
        'Gestire le eccezioni che corrispondono a {value}.',
        'Exceptions vom passenden Typ behandeln: {value}.',
        'Tratar exceções correspondentes a {value}.'
    ],
    finally: [
        'Attempt cleanup when control leaves the try/catch, even after an exception.',
        'Effectuer le nettoyage en quittant try/catch, même après une exception.',
        'Intentar la limpieza al salir de try/catch, incluso tras una excepción.',
        'Tentare la pulizia all’uscita da try/catch, anche dopo un’eccezione.',
        'Beim Verlassen von try/catch auch nach einer Exception aufräumen.',
        'Tentar a limpeza ao sair do try/catch, mesmo após uma exceção.'
    ],
    throw: [
        'Signal a failure by throwing {value}; normal execution stops here.',
        'Signaler un échec en levant {value} ; l’exécution normale s’arrête ici.',
        'Señalar un fallo lanzando {value}; la ejecución normal se detiene aquí.',
        'Segnalare un errore lanciando {value}; l’esecuzione normale si interrompe qui.',
        'Einen Fehler mit {value} auslösen; die normale Ausführung endet hier.',
        'Sinalizar uma falha lançando {value}; a execução normal para aqui.'
    ],
    super: [
        'Initialize the parent part of this object using its constructor.',
        'Initialiser la partie héritée de l’objet avec le constructeur parent.',
        'Inicializar la parte heredada del objeto con el constructor padre.',
        'Inizializzare la parte ereditata dell’oggetto con il costruttore padre.',
        'Den geerbten Teil des Objekts über den Elternkonstruktor initialisieren.',
        'Inicializar a parte herdada do objeto com o construtor da classe pai.'
    ],

    readLine: ["Read an entire line as text from the scanner.", "Lire une ligne complète de texte avec le scanner.", "Leer una línea completa de texto con el scanner.", "Leggere una riga intera di testo con lo scanner.", "Eine ganze Textzeile mit dem Scanner lesen.", "Ler uma linha inteira de texto com o scanner."],
    readInt: ["Read the next integer token from the scanner.", "Lire le prochain entier avec le scanner.", "Leer el siguiente entero con el scanner.", "Leggere il prossimo intero con lo scanner.", "Das nächste ganze Zahlentoken mit dem Scanner lesen.", "Ler o próximo inteiro com o scanner."],
    readDouble: ["Read the next decimal number from the scanner.", "Lire le prochain nombre décimal avec le scanner.", "Leer el siguiente número decimal con el scanner.", "Leggere il prossimo numero decimale con lo scanner.", "Die nächste Dezimalzahl mit dem Scanner lesen.", "Ler o próximo número decimal com o scanner."],
    readToken: ["Consume the next token from the scanner.", "Consommer le prochain élément du scanner.", "Consumir el siguiente token del scanner.", "Consumare il prossimo token dello scanner.", "Das nächste Token des Scanners verbrauchen.", "Consumir o próximo token do scanner."],
    append: ["Append the supplied text or value to the existing StringBuilder.", "Ajouter le texte ou la valeur au StringBuilder existant.", "Añadir el texto o valor al StringBuilder existente.", "Aggiungere testo o valore allo StringBuilder esistente.", "Text oder Wert an den vorhandenen StringBuilder anhängen.", "Adicionar o texto ou valor ao StringBuilder existente."],
    add: ["Add the supplied element to the collection.", "Ajouter l’élément à la collection.", "Añadir el elemento a la colección.", "Aggiungere l’elemento alla collezione.", "Das angegebene Element zur Sammlung hinzufügen.", "Adicionar o elemento à coleção."],
    put: ["Associate a key with its value, replacing the old value for that key if present.", "Associer une clé à sa valeur, en remplaçant l’ancienne si elle existe.", "Asociar una clave con un valor, reemplazando el anterior si existe.", "Associare una chiave al valore, sostituendo il vecchio valore se presente.", "Einen Schlüssel einem Wert zuordnen und einen vorhandenen Wert ersetzen.", "Associar uma chave ao valor, substituindo o anterior se existir."],
    remove: ["Remove the specified item or mapping.", "Supprimer l’élément ou l’association spécifiée.", "Eliminar el elemento o asociación especificados.", "Rimuovere l’elemento o associazione indicati.", "Das angegebene Element oder die Zuordnung entfernen.", "Remover o elemento ou associação indicado."],
    get: ["Retrieve the item at the specified index or key.", "Récupérer l’élément à l’indice ou à la clé spécifiée.", "Obtener el elemento en el índice o clave especificados.", "Recuperare l’elemento all’indice o chiave indicati.", "Das Element am angegebenen Index oder Schlüssel abrufen.", "Recuperar o elemento pelo índice ou chave informado."],
    sort: ["Reorder the list in place using the given comparison rule.", "Trier la liste sur place selon la règle de comparaison donnée.", "Ordenar la lista en el mismo lugar con la regla de comparación indicada.", "Ordinare la lista in posizione usando il criterio dato.", "Die Liste direkt nach der angegebenen Vergleichsregel sortieren.", "Ordenar a lista no próprio lugar pela regra de comparação informada."],
    stream: ["Create a stream pipeline to process the elements.", "Créer un flux Stream pour traiter les éléments.", "Crear un flujo Stream para procesar los elementos.", "Creare uno stream per elaborare gli elementi.", "Eine Stream-Pipeline zur Verarbeitung der Elemente erstellen.", "Criar um fluxo Stream para processar os elementos."],
    filter: ["Keep only stream elements for which the predicate is true.", "Conserver les éléments du flux pour lesquels le prédicat est vrai.", "Conservar los elementos del stream cuyo predicado es verdadero.", "Conservare gli elementi dello stream per cui il predicato è vero.", "Nur Stream-Elemente behalten, deren Prädikat true ergibt.", "Manter apenas os elementos do stream cujo predicado é verdadeiro."],
    map: ["Transform each stream element using the supplied function.", "Transformer chaque élément du flux avec la fonction fournie.", "Transformar cada elemento del stream con la función indicada.", "Trasformare ogni elemento dello stream con la funzione fornita.", "Jedes Stream-Element mit der angegebenen Funktion umwandeln.", "Transformar cada elemento do stream com a função informada."],
    flatMap: ["Transform and flatten nested streams into individual elements.", "Transformer et aplatir les flux imbriqués en éléments individuels.", "Transformar y aplanar streams anidados en elementos individuales.", "Trasformare e appiattire gli stream annidati in elementi singoli.", "Verschachtelte Streams in einzelne Elemente umwandeln und abflachen.", "Transformar e achatar streams aninhados em elementos individuais."],
    mapToDouble: ["Convert stream elements to primitive double values for numeric calculations.", "Convertir les éléments du flux en double primitifs pour les calculs.", "Convertir elementos del stream a double primitivos para cálculos numéricos.", "Convertire gli elementi dello stream in double primitivi per i calcoli.", "Stream-Elemente für Berechnungen in primitive double-Werte umwandeln.", "Converter elementos do stream em double primitivos para cálculos."],
    collect: ["Finish the stream and collect its elements using the specified collector.", "Terminer le flux en collectant ses éléments avec le collecteur indiqué.", "Finalizar el stream y recoger sus elementos mediante el collector indicado.", "Terminare lo stream raccogliendo gli elementi con il collector indicato.", "Den Stream abschließen und Elemente mit dem angegebenen Collector sammeln.", "Finalizar o stream e coletar os elementos com o coletor indicado."],
    grouping: ["Group stream elements by the key returned by the classifier.", "Regrouper les éléments du flux par la clé renvoyée par le classificateur.", "Agrupar los elementos del stream por la clave devuelta por el clasificador.", "Raggruppare gli elementi dello stream per la chiave restituita dal classificatore.", "Stream-Elemente nach dem vom Klassifikator gelieferten Schlüssel gruppieren.", "Agrupar elementos do stream pela chave retornada pelo classificador."],
    joining: ["Combine the text elements into one String, using the chosen delimiter.", "Combiner les éléments textuels en une String avec le séparateur choisi.", "Combinar los elementos de texto en un String con el separador indicado.", "Combinare gli elementi testuali in una String con il delimitatore scelto.", "Textelemente mit dem gewählten Trennzeichen zu einem String verbinden.", "Combinar os elementos textuais em uma String com o separador escolhido."],
    sum: ["Compute the sum of the numeric stream values.", "Calculer la somme des valeurs numériques du flux.", "Calcular la suma de los valores numéricos del stream.", "Calcolare la somma dei valori numerici dello stream.", "Die Summe der numerischen Stream-Werte berechnen.", "Calcular a soma dos valores numéricos do stream."],
    average: ["Calculate the average; it is empty when there are no values.", "Calculer la moyenne ; elle est vide si aucune valeur n’est présente.", "Calcular el promedio; está vacío si no hay valores.", "Calcolare la media; è vuota se non ci sono valori.", "Den Mittelwert berechnen; ohne Werte ist er leer.", "Calcular a média; ela estará vazia se não houver valores."],
    orElse: ["Use the fallback value if the Optional is empty.", "Utiliser la valeur de secours si l’Optional est vide.", "Usar el valor alternativo si el Optional está vacío.", "Usare il valore alternativo se l’Optional è vuoto.", "Den Ersatzwert verwenden, falls das Optional leer ist.", "Usar o valor alternativo se o Optional estiver vazio."],
    toList: ["Finish the stream by collecting its values into a list.", "Terminer le flux en rassemblant ses valeurs dans une liste.", "Finalizar el stream recogiendo sus valores en una lista.", "Terminare lo stream raccogliendo i valori in una lista.", "Den Stream abschließen und seine Werte in einer Liste sammeln.", "Finalizar o stream coletando seus valores em uma lista."],
    forEach: ["Perform the supplied action for every element.", "Exécuter l’action fournie pour chaque élément.", "Ejecutar la acción indicada para cada elemento.", "Eseguire l’azione fornita per ogni elemento.", "Die angegebene Aktion für jedes Element ausführen.", "Executar a ação informada para cada elemento."],
    sorted: ["Produce a sorted stream, without modifying the original source collection.", "Produire un flux trié sans modifier la collection source.", "Producir un stream ordenado sin modificar la colección original.", "Produrre uno stream ordinato senza modificare la collezione originale.", "Einen sortierten Stream erzeugen, ohne die Quellsammlung zu ändern.", "Produzir um stream ordenado sem alterar a coleção original."],
    parseInt: ["Convert text to an int; invalid text throws NumberFormatException.", "Convertir le texte en int ; un texte invalide lève NumberFormatException.", "Convertir texto a int; un texto inválido lanza NumberFormatException.", "Convertire il testo in int; un testo non valido genera NumberFormatException.", "Text in int umwandeln; ungültiger Text löst NumberFormatException aus.", "Converter texto em int; texto inválido lança NumberFormatException."],
    fields: ["Inspect fields declared directly on this class using reflection.", "Inspecter les champs déclarés directement dans cette classe par réflexion.", "Inspeccionar los campos declarados directamente en esta clase mediante reflexión.", "Ispezionare i campi dichiarati direttamente nella classe tramite reflection.", "Die direkt in dieser Klasse deklarierten Felder per Reflection untersuchen.", "Inspecionar os campos declarados diretamente nesta classe usando reflection."],
    methods: ["Inspect methods declared directly on this class using reflection.", "Inspecter les méthodes déclarées directement dans cette classe par réflexion.", "Inspeccionar los métodos declarados directamente en esta clase mediante reflexión.", "Ispezionare i metodi dichiarati direttamente nella classe tramite reflection.", "Die direkt in dieser Klasse deklarierten Methoden per Reflection untersuchen.", "Inspecionar os métodos declarados diretamente nesta classe usando reflection."],
    invoke: ["Call the selected method reflectively on the provided object.", "Appeler la méthode sélectionnée par réflexion sur l’objet fourni.", "Invocar el método seleccionado mediante reflexión en el objeto indicado.", "Invocare il metodo selezionato tramite reflection sull’oggetto fornito.", "Die gewählte Methode per Reflection am angegebenen Objekt aufrufen.", "Invocar via reflection o método selecionado no objeto informado."],
    hasInt: ["Check whether the next input token is an integer without consuming it.", "Vérifier si le prochain élément est un entier sans le consommer.", "Comprobar si el siguiente token es un entero sin consumirlo.", "Verificare se il prossimo token è un intero senza consumarlo.", "Prüfen, ob das nächste Eingabetoken eine Ganzzahl ist, ohne es zu verbrauchen.", "Verificar se o próximo token é inteiro sem consumi-lo."],
    instanceof: ["Check the runtime type of the object; null does not match.", "Vérifier le type réel de l’objet ; null ne correspond pas.", "Comprobar el tipo real del objeto; null no coincide.", "Controllare il tipo effettivo dell’oggetto; null non corrisponde.", "Den Laufzeittyp des Objekts prüfen; null passt nicht.", "Verificar o tipo real do objeto; null não corresponde."],
    privateField: ["Keep {name} private so outside code cannot access the field directly.", "Garder {name} privé pour empêcher l’accès direct depuis l’extérieur.", "Mantener {name} privado para impedir el acceso directo desde fuera.", "Mantenere {name} privato per impedire accessi diretti dall’esterno.", "{name} privat halten, damit externer Code nicht direkt auf das Feld zugreifen kann.", "Manter {name} privado para impedir acesso direto de código externo."],
    returnAbstract: ["Declare {name} without a body; subclasses must provide an implementation unless they remain abstract.", "Déclarer {name} sans corps ; les sous-classes concrètes doivent l’implémenter.", "Declarar {name} sin cuerpo; las subclases concretas deben implementarlo.", "Dichiarare {name} senza corpo; le sottoclassi concrete devono implementarlo.", "{name} ohne Rumpf deklarieren; konkrete Unterklassen müssen die Methode implementieren.", "Declarar {name} sem corpo; subclasses concretas devem implementá-lo."],

    inferredType: ["Java infers {type} for {name} from {value}; this type does not change later.", "Java déduit {type} pour {name} à partir de {value} ; le type ne change pas ensuite.", "Java infiere {type} para {name} a partir de {value}; el tipo no cambia después.", "Java deduce {type} per {name} da {value}; il tipo non cambia in seguito.", "Java leitet {type} für {name} aus {value} ab; dieser Typ ändert sich später nicht.", "Java infere {type} para {name} a partir de {value}; esse tipo não muda depois."],
    boxed: ["Store {value} in the wrapper object {name} of type {type}.", "Stocker {value} dans l’objet enveloppe {name} de type {type}.", "Guardar {value} en el objeto envoltorio {name} de tipo {type}.", "Conservare {value} nell’oggetto wrapper {name} di tipo {type}.", "{value} im Wrapper-Objekt {name} vom Typ {type} speichern.", "Armazenar {value} no objeto wrapper {name} do tipo {type}."],

    intCastAssign: ["Convert {value} to int, truncating the fractional part toward zero, and save it in {name}.", "Convertir {value} en int en tronquant la fraction vers zéro, puis stocker dans {name}.", "Convertir {value} a int, truncando la parte fraccionaria hacia cero, y guardar en {name}.", "Convertire {value} in int, troncando la parte frazionaria verso zero, e salvare in {name}.", "{value} in int umwandeln, den Nachkommateil Richtung null abschneiden und in {name} speichern.", "Converter {value} para int, truncando a parte fracionária em direção a zero, e guardar em {name}."],
    and: ["Both sides of && must be true; the right side is skipped when the left is false.", "Les deux côtés de && doivent être vrais ; le côté droit est ignoré si le gauche est faux.", "Ambos lados de && deben ser verdaderos; se omite la derecha si la izquierda es falsa.", "Entrambi i lati di && devono essere veri; il lato destro viene saltato se il sinistro è falso.", "Beide Seiten von && müssen true sein; rechts wird bei false links nicht ausgewertet.", "Os dois lados de && precisam ser verdadeiros; o lado direito não é avaliado se o esquerdo for falso."],
    or: ["At least one side of || must be true; the right side is skipped when the left is true.", "Au moins un côté de || doit être vrai ; le côté droit est ignoré si le gauche est vrai.", "Al menos un lado de || debe ser verdadero; se omite la derecha si la izquierda es verdadera.", "Almeno un lato di || deve essere vero; il lato destro viene saltato se il sinistro è vero.", "Mindestens eine Seite von || muss true sein; rechts wird bei true links nicht ausgewertet.", "Pelo menos um lado de || precisa ser verdadeiro; o lado direito não é avaliado se o esquerdo for verdadeiro."],
    negate: ["The ! operator reverses the boolean result.", "L’opérateur ! inverse le résultat booléen.", "El operador ! invierte el resultado booleano.", "L’operatore ! inverte il risultato booleano.", "Der Operator ! kehrt den booleschen Wert um.", "O operador ! inverte o resultado booleano."],
    compare: ["Compare {left} and {right} using {operator}; the result is true or false.", "Comparer {left} et {right} avec {operator} ; le résultat est true ou false.", "Comparar {left} y {right} con {operator}; el resultado es true o false.", "Confrontare {left} e {right} con {operator}; il risultato è true o false.", "{left} und {right} mit {operator} vergleichen; das Ergebnis ist true oder false.", "Comparar {left} e {right} com {operator}; o resultado é true ou false."],
    compound: ["Apply {operator} to {name} and {value}, then store the result back in {name}.", "Appliquer {operator} à {name} et {value}, puis stocker le résultat dans {name}.", "Aplicar {operator} a {name} y {value}, y guardar el resultado en {name}.", "Applicare {operator} a {name} e {value}, poi salvare il risultato in {name}.", "{operator} auf {name} und {value} anwenden und das Ergebnis zurück in {name} speichern.", "Aplicar {operator} a {name} e {value}, depois guardar o resultado em {name}."],
    concat: ["The + operator joins text with other values here.", "L’opérateur + assemble ici du texte et d’autres valeurs.", "El operador + une texto con otros valores aquí.", "L’operatore + unisce qui testo e altri valori.", "Der Operator + verbindet hier Text mit anderen Werten.", "O operador + concatena texto com outros valores aqui."],
    arithmetic: ["Evaluate {left} {operator} {right} before using the result.", "Évaluer {left} {operator} {right} avant d’utiliser le résultat.", "Evaluar {left} {operator} {right} antes de usar el resultado.", "Valutare {left} {operator} {right} prima di usare il risultato.", "{left} {operator} {right} berechnen, bevor das Ergebnis verwendet wird.", "Calcular {left} {operator} {right} antes de usar o resultado."],

    metadata: ["Attach the {name} annotation as metadata to this declaration.", "Ajouter l’annotation {name} comme métadonnée à cette déclaration.", "Añadir la anotación {name} como metadato a esta declaración.", "Applicare l’annotazione {name} come metadato a questa dichiarazione.", "Die Annotation {name} als Metadatum an diese Deklaration anhängen.", "Aplicar a anotação {name} como metadado a esta declaração."],
    createObject: ["Create a new {type} object using its constructor.", "Créer un nouvel objet {type} avec son constructeur.", "Crear un objeto {type} mediante su constructor.", "Creare un nuovo oggetto {type} tramite il suo costruttore.", "Ein neues {type}-Objekt über seinen Konstruktor erzeugen.", "Criar um novo objeto {type} usando seu construtor."],
    row: ["These values form one row of the two-dimensional array.", "Ces valeurs forment une ligne du tableau à deux dimensions.", "Estos valores forman una fila del array bidimensional.", "Questi valori formano una riga dell’array bidimensionale.", "Diese Werte bilden eine Zeile des zweidimensionalen Arrays.", "Esses valores formam uma linha da matriz bidimensional."],
    listOf: ["List.of creates an unmodifiable list containing these elements.", "List.of crée une liste non modifiable contenant ces éléments.", "List.of crea una lista no modificable con estos elementos.", "List.of crea una lista non modificabile con questi elementi.", "List.of erstellt eine unveränderbare Liste mit diesen Elementen.", "List.of cria uma lista não modificável contendo esses elementos."],
    compareKey: ["Define a comparator that extracts a sort key from each element.", "Définir un comparateur qui extrait une clé de tri de chaque élément.", "Definir un comparador que extrae una clave de ordenación de cada elemento.", "Definire un comparatore che estrae una chiave di ordinamento da ogni elemento.", "Einen Comparator definieren, der aus jedem Element einen Sortierschlüssel extrahiert.", "Definir um comparador que extrai uma chave de ordenação de cada elemento."],
    tieBreak: ["Use this secondary key only when the primary comparison is equal.", "Utiliser cette clé secondaire uniquement en cas d’égalité du premier critère.", "Usar esta clave secundaria solo si el criterio principal es igual.", "Usare questa chiave secondaria solo quando il criterio principale è uguale.", "Diesen zweiten Schlüssel nur bei Gleichheit des ersten Vergleichs verwenden.", "Usar esta chave secundária somente quando a comparação principal for igual."],

    inputScanner: ["Create a Scanner connected to System.in, the standard input stream.", "Créer un Scanner connecté à System.in, le flux d’entrée standard.", "Crear un Scanner conectado a System.in, el flujo de entrada estándar.", "Creare uno Scanner collegato a System.in, il flusso di input standard.", "Einen Scanner mit System.in, dem Standardeingabestrom, verbinden.", "Criar um Scanner conectado a System.in, o fluxo de entrada padrão."],
    scannerLocale: ["Set the scanner’s number-reading locale. Locale.US uses a decimal point.", "Définir la langue régionale de lecture des nombres. Locale.US utilise un point décimal.", "Configurar la región para leer números. Locale.US utiliza punto decimal.", "Impostare la regione per leggere i numeri. Locale.US usa il punto decimale.", "Die Region für Zahlen festlegen. Locale.US verwendet den Dezimalpunkt.", "Configurar a região de leitura de números. Locale.US usa ponto decimal."],
    closeResource: ["Close this resource after reading; closing a Scanner on System.in also closes that input stream.", "Fermer cette ressource après la lecture ; fermer un Scanner sur System.in ferme aussi ce flux.", "Cerrar el recurso después de leer; cerrar un Scanner sobre System.in también cierra ese flujo.", "Chiudere la risorsa dopo la lettura; chiudere uno Scanner su System.in chiude anche quel flusso.", "Die Ressource nach dem Lesen schließen; ein Scanner auf System.in schließt dabei auch den Eingabestrom.", "Fechar esse recurso após a leitura; fechar um Scanner sobre System.in também fecha esse fluxo."],
} as const;

const localeIndex:Record<Locale,number>={en:0,fr:1,es:2,it:3,de:4,pt:5};
export type CommentKey=keyof typeof strings;
export function explain(locale:Locale,key:CommentKey,params:Record<string,string>={}){
    return strings[key][localeIndex[locale]].replace(/\{(\w+)\}/g,(match,name)=>params[name]??match);
}

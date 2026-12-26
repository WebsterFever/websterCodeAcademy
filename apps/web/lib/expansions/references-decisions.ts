import {card,main,print,util,type ExpansionPack} from './types';

const box = 'static class Box { int value = 10; }';

export default {
'jp-reference': [
card([
'Primitive copy: An int stores a whole-number value directly. Assigning original to copy duplicates 10; changing copy to 20 leaves original at 10.',
'Copie primitive : Un int contient directement une valeur entière. Affecter original à copy duplique 10 ; changer copy à 20 laisse original à 10.',
'Copia primitiva: Un int contiene directamente un valor entero. Asignar original a copy duplica 10; cambiar copy a 20 deja original en 10.',
'Copia primitiva: Un int contiene direttamente un valore intero. Assegnare original a copy duplica 10; cambiare copy a 20 lascia original a 10.',
'Primitive Kopie: Ein int speichert direkt einen Ganzzahlwert. Die Zuweisung an copy kopiert 10; eine Änderung auf 20 lässt original bei 10.',
'Cópia primitiva: Um int armazena diretamente um valor inteiro. Atribuir original a copy duplica 10; alterar copy para 20 mantém original em 10.'
],0),
card([
'Shared reference: first and second are two variables that refer to the same Box object, not two boxes. Changing second.value therefore changes the value visible through first.',
'Référence partagée : first et second désignent le même objet Box, pas deux boîtes. Modifier second.value change donc la valeur visible par first.',
'Referencia compartida: first y second apuntan al mismo objeto Box, no a dos cajas. Cambiar second.value cambia también el valor visible desde first.',
'Riferimento condiviso: first e second si riferiscono allo stesso oggetto Box, non a due scatole. Modificare second.value cambia anche il valore visibile da first.',
'Geteilte Referenz: first und second verweisen auf dasselbe Box-Objekt, nicht auf zwei Boxen. second.value zu ändern verändert deshalb den über first sichtbaren Wert.',
'Referência compartilhada: first e second apontam para o mesmo objeto Box, não duas caixas. Alterar second.value modifica também o valor visto por first.'
],1),
card([
'Independent objects: Each new Box() creates a different instance, with its own fields. Here only second changes; first still contains its initial value 10.',
'Objets indépendants : Chaque new Box() crée une instance distincte, avec ses propres champs. Seul second change ; first contient toujours sa valeur initiale 10.',
'Objetos independientes: Cada new Box() crea una instancia distinta, con sus propios campos. Solo cambia second; first conserva su valor inicial 10.',
'Oggetti indipendenti: Ogni new Box() crea un’istanza distinta, con campi propri. Cambia solo second; first conserva il valore iniziale 10.',
'Unabhängige Objekte: Jedes new Box() erzeugt eine eigene Instanz mit eigenen Feldern. Nur second wird geändert; first behält den Anfangswert 10.',
'Objetos independentes: Cada new Box() cria uma instância distinta, com seus próprios campos. Apenas second muda; first mantém o valor inicial 10.'
],2),
card([
'Identity with ==: For object references, == checks whether both variables refer to the very same object. Two separately constructed boxes can have equal field values while still being different objects.',
'Identité avec == : Pour les références, == vérifie si les variables désignent exactement le même objet. Deux boîtes distinctes peuvent avoir des champs égaux sans être le même objet.',
'Identidad con ==: Para referencias, == comprueba si ambas variables apuntan exactamente al mismo objeto. Dos cajas distintas pueden tener campos iguales sin ser el mismo objeto.',
'Identità con ==: Per i riferimenti, == verifica se entrambe le variabili si riferiscono allo stesso identico oggetto. Due scatole distinte possono avere campi uguali ma non essere lo stesso oggetto.',
'Identität mit ==: Bei Referenzen prüft ==, ob beide Variablen auf genau dasselbe Objekt zeigen. Zwei getrennte Boxen können gleiche Feldwerte haben und dennoch verschieden sein.',
'Identidade com ==: Para referências, == verifica se ambas as variáveis apontam para o mesmo objeto. Duas caixas separadas podem ter campos iguais sem serem o mesmo objeto.'
],main('Box first = new Box();\nBox alias = first;\nBox other = new Box();\nSystem.out.println(first == alias);\nSystem.out.println(first == other);','true\nfalse',box)),
card([
'Null means no object: A reference can hold null instead of pointing to an instance. Check it before reading a field; otherwise Java may throw NullPointerException.',
'null signifie aucun objet : Une référence peut contenir null au lieu de désigner une instance. Vérifiez-la avant de lire un champ ; sinon Java peut lever NullPointerException.',
'null significa ningún objeto: Una referencia puede contener null en vez de apuntar a una instancia. Compruébala antes de leer un campo; si no, Java puede lanzar NullPointerException.',
'null significa nessun oggetto: Un riferimento può contenere null anziché riferirsi a un’istanza. Controllalo prima di leggere un campo, altrimenti Java può sollevare NullPointerException.',
'null bedeutet kein Objekt: Eine Referenz kann null enthalten, statt auf eine Instanz zu verweisen. Prüfe sie vor dem Feldzugriff; sonst kann Java eine NullPointerException auslösen.',
'null significa nenhum objeto: Uma referência pode conter null em vez de apontar para uma instância. Verifique-a antes de acessar um campo; senão, Java pode lançar NullPointerException.'
],main('Box box = null;\nif (box == null) {\n    System.out.println("No box");\n} else {\n    System.out.println(box.value);\n}','No box',box)),
card([
'Reassigning an alias: Setting second to a new Box changes where second points, not where first points. The first object remains usable through first.',
'Réaffecter un alias : Affecter une nouvelle Box à second modifie sa destination, pas celle de first. Le premier objet reste accessible par first.',
'Reasignar un alias: Asignar una nueva Box a second cambia su referencia, no la de first. El primer objeto sigue disponible desde first.',
'Riassegnare un alias: Assegnare una nuova Box a second cambia il suo riferimento, non quello di first. Il primo oggetto resta accessibile tramite first.',
'Alias neu zuweisen: Eine neue Box an second zuweisen ändert dessen Referenz, nicht die von first. Das ursprüngliche Objekt ist weiter über first verfügbar.',
'Reatribuir um alias: Atribuir uma nova Box a second muda sua referência, não a de first. O primeiro objeto continua acessível por first.'
],main('Box first = new Box();\nBox second = first;\nsecond = new Box();\nsecond.value = 99;\nSystem.out.println(first.value);\nSystem.out.println(second.value);','10\n99',box)),
card([
'Arrays are objects: Assigning an array variable copies its reference, not its elements. Updating the first element through alias also updates data.',
'Les tableaux sont des objets : Affecter une variable tableau copie sa référence, pas ses éléments. Modifier le premier élément par alias modifie aussi data.',
'Los arrays son objetos: Asignar una variable de array copia su referencia, no los elementos. Actualizar el primer elemento mediante alias también modifica data.',
'Gli array sono oggetti: Assegnare una variabile array copia il riferimento, non gli elementi. Aggiornare il primo elemento tramite alias modifica anche data.',
'Arrays sind Objekte: Eine Array-Zuweisung kopiert die Referenz, nicht die Elemente. Eine Änderung des ersten Elements über alias ändert auch data.',
'Arrays são objetos: Atribuir uma variável de array copia a referência, não os elementos. Alterar o primeiro elemento por alias também modifica data.'
],main('int[] data = {1, 2, 3};\nint[] alias = data;\nalias[0] = 9;\nSystem.out.println(data[0]);','9')),
card([
'Copying an array: clone() creates another array with the same initial elements. With primitive elements, later changes to the copied array do not affect the original.',
'Copier un tableau : clone() crée un autre tableau avec les mêmes éléments initiaux. Pour des éléments primitifs, modifier la copie ne modifie pas l’original.',
'Copiar un array: clone() crea otro array con los mismos elementos iniciales. Con elementos primitivos, modificar la copia no afecta al original.',
'Copiare un array: clone() crea un altro array con gli stessi elementi iniziali. Con elementi primitivi, le modifiche alla copia non influenzano l’originale.',
'Array kopieren: clone() erzeugt ein weiteres Array mit denselben Anfangselementen. Bei primitiven Elementen beeinflussen spätere Änderungen der Kopie das Original nicht.',
'Copiar um array: clone() cria outro array com os mesmos elementos iniciais. Com elementos primitivos, mudanças na cópia não afetam o original.'
],main('int[] data = {1, 2};\nint[] copy = data.clone();\ncopy[0] = 9;\nSystem.out.println(data[0]);\nSystem.out.println(copy[0]);','1\n9')),
card([
'Primitive method parameter: Java passes values to methods, so the parameter receives its own copy of the argument. Changing number inside update does not change original.',
'Paramètre primitif : Java transmet des valeurs aux méthodes, donc le paramètre reçoit sa propre copie de l’argument. Modifier number dans update ne modifie pas original.',
'Parámetro primitivo: Java pasa valores a los métodos, por lo que el parámetro recibe su propia copia del argumento. Cambiar number dentro de update no modifica original.',
'Parametro primitivo: Java passa valori ai metodi, quindi il parametro riceve una propria copia dell’argomento. Modificare number in update non cambia original.',
'Primitiver Methodenparameter: Java übergibt Werte an Methoden, also erhält der Parameter eine eigene Kopie des Arguments. number in update zu ändern ändert original nicht.',
'Parâmetro primitivo: Java passa valores aos métodos, então o parâmetro recebe sua própria cópia do argumento. Alterar number dentro de update não modifica original.'
],main('int original = 10;\nupdate(original);\nSystem.out.println(original);','10','static void update(int number) { number = 99; }')),
card([
'Object method parameter: The copied reference still points to the caller’s object. A method can change that object’s fields even though Java passes the reference value by value.',
'Paramètre objet : La référence copiée désigne toujours l’objet de l’appelant. Une méthode peut modifier ses champs même si Java transmet la valeur de la référence.',
'Parámetro objeto: La referencia copiada sigue apuntando al objeto del llamador. Un método puede cambiar sus campos aunque Java pase el valor de referencia por valor.',
'Parametro oggetto: Il riferimento copiato punta ancora all’oggetto del chiamante. Un metodo può modificarne i campi anche se Java passa per valore la referenza.',
'Objektparameter: Die kopierte Referenz verweist weiterhin auf das Objekt des Aufrufers. Eine Methode kann dessen Felder ändern, obwohl Java den Referenzwert als Wert übergibt.',
'Parâmetro objeto: A referência copiada ainda aponta para o objeto de quem chamou. Um método pode alterar seus campos embora Java passe a referência por valor.'
],main('Box data = new Box();\nupdate(data);\nSystem.out.println(data.value);','42',box+'\nstatic void update(Box target) { target.value = 42; }')),
card([
'Parameter reassignment: A method cannot replace the caller’s reference just by assigning its parameter another object. It must return the new reference if the caller is to use it.',
'Réaffectation du paramètre : Une méthode ne peut pas remplacer la référence de l’appelant en affectant simplement un autre objet à son paramètre. Elle doit retourner la nouvelle référence pour que l’appelant l’utilise.',
'Reasignar el parámetro: Un método no reemplaza la referencia del llamador solo asignando otro objeto a su parámetro. Debe devolver la nueva referencia para que el llamador la utilice.',
'Riassegnazione del parametro: Un metodo non può sostituire il riferimento del chiamante assegnando un altro oggetto al parametro. Deve restituire il nuovo riferimento affinché il chiamante lo usi.',
'Parameter neu zuweisen: Eine Methode ersetzt die Referenz des Aufrufers nicht, indem sie ihren Parameter auf ein anderes Objekt setzt. Sie muss die neue Referenz zurückgeben, wenn der Aufrufer sie verwenden soll.',
'Reatribuição do parâmetro: Um método não substitui a referência de quem chamou apenas atribuindo outro objeto ao parâmetro. Precisa retornar a nova referência para que o chamador a use.'
],main('Box data = new Box();\nreplace(data);\nSystem.out.println(data.value);','10',box+'\nstatic void replace(Box target) {\n    target = new Box();\n    target.value = 42;\n}')),
card([
'Final reference: final prevents changing the variable to point to another object. It does not automatically make the object immutable; its field can still change.',
'Référence final : final empêche de changer la variable pour désigner un autre objet. Cela ne rend pas automatiquement l’objet immuable ; son champ peut encore changer.',
'Referencia final: final impide cambiar la variable para apuntar a otro objeto. No vuelve automáticamente inmutable al objeto; su campo aún puede cambiar.',
'Riferimento final: final impedisce di cambiare la variabile per riferirsi a un altro oggetto. Non rende automaticamente immutabile l’oggetto; il suo campo può ancora cambiare.',
'final-Referenz: final verhindert, dass die Variable auf ein anderes Objekt gesetzt wird. Es macht das Objekt nicht automatisch unveränderlich; das Feld kann sich weiter ändern.',
'Referência final: final impede mudar a variável para apontar a outro objeto. Não torna automaticamente o objeto imutável; seu campo ainda pode mudar.'
],main('final Box data = new Box();\ndata.value = 50;\nSystem.out.println(data.value);','50',box)),
],
'jp-mutable': [
card([
'String is immutable: Calling toUpperCase() produces a new String and leaves the original unchanged. Save the result in name to display ALEX instead of alex.',
'String est immuable : toUpperCase() produit une nouvelle String sans modifier l’original. Stockez le résultat dans name pour afficher ALEX au lieu de alex.',
'String es inmutable: toUpperCase() produce un nuevo String sin cambiar el original. Guarda el resultado en name para mostrar ALEX en lugar de alex.',
'String è immutabile: toUpperCase() produce una nuova String senza modificare l’originale. Salva il risultato in name per mostrare ALEX anziché alex.',
'String ist unveränderlich: toUpperCase() liefert einen neuen String und verändert das Original nicht. Speichere das Ergebnis in name, um ALEX statt alex anzuzeigen.',
'String é imutável: toUpperCase() produz uma nova String sem alterar a original. Guarde o resultado em name para exibir ALEX em vez de alex.'
],0),
card([
'StringBuilder is mutable: append() modifies the builder itself, instead of producing a separate String every time. This is useful when assembling text incrementally.',
'StringBuilder est mutable : append() modifie le constructeur lui-même, plutôt que de produire une String distincte à chaque fois. C’est utile pour assembler du texte progressivement.',
'StringBuilder es mutable: append() modifica el propio constructor, en lugar de producir un String separado cada vez. Es útil para construir texto paso a paso.',
'StringBuilder è mutabile: append() modifica il builder stesso invece di produrre ogni volta una String distinta. È utile per assemblare il testo progressivamente.',
'StringBuilder ist veränderlich: append() verändert den Builder selbst, statt jedes Mal einen getrennten String zu erzeugen. Das ist beim schrittweisen Aufbau von Text nützlich.',
'StringBuilder é mutável: append() modifica o próprio builder, em vez de produzir uma String separada a cada vez. É útil para montar texto aos poucos.'
],1),
card([
'From builder to String: toString() converts the builder’s current contents into an ordinary String. Use this immutable result for display, return values, or storage.',
'Du builder à String : toString() convertit le contenu actuel du builder en String ordinaire. Utilisez ce résultat immuable pour l’affichage, les retours ou le stockage.',
'Del builder a String: toString() convierte el contenido actual del builder en un String normal. Usa este resultado inmutable para visualizar, devolver o guardar.',
'Da builder a String: toString() converte il contenuto attuale del builder in una String normale. Usa il risultato immutabile per visualizzare, restituire o salvare.',
'Vom Builder zum String: toString() wandelt den aktuellen Inhalt des Builders in einen gewöhnlichen String um. Verwende dieses unveränderliche Ergebnis zur Ausgabe, Rückgabe oder Speicherung.',
'De builder para String: toString() converte o conteúdo atual do builder em uma String comum. Use o resultado imutável para exibir, retornar ou armazenar.'
],2),
card([
'Concatenation: concat() joins text and returns the result, but first retains its original content. Compare the two printed values to see that they are independent.',
'Concaténation : concat() joint le texte et retourne le résultat, mais first conserve son contenu initial. Comparez les deux résultats pour voir qu’ils sont indépendants.',
'Concatenación: concat() une texto y devuelve el resultado, pero first conserva su contenido original. Compara las dos salidas para ver que son independientes.',
'Concatenazione: concat() unisce il testo e restituisce il risultato, ma first conserva il contenuto originale. Confronta i due valori per vedere che sono indipendenti.',
'Verkettung: concat() verbindet Text und liefert das Ergebnis, doch first behält seinen ursprünglichen Inhalt. Vergleiche die beiden Ausgaben, um ihre Unabhängigkeit zu erkennen.',
'Concatenação: concat() junta texto e retorna o resultado, mas first mantém seu conteúdo original. Compare os dois valores para perceber que são independentes.'
],main('String first = "Java";\nString joined = first.concat(" Spring");\nSystem.out.println(first);\nSystem.out.println(joined);','Java\nJava Spring')),
card([
'Shared immutable value: Assigning second = first copies a reference to the same immutable String. Reassigning second to a concatenated result leaves first unchanged.',
'Valeur immuable partagée : second = first copie la référence vers la même String immuable. Réaffecter second au résultat concaténé laisse first inchangée.',
'Valor inmutable compartido: second = first copia la referencia al mismo String inmutable. Reasignar second al resultado concatenado deja first sin cambios.',
'Valore immutabile condiviso: second = first copia il riferimento alla stessa String immutabile. Riassegnare second al risultato concatenato lascia first invariato.',
'Geteilter unveränderlicher Wert: second = first kopiert die Referenz auf denselben unveränderlichen String. Die Neuzuweisung von second zum verketteten Ergebnis lässt first unverändert.',
'Valor imutável compartilhado: second = first copia a referência para a mesma String imutável. Reatribuir second ao resultado concatenado mantém first inalterada.'
],main('String first = "Java";\nString second = first;\nsecond += "!";\nSystem.out.println(first);\nSystem.out.println(second);','Java\nJava!')),
card([
'Shared mutable builder: Two references can point to the same StringBuilder. Appending text through either reference changes the contents seen through both.',
'Builder mutable partagé : Deux références peuvent désigner le même StringBuilder. Ajouter du texte via l’une modifie le contenu visible par les deux.',
'Builder mutable compartido: Dos referencias pueden apuntar al mismo StringBuilder. Agregar texto usando cualquiera cambia el contenido visible desde ambas.',
'Builder mutabile condiviso: Due riferimenti possono puntare allo stesso StringBuilder. Aggiungere testo tramite uno modifica il contenuto visibile da entrambi.',
'Geteilter veränderlicher Builder: Zwei Referenzen können auf denselben StringBuilder zeigen. Das Anhängen von Text über eine Referenz verändert den Inhalt, den beide sehen.',
'Builder mutável compartilhado: Duas referências podem apontar para o mesmo StringBuilder. Adicionar texto por uma delas modifica o conteúdo visto por ambas.'
],main('StringBuilder first = new StringBuilder("Java");\nStringBuilder second = first;\nsecond.append(" 21");\nSystem.out.println(first);','Java 21')),
card([
'Independent snapshot: A String returned by toString() is a snapshot of the builder’s contents at that time. Later appends change only the builder.',
'Instantané indépendant : Une String retournée par toString() représente le contenu du builder à cet instant. Les ajouts ultérieurs modifient seulement le builder.',
'Instantánea independiente: Un String devuelto por toString() representa el contenido del builder en ese momento. Los append posteriores solo cambian el builder.',
'Istantanea indipendente: Una String restituita da toString() rappresenta il contenuto del builder in quel momento. Gli append successivi modificano solo il builder.',
'Unabhängige Momentaufnahme: Der von toString() zurückgegebene String enthält den Inhalt des Builders zu diesem Zeitpunkt. Spätere append-Aufrufe ändern nur den Builder.',
'Snapshot independente: Uma String retornada por toString() representa o conteúdo do builder naquele momento. Appends posteriores modificam somente o builder.'
],main('StringBuilder builder = new StringBuilder("Draft");\nString saved = builder.toString();\nbuilder.append(" updated");\nSystem.out.println(saved);\nSystem.out.println(builder);','Draft\nDraft updated')),
card([
'Method chaining: append() returns the same builder, so several append calls can be chained. Read the chain from left to right to see the text grow.',
'Chaînage de méthodes : append() retourne le même builder, donc plusieurs appels peuvent être enchaînés. Lisez la chaîne de gauche à droite pour voir le texte grandir.',
'Encadenar métodos: append() devuelve el mismo builder, por lo que se pueden encadenar varias llamadas. Lee de izquierda a derecha para ver cómo crece el texto.',
'Concatenamento dei metodi: append() restituisce lo stesso builder, quindi più chiamate possono essere concatenate. Leggi da sinistra a destra per vedere crescere il testo.',
'Methoden verketten: append() liefert denselben Builder zurück, sodass mehrere Aufrufe verkettet werden können. Lies von links nach rechts, um den Aufbau zu verfolgen.',
'Encadeamento de métodos: append() retorna o mesmo builder, então várias chamadas podem ser encadeadas. Leia da esquerda para a direita para acompanhar o crescimento do texto.'
],main('StringBuilder text = new StringBuilder();\ntext.append("Order ").append(12).append(": paid");\nSystem.out.println(text);','Order 12: paid')),
card([
'Insert at a position: insert(index, text) changes a builder by placing text before the character at that index. Java uses zero-based positions, so inserting at 0 adds a prefix.',
'Insérer à une position : insert(index, text) modifie le builder en plaçant le texte avant le caractère à cet indice. Java commence les indices à zéro, donc 0 ajoute un préfixe.',
'Insertar en una posición: insert(index, text) modifica el builder colocando texto antes del carácter de ese índice. Java usa índices desde cero, así que 0 añade un prefijo.',
'Inserire in una posizione: insert(index, text) modifica il builder inserendo il testo prima del carattere a quell’indice. Java parte da zero, quindi 0 aggiunge un prefisso.',
'An Position einfügen: insert(index, text) verändert den Builder, indem der Text vor das Zeichen am Index gesetzt wird. Java zählt ab null, also fügt 0 ein Präfix an.',
'Inserir em uma posição: insert(index, text) modifica o builder colocando o texto antes do caractere nesse índice. Java conta a partir de zero, então 0 adiciona um prefixo.'
],main('StringBuilder code = new StringBuilder("123");\ncode.insert(0, "ID-");\nSystem.out.println(code);','ID-123')),
card([
'Replace a range: replace(start, end, text) modifies characters from start up to but excluding end. Here indices 0, 1 and 2 are replaced to produce NEW-42.',
'Remplacer un intervalle : replace(start, end, text) modifie les caractères depuis start jusqu’à end exclu. Ici les indices 0, 1 et 2 sont remplacés pour obtenir NEW-42.',
'Reemplazar un rango: replace(start, end, text) modifica caracteres desde start hasta end sin incluirlo. Aquí se sustituyen los índices 0, 1 y 2 para obtener NEW-42.',
'Sostituire un intervallo: replace(start, end, text) modifica i caratteri da start fino a end escluso. Qui gli indici 0, 1 e 2 sono sostituiti per ottenere NEW-42.',
'Bereich ersetzen: replace(start, end, text) ändert die Zeichen von start bis ausschließlich end. Hier werden die Indizes 0, 1 und 2 ersetzt, sodass NEW-42 entsteht.',
'Substituir um intervalo: replace(start, end, text) modifica caracteres de start até end, sem incluir end. Aqui os índices 0, 1 e 2 são substituídos para obter NEW-42.'
],main('StringBuilder code = new StringBuilder("OLD-42");\ncode.replace(0, 3, "NEW");\nSystem.out.println(code);','NEW-42')),
card([
'Modify one character: setCharAt(index, character) changes a single existing position. It requires a valid index and a char (single quotes), not a String.',
'Modifier un caractère : setCharAt(index, character) change une position existante. Il faut un indice valide et un char (apostrophes), pas une String.',
'Modificar un carácter: setCharAt(index, character) cambia una posición existente. Requiere un índice válido y un char (comillas simples), no un String.',
'Modificare un carattere: setCharAt(index, character) cambia una posizione esistente. Richiede un indice valido e un char (apici singoli), non una String.',
'Ein Zeichen ändern: setCharAt(index, character) verändert eine vorhandene Position. Es braucht einen gültigen Index und einen char (einfache Anführungszeichen), keinen String.',
'Modificar um caractere: setCharAt(index, character) altera uma posição existente. Exige um índice válido e um char (aspas simples), não uma String.'
],main("StringBuilder status = new StringBuilder(\"aBC\");\nstatus.setCharAt(0, 'A');\nSystem.out.println(status);",'ABC')),
card([
'Build a report efficiently: When a loop adds many pieces of text, use a StringBuilder and convert once at the end. The example assembles a simple comma-separated report without a trailing separator.',
'Construire un rapport efficacement : Quand une boucle ajoute de nombreux morceaux de texte, utilisez StringBuilder puis convertissez une fois à la fin. L’exemple assemble un rapport séparé par des virgules sans séparateur final.',
'Construir un informe eficientemente: Cuando un bucle añade muchos fragmentos, usa StringBuilder y convierte una sola vez al final. El ejemplo crea un informe separado por comas sin separador final.',
'Costruire un report in modo efficiente: Quando un ciclo aggiunge molti frammenti, usa StringBuilder e converti una sola volta alla fine. L’esempio crea un report con virgole senza separatore finale.',
'Einen Bericht effizient aufbauen: Wenn eine Schleife viele Textstücke anhängt, verwende StringBuilder und wandle einmal am Ende um. Das Beispiel erzeugt einen kommagetrennten Bericht ohne abschließendes Trennzeichen.',
'Montar um relatório com eficiência: Quando um laço adiciona muitos trechos, use StringBuilder e converta uma vez no fim. O exemplo monta um relatório separado por vírgulas sem separador final.'
],main('StringBuilder report = new StringBuilder();\nfor (int i = 1; i <= 3; i++) {\n    if (i > 1) report.append(", ");\n    report.append("Item ").append(i);\n}\nSystem.out.println(report.toString());','Item 1, Item 2, Item 3')),
],
'jp-debug': [
card([
'Follow method execution: In Eclipse, set a breakpoint on the add call and start Debug As → Java Application. F5 enters the method, F6 steps over, F7 returns to the caller and F8 resumes; this browser IDE illustrates the result using console output.',
'Suivre l’exécution : Dans Eclipse, placez un point d’arrêt sur l’appel add et lancez Debug As → Java Application. F5 entre dans la méthode, F6 passe l’instruction, F7 revient à l’appelant et F8 reprend ; cet IDE web illustre le résultat par la console.',
'Seguir la ejecución: En Eclipse, pon un punto de interrupción en la llamada add y ejecuta Debug As → Java Application. F5 entra, F6 pasa la instrucción, F7 vuelve al llamador y F8 continúa; este IDE web ilustra el resultado con la consola.',
'Seguire l’esecuzione: In Eclipse, imposta un breakpoint sulla chiamata add e avvia Debug As → Java Application. F5 entra, F6 passa l’istruzione, F7 torna al chiamante e F8 riprende; questo IDE web illustra il risultato con la console.',
'Methodenausführung verfolgen: Setze in Eclipse einen Haltepunkt beim add-Aufruf und starte Debug As → Java Application. F5 springt hinein, F6 darüber, F7 zum Aufrufer und F8 setzt fort; diese Web-IDE zeigt das Ergebnis per Konsole.',
'Acompanhar a execução: No Eclipse, coloque um breakpoint na chamada add e inicie Debug As → Java Application. F5 entra, F6 passa a instrução, F7 retorna ao chamador e F8 continua; esta IDE web demonstra o resultado pelo console.'
],0),
card([
'Local reference and object: reference is a local variable that holds a reference to a StringBuilder object managed by Java. In Eclipse’s Variables view, inspect the reference and its current value; printing it shows Java.',
'Référence locale et objet : reference est une variable locale qui contient une référence vers un StringBuilder géré par Java. Dans Variables d’Eclipse, inspectez la référence et sa valeur actuelle ; l’affichage donne Java.',
'Referencia local y objeto: reference es una variable local que contiene una referencia a un StringBuilder gestionado por Java. En Variables de Eclipse, inspecciona la referencia y su valor actual; imprimirla muestra Java.',
'Riferimento locale e oggetto: reference è una variabile locale che contiene il riferimento a uno StringBuilder gestito da Java. In Variables di Eclipse esamina il riferimento e il valore attuale; la stampa mostra Java.',
'Lokale Referenz und Objekt: reference ist eine lokale Variable mit einer Referenz auf einen von Java verwalteten StringBuilder. In Eclipse unter Variables kannst du die Referenz und ihren aktuellen Wert prüfen; die Ausgabe lautet Java.',
'Referência local e objeto: reference é uma variável local que guarda uma referência para um StringBuilder gerenciado pelo Java. Na visão Variables do Eclipse, inspecione a referência e o valor atual; imprimir mostra Java.'
],1),
card([
'Object reachability: Setting a reference to null means that variable no longer points to the object. If no reachable references remain, the object may be garbage collected, but the program cannot predict when.',
'Accessibilité de l’objet : Affecter null à une référence signifie qu’elle ne désigne plus l’objet. Si aucune référence accessible ne subsiste, l’objet peut être récupéré par le ramasse-miettes, mais le programme ne sait pas quand.',
'Alcanzabilidad del objeto: Asignar null a una referencia significa que ya no apunta al objeto. Si no quedan referencias alcanzables, el objeto puede ser recolectado, pero el programa no puede predecir cuándo.',
'Raggiungibilità dell’oggetto: Impostare un riferimento a null significa che non punta più all’oggetto. Se non restano riferimenti raggiungibili, l’oggetto può essere raccolto dal garbage collector, ma non si sa quando.',
'Erreichbarkeit des Objekts: Eine Referenz auf null zu setzen bedeutet, dass sie nicht mehr auf das Objekt zeigt. Bleiben keine erreichbaren Referenzen, kann das Objekt bereinigt werden; der Zeitpunkt ist nicht vorhersagbar.',
'Alcançabilidade do objeto: Atribuir null a uma referência significa que ela não aponta mais para o objeto. Se não restarem referências alcançáveis, ele pode ser coletado pelo garbage collector, mas não é possível prever quando.'
],2),
card([
'Trace before and after: A simple print before and after a statement helps identify when a variable changes. In Eclipse you could instead stop at a breakpoint and inspect the Variables view.',
'Tracer avant et après : Un affichage avant et après une instruction aide à repérer quand une variable change. Dans Eclipse, vous pourriez aussi vous arrêter sur un point d’arrêt et inspecter Variables.',
'Traza antes y después: Imprimir antes y después de una instrucción ayuda a detectar cuándo cambia una variable. En Eclipse puedes detenerte en un punto de interrupción e inspeccionar Variables.',
'Traccia prima e dopo: Una stampa prima e dopo un’istruzione aiuta a capire quando cambia una variabile. In Eclipse potresti fermarti su un breakpoint e controllare Variables.',
'Vorher und nachher: Eine Ausgabe vor und nach einer Anweisung hilft zu erkennen, wann sich eine Variable ändert. In Eclipse könntest du stattdessen an einem Haltepunkt die Variablenansicht prüfen.',
'Rastrear antes e depois: Uma impressão antes e depois de uma instrução ajuda a identificar quando uma variável muda. No Eclipse, você pode parar num breakpoint e inspecionar Variables.'
],main('int stock = 10;\nSystem.out.println("Before: " + stock);\nstock -= 3;\nSystem.out.println("After: " + stock);','Before: 10\nAfter: 7')),
card([
'Stack frames: Each active method call has its own execution context, including its local variables and parameters. The marker prints show how main calls outer, outer calls inner and execution then returns in reverse order.',
'Cadres de pile : Chaque appel de méthode actif a son contexte d’exécution, y compris variables locales et paramètres. Les traces montrent main appeler outer, puis outer appeler inner, et les retours en ordre inverse.',
'Marcos de pila: Cada llamada de método activa tiene su contexto de ejecución con variables locales y parámetros. Las trazas muestran main llamando a outer, outer a inner y luego retornos en orden inverso.',
'Frame dello stack: Ogni chiamata di metodo attiva ha il proprio contesto con variabili locali e parametri. Le tracce mostrano main che chiama outer, outer che chiama inner e i ritorni in ordine inverso.',
'Stackframes: Jeder aktive Methodenaufruf hat seinen eigenen Ausführungskontext mit lokalen Variablen und Parametern. Die Ausgaben zeigen main, outer und inner mit anschließender Rückkehr in umgekehrter Reihenfolge.',
'Quadros da pilha: Cada chamada de método ativa tem seu próprio contexto com variáveis locais e parâmetros. As mensagens mostram main chamando outer, outer chamando inner e o retorno na ordem inversa.'
],main('System.out.println("main begins");\nouter();\nSystem.out.println("main ends");','main begins\nouter begins\ninner\nouter ends\nmain ends','static void outer() {\n    System.out.println("outer begins");\n    inner();\n    System.out.println("outer ends");\n}\nstatic void inner() { System.out.println("inner"); }')),
card([
'Inspect parameters: In Eclipse, step into multiply and inspect price, quantity and total. The console equivalent prints these values so you can verify the intermediate calculation before returning it.',
'Inspecter les paramètres : Dans Eclipse, entrez dans multiply puis inspectez price, quantity et total. L’équivalent console affiche ces valeurs pour vérifier le calcul intermédiaire avant le retour.',
'Inspeccionar parámetros: En Eclipse, entra en multiply e inspecciona price, quantity y total. El equivalente en consola imprime los valores para verificar el cálculo intermedio antes de devolverlo.',
'Ispezionare i parametri: In Eclipse, entra in multiply e controlla price, quantity e total. L’equivalente in console stampa i valori per verificare il calcolo intermedio prima del ritorno.',
'Parameter prüfen: Springe in Eclipse in multiply und prüfe price, quantity und total. Die Konsolenversion gibt diese Werte aus, damit du die Zwischenrechnung vor der Rückgabe kontrollieren kannst.',
'Inspecionar parâmetros: No Eclipse, entre em multiply e inspecione price, quantity e total. A versão de console imprime esses valores para verificar o cálculo intermediário antes do retorno.'
],main('System.out.println("Result: " + multiply(12, 3));','price=12, quantity=3\nResult: 36','static int multiply(int price, int quantity) {\n    int total = price * quantity;\n    System.out.println("price=" + price + ", quantity=" + quantity);\n    return total;\n}')),
card([
'Local scope: A local variable belongs to the block or method where it is declared. Here total in calculate is separate from total in main; stepping between methods in Eclipse changes which variables are visible.',
'Portée locale : Une variable locale appartient au bloc ou à la méthode où elle est déclarée. Ici total dans calculate est distinct de total dans main ; dans Eclipse, passer d’une méthode à l’autre change les variables visibles.',
'Ámbito local: Una variable local pertenece al bloque o método donde se declara. Aquí total en calculate es distinto de total en main; en Eclipse cambiar de método cambia las variables visibles.',
'Ambito locale: Una variabile locale appartiene al blocco o metodo in cui è dichiarata. Qui total in calculate è distinto da total in main; in Eclipse cambiare metodo cambia le variabili visibili.',
'Lokaler Gültigkeitsbereich: Eine lokale Variable gehört zum Block oder zur Methode ihrer Deklaration. Hier ist total in calculate getrennt von total in main; beim Methodenwechsel in Eclipse ändert sich die sichtbare Variablenliste.',
'Escopo local: Uma variável local pertence ao bloco ou método em que foi declarada. Aqui total em calculate é diferente de total em main; mudar de método no Eclipse altera as variáveis visíveis.'
],main('int total = 5;\ncalculate();\nSystem.out.println("main: " + total);','calculate: 25\nmain: 5','static void calculate() {\n    int total = 25;\n    System.out.println("calculate: " + total);\n}')),
card([
'Trace a loop: A print inside the loop shows each iteration’s index and running total. In Eclipse, a breakpoint in the loop body lets you step through the same sequence repeatedly.',
'Tracer une boucle : Un affichage dans la boucle montre l’indice et le total cumulé de chaque itération. Dans Eclipse, un point d’arrêt dans le corps permet de suivre plusieurs fois cette séquence.',
'Trazar un bucle: Una impresión dentro del bucle muestra el índice y el total acumulado de cada iteración. En Eclipse, un punto de interrupción en el cuerpo permite seguir esa secuencia repetidamente.',
'Tracciare un ciclo: Una stampa nel ciclo mostra indice e totale cumulativo di ogni iterazione. In Eclipse, un breakpoint nel corpo permette di seguire ripetutamente la stessa sequenza.',
'Schleife verfolgen: Eine Ausgabe in der Schleife zeigt Index und laufende Summe jeder Wiederholung. In Eclipse kannst du mit einem Haltepunkt im Schleifenrumpf dieselbe Folge mehrfach verfolgen.',
'Rastrear um laço: Uma impressão dentro do laço mostra o índice e o total acumulado de cada iteração. No Eclipse, um breakpoint no corpo permite acompanhar repetidamente a sequência.'
],main('int total = 0;\nfor (int i = 1; i <= 3; i++) {\n    total += i;\n    System.out.println("i=" + i + ", total=" + total);\n}','i=1, total=1\ni=2, total=3\ni=3, total=6')),
card([
'Find a logical bug: A program can compile and still calculate an incorrect result. Compare expectedPrice and actualPrice to spot the use of addition instead of multiplication.',
'Trouver un bug logique : Un programme peut compiler et néanmoins calculer un mauvais résultat. Comparez expectedPrice et actualPrice pour repérer l’addition utilisée au lieu de la multiplication.',
'Encontrar un error lógico: Un programa puede compilar y aun así calcular un resultado incorrecto. Compara expectedPrice y actualPrice para detectar el uso de suma en vez de multiplicación.',
'Trovare un errore logico: Un programma può compilare e calcolare comunque un risultato errato. Confronta expectedPrice e actualPrice per individuare l’addizione al posto della moltiplicazione.',
'Logikfehler finden: Ein Programm kann kompilieren und trotzdem ein falsches Ergebnis berechnen. Vergleiche expectedPrice und actualPrice, um Addition statt Multiplikation zu entdecken.',
'Encontrar um erro lógico: Um programa pode compilar e ainda calcular um resultado incorreto. Compare expectedPrice e actualPrice para perceber a adição no lugar da multiplicação.'
],main('int unitPrice = 12;\nint quantity = 3;\nint actualPrice = unitPrice + quantity;\nint expectedPrice = 36;\nSystem.out.println("Actual: " + actualPrice);\nSystem.out.println("Expected: " + expectedPrice);\nSystem.out.println(actualPrice == expectedPrice);','Actual: 15\nExpected: 36\nfalse')),
card([
'Inspect a branch: Before an if, examine the boolean expression that controls it. Here the debug message tells you why execution selects the rejection branch rather than saving.',
'Inspecter une branche : Avant un if, examinez l’expression booléenne qui le contrôle. Ici le message de diagnostic indique pourquoi l’exécution choisit le refus au lieu de l’enregistrement.',
'Inspeccionar una rama: Antes de un if, examina la expresión booleana que lo controla. Aquí el mensaje de diagnóstico indica por qué se elige el rechazo en lugar de guardar.',
'Ispezionare un ramo: Prima di un if, esamina l’espressione booleana che lo controlla. Qui il messaggio diagnostico indica perché viene scelto il rifiuto anziché salvare.',
'Verzweigung prüfen: Untersuche vor einem if den steuernden booleschen Ausdruck. Hier zeigt die Diagnoseausgabe, warum der Ablehnungszweig statt des Speicherns ausgewählt wird.',
'Inspecionar um ramo: Antes de um if, examine a expressão booleana que o controla. Aqui a mensagem de diagnóstico indica por que a execução escolhe a rejeição em vez de salvar.'
],main('int quantity = 0;\nboolean allowed = quantity > 0;\nSystem.out.println("allowed=" + allowed);\nif (allowed) System.out.println("Saved");\nelse System.out.println("Rejected");','allowed=false\nRejected')),
card([
'Track an alias: In the debugger, two reference variables may point to the same object even if their names differ. Here == confirms an alias and the field change appears through both references.',
'Suivre un alias : Dans le débogueur, deux variables de référence peuvent désigner le même objet malgré leurs noms différents. Ici == confirme l’alias et la modification du champ est visible par les deux.',
'Rastrear un alias: En el depurador, dos referencias pueden apuntar al mismo objeto aunque tengan nombres distintos. Aquí == confirma el alias y el cambio del campo es visible desde ambas.',
'Tracciare un alias: Nel debugger, due variabili di riferimento possono puntare allo stesso oggetto anche con nomi diversi. Qui == conferma l’alias e la modifica del campo è visibile da entrambi.',
'Alias verfolgen: Im Debugger können zwei verschieden benannte Referenzen auf dasselbe Objekt zeigen. Hier bestätigt == den Alias, und die Feldänderung ist über beide sichtbar.',
'Rastrear um alias: No depurador, duas referências podem apontar para o mesmo objeto mesmo com nomes diferentes. Aqui == confirma o alias e a mudança no campo aparece por ambas.'
],main('Box first = new Box();\nBox second = first;\nsecond.value = 75;\nSystem.out.println(first == second);\nSystem.out.println(first.value + ", " + second.value);','true\n75, 75',box)),
card([
'Another reference keeps the object reachable: Nulling first does not remove the object because second still points to it. The debugger can show second’s value, and reading its field still succeeds.',
'Une autre référence garde l’objet accessible : Mettre first à null ne supprime pas l’objet car second le désigne encore. Le débogueur peut afficher second, et lire son champ fonctionne toujours.',
'Otra referencia mantiene el objeto alcanzable: Poner first en null no elimina el objeto porque second sigue apuntando a él. El depurador puede mostrar second y leer su campo aún funciona.',
'Un altro riferimento mantiene l’oggetto raggiungibile: Impostare first a null non elimina l’oggetto perché second vi punta ancora. Il debugger può mostrare second e leggere il campo funziona ancora.',
'Eine andere Referenz hält das Objekt erreichbar: first auf null zu setzen entfernt das Objekt nicht, weil second noch darauf verweist. Der Debugger kann second anzeigen, und der Feldzugriff funktioniert weiterhin.',
'Outra referência mantém o objeto alcançável: Atribuir null a first não elimina o objeto, pois second continua apontando para ele. O depurador pode mostrar second e ler seu campo ainda funciona.'
],main('Box first = new Box();\nBox second = first;\nfirst = null;\nSystem.out.println(first == null);\nSystem.out.println(second.value);','true\n10',box)),
],
'jp-conditions': [
card([
'The if statement: An if evaluates a boolean expression and executes its block only when that expression is true. In this example, age >= 18 is true, so Adult is printed.',
'L’instruction if : if évalue une expression booléenne et exécute son bloc seulement si elle est vraie. Ici age >= 18 est vraie, donc Adult est affiché.',
'La instrucción if: if evalúa una expresión booleana y ejecuta su bloque solo cuando es verdadera. Aquí age >= 18 es verdadera, así que se imprime Adult.',
'L’istruzione if: if valuta un’espressione booleana ed esegue il blocco solo se è vera. Qui age >= 18 è vera, quindi stampa Adult.',
'Die if-Anweisung: if wertet einen booleschen Ausdruck aus und führt ihren Block nur aus, wenn er wahr ist. Hier ist age >= 18 wahr, also wird Adult ausgegeben.',
'A instrução if: if avalia uma expressão booleana e executa o bloco apenas quando ela é verdadeira. Aqui age >= 18 é verdadeira, então imprime Adult.'
],0),
card([
'The else branch: else is an alternative used only when the preceding if condition is false. Since age is 15, the program prints Minor and does not print Adult.',
'La branche else : else est l’alternative utilisée seulement lorsque la condition if précédente est fausse. Puisque age vaut 15, le programme affiche Minor et pas Adult.',
'La rama else: else es la alternativa usada solo cuando la condición if anterior es falsa. Como age vale 15, el programa imprime Minor y no Adult.',
'Il ramo else: else è l’alternativa usata solo quando la condizione if precedente è falsa. Poiché age vale 15, il programma stampa Minor e non Adult.',
'Der else-Zweig: else ist die Alternative, die nur bei falscher vorangehender if-Bedingung ausgeführt wird. Da age 15 ist, gibt das Programm Minor und nicht Adult aus.',
'O ramo else: else é a alternativa usada apenas quando a condição if anterior é falsa. Como age vale 15, o programa imprime Minor e não Adult.'
],1),
card([
'Guard clause: Validate a method’s argument before performing the operation. A return inside the invalid branch stops the method early, so an invalid quantity never reaches the save step.',
'Clause de garde : Validez l’argument d’une méthode avant l’opération. Un return dans la branche invalide quitte la méthode tôt, donc une quantité invalide n’atteint jamais l’enregistrement.',
'Cláusula de guarda: Valida el argumento de un método antes de la operación. Un return en la rama inválida termina el método antes, evitando guardar una cantidad inválida.',
'Clausola di guardia: Convalida l’argomento del metodo prima dell’operazione. Un return nel ramo non valido termina il metodo in anticipo, quindi una quantità non valida non raggiunge il salvataggio.',
'Guard-Klausel: Prüfe ein Methodenargument vor der Operation. Ein return im ungültigen Zweig beendet die Methode vorzeitig, sodass eine ungültige Menge nie gespeichert wird.',
'Cláusula de guarda: Valide o argumento do método antes da operação. Um return no ramo inválido encerra o método antecipadamente, então uma quantidade inválida nunca chega ao salvamento.'
],2),
card([
'Boundary comparison: >= includes the threshold itself while > excludes it. Checking age 18 tests the boundary where an adult rule starts.',
'Comparaison de seuil : >= inclut le seuil lui-même tandis que > l’exclut. Tester age 18 vérifie la frontière où commence la règle adulte.',
'Comparación de límite: >= incluye el límite mientras que > lo excluye. Probar age 18 verifica la frontera donde comienza la regla de adulto.',
'Confronto al limite: >= include la soglia mentre > la esclude. Verificare age 18 testa il confine dove inizia la regola per adulti.',
'Grenzwertvergleich: >= schließt den Schwellenwert ein, > schließt ihn aus. age 18 testet die Grenze, an der die Erwachsenenregel beginnt.',
'Comparação de limite: >= inclui o limite enquanto > o exclui. Testar age 18 verifica a fronteira em que começa a regra de adulto.'
],main('int age = 18;\nSystem.out.println(age >= 18);\nSystem.out.println(age > 18);','true\nfalse')),
card([
'Multiple exclusive choices: An if / else if / else chain tests conditions from top to bottom and takes the first true branch. Place more specific thresholds before broader ones.',
'Plusieurs choix exclusifs : Une chaîne if / else if / else teste les conditions de haut en bas et prend la première vraie. Placez les seuils les plus spécifiques avant les seuils plus larges.',
'Múltiples elecciones excluyentes: Una cadena if / else if / else evalúa condiciones de arriba hacia abajo y elige la primera verdadera. Coloca los límites más específicos antes de los más amplios.',
'Scelte esclusive multiple: Una catena if / else if / else verifica dall’alto verso il basso e sceglie la prima condizione vera. Metti le soglie più specifiche prima di quelle più ampie.',
'Mehrere exklusive Möglichkeiten: Eine if / else if / else-Kette prüft von oben nach unten und nimmt den ersten wahren Zweig. Spezifische Schwellenwerte gehören vor allgemeinere.',
'Múltiplas escolhas exclusivas: Uma cadeia if / else if / else testa de cima para baixo e escolhe a primeira condição verdadeira. Coloque limites mais específicos antes dos mais amplos.'
],main('int score = 82;\nif (score >= 90) System.out.println("Excellent");\nelse if (score >= 70) System.out.println("Passed");\nelse System.out.println("Try again");','Passed')),
card([
'Independent if statements: Unlike an else-if chain, separate if statements are all evaluated. A customer may qualify for both rules, so both messages can appear.',
'Instructions if indépendantes : Contrairement à une chaîne else-if, des if séparés sont tous évalués. Un client peut satisfaire deux règles ; les deux messages peuvent donc apparaître.',
'Instrucciones if independientes: A diferencia de una cadena else-if, todos los if separados se evalúan. Un cliente puede cumplir ambas reglas, así que pueden aparecer los dos mensajes.',
'Istruzioni if indipendenti: A differenza di una catena else-if, tutti gli if separati vengono valutati. Un cliente può soddisfare entrambe le regole e ricevere entrambi i messaggi.',
'Unabhängige if-Anweisungen: Anders als bei einer else-if-Kette werden getrennte if-Anweisungen alle ausgewertet. Ein Kunde kann beide Regeln erfüllen, sodass beide Meldungen erscheinen.',
'Instruções if independentes: Diferente de uma cadeia else-if, todos os if separados são avaliados. Um cliente pode atender às duas regras, então ambas as mensagens aparecem.'
],main('int loyaltyPoints = 150;\nboolean member = true;\nif (loyaltyPoints >= 100) System.out.println("Reward");\nif (member) System.out.println("Member discount");','Reward\nMember discount')),
card([
'AND with &&: All required conditions must be true. An employee needs both a valid badge and permission; the false permission blocks access.',
'ET avec && : Toutes les conditions requises doivent être vraies. Un employé doit avoir un badge valide et une autorisation ; l’autorisation fausse bloque l’accès.',
'AND con &&: Todas las condiciones requeridas deben ser verdaderas. Un empleado necesita una credencial válida y permiso; el permiso falso bloquea el acceso.',
'AND con &&: Tutte le condizioni richieste devono essere vere. Un dipendente ha bisogno di un badge valido e di un permesso; il permesso falso blocca l’accesso.',
'UND mit &&: Alle erforderlichen Bedingungen müssen wahr sein. Ein Mitarbeiter braucht einen gültigen Ausweis und eine Berechtigung; die falsche Berechtigung verhindert den Zugang.',
'E com &&: Todas as condições exigidas devem ser verdadeiras. Um funcionário precisa de um crachá válido e permissão; a permissão falsa bloqueia o acesso.'
],main('boolean badge = true;\nboolean permission = false;\nif (badge && permission) System.out.println("Allowed");\nelse System.out.println("Denied");','Denied')),
card([
'OR with ||: At least one of the conditions must be true. This offer is available to members or customers spending at least 100; a member qualifies even with a smaller order.',
'OU avec || : Au moins une condition doit être vraie. L’offre concerne les membres ou les clients dépensant au moins 100 ; un membre est éligible même avec une petite commande.',
'OR con ||: Al menos una de las condiciones debe ser verdadera. La oferta vale para miembros o clientes que gasten al menos 100; un miembro califica incluso con un pedido menor.',
'OR con ||: Almeno una condizione deve essere vera. L’offerta vale per membri o clienti che spendono almeno 100; un membro è idoneo anche con un ordine minore.',
'ODER mit ||: Mindestens eine Bedingung muss wahr sein. Das Angebot gilt für Mitglieder oder Kunden ab 100; ein Mitglied ist auch bei kleinerer Bestellung berechtigt.',
'OU com ||: Pelo menos uma condição precisa ser verdadeira. A oferta vale para membros ou clientes que gastam pelo menos 100; um membro se qualifica mesmo com pedido menor.'
],main('boolean member = true;\nint order = 40;\nif (member || order >= 100) System.out.println("Offer available");\nelse System.out.println("No offer");','Offer available')),
card([
'Negation with !: The ! operator reverses a boolean result. Use it to reject an empty or blank input, or to check that a feature is not yet enabled.',
'Négation avec ! : L’opérateur ! inverse un résultat booléen. Utilisez-le pour refuser une entrée vide ou blanche, ou vérifier qu’une fonction n’est pas encore activée.',
'Negación con !: El operador ! invierte un resultado booleano. Úsalo para rechazar una entrada vacía o en blanco, o comprobar que una función aún no está habilitada.',
'Negazione con !: L’operatore ! inverte un risultato booleano. Usalo per rifiutare un input vuoto o bianco, o verificare che una funzione non sia ancora abilitata.',
'Negation mit !: Der Operator ! kehrt ein boolesches Ergebnis um. Verwende ihn, um leere Eingaben abzulehnen oder zu prüfen, ob eine Funktion noch nicht aktiviert ist.',
'Negação com !: O operador ! inverte um resultado booleano. Use-o para rejeitar uma entrada vazia ou em branco, ou verificar que um recurso ainda não está habilitado.'
],main('String name = "Maya";\nif (!name.isBlank()) System.out.println("Name accepted");\nelse System.out.println("Required");','Name accepted')),
card([
'Short-circuit and null safety: && does not evaluate its right side when its left side is false. Checking name != null first prevents isBlank() from being called on a null reference.',
'Court-circuit et sécurité null : && n’évalue pas son côté droit si le côté gauche est faux. Vérifier name != null d’abord empêche l’appel de isBlank() sur null.',
'Cortocircuito y seguridad null: && no evalúa el lado derecho cuando el izquierdo es falso. Comprobar name != null primero evita llamar isBlank() sobre null.',
'Cortocircuito e sicurezza null: && non valuta il lato destro se quello sinistro è falso. Verificare prima name != null evita di chiamare isBlank() su null.',
'Kurzschluss und null-Sicherheit: && wertet die rechte Seite nicht aus, wenn links falsch ist. Die Prüfung name != null zuerst verhindert einen isBlank()-Aufruf auf null.',
'Curto-circuito e segurança null: && não avalia o lado direito quando o esquerdo é falso. Verificar name != null primeiro evita chamar isBlank() sobre null.'
],main('String name = null;\nif (name != null && !name.isBlank()) System.out.println("Accepted");\nelse System.out.println("Missing name");','Missing name')),
card([
'Compare text with equals: == on String references compares identity, not text contents. Use equals() to check whether a requested status matches the allowed word; this test succeeds even with a separately created String.',
'Comparer le texte avec equals : == sur les références String compare l’identité, pas le contenu. Utilisez equals() pour comparer le statut demandé au mot autorisé ; le test réussit même avec une String créée séparément.',
'Comparar texto con equals: == sobre referencias String compara identidad, no contenido. Usa equals() para comprobar el estado pedido frente al texto permitido; funciona incluso con un String creado aparte.',
'Confrontare il testo con equals: == sui riferimenti String confronta l’identità, non il contenuto. Usa equals() per confrontare lo stato richiesto con la parola consentita; funziona anche con una String separata.',
'Text mit equals vergleichen: == bei String-Referenzen vergleicht Identität, nicht Inhalt. Nutze equals() zum prüfen des gewünschten Status; der Test gelingt auch mit einem getrennt erzeugten String.',
'Comparar texto com equals: == em referências String compara identidade, não conteúdo. Use equals() para verificar o status solicitado contra a palavra permitida; funciona mesmo com uma String criada separadamente.'
],main('String status = new String("PAID");\nif ("PAID".equals(status)) System.out.println("Send receipt");','Send receipt')),
card([
'Ternary expression: condition ? valueIfTrue : valueIfFalse selects a value rather than executing an arbitrary block. It is convenient for short choices, such as choosing an order label.',
'Expression ternaire : condition ? valueIfTrue : valueIfFalse sélectionne une valeur plutôt que d’exécuter un bloc arbitraire. C’est pratique pour des choix courts, comme le libellé d’une commande.',
'Expresión ternaria: condition ? valueIfTrue : valueIfFalse selecciona un valor en lugar de ejecutar un bloque arbitrario. Es útil para elecciones breves, como una etiqueta de pedido.',
'Espressione ternaria: condition ? valueIfTrue : valueIfFalse seleziona un valore invece di eseguire un blocco arbitrario. È comoda per scelte brevi, come l’etichetta di un ordine.',
'Ternärer Ausdruck: condition ? valueIfTrue : valueIfFalse wählt einen Wert aus, statt einen beliebigen Block auszuführen. Praktisch ist er für kurze Entscheidungen, etwa eine Bestellbezeichnung.',
'Expressão ternária: condition ? valueIfTrue : valueIfFalse seleciona um valor em vez de executar um bloco arbitrário. É conveniente para escolhas curtas, como o rótulo de um pedido.'
],main('int stock = 0;\nString label = stock > 0 ? "Available" : "Sold out";\nSystem.out.println(label);','Sold out')),
],
'jp-switch': [
card([
'An enum defines fixed choices: Status can only hold ACTIVE or INACTIVE, or null if allowed. This avoids misspelled status strings and gives switch a known set of cases.',
'Un enum définit des choix fixes : Status contient seulement ACTIVE ou INACTIVE, ou null si autorisé. Cela évite les fautes dans les chaînes de statut et donne à switch un ensemble de cas connu.',
'Un enum define opciones fijas: Status solo puede contener ACTIVE o INACTIVE, o null si se permite. Evita errores de escritura en estados y da a switch un conjunto conocido de casos.',
'Un enum definisce scelte fisse: Status può contenere solo ACTIVE o INACTIVE, oppure null se consentito. Evita errori nei testi di stato e dà a switch un insieme noto di casi.',
'Ein enum definiert feste Optionen: Status kann nur ACTIVE oder INACTIVE enthalten, oder null, sofern erlaubt. Das verhindert Schreibfehler in Statuszeichenketten und gibt switch bekannte Fälle.',
'Um enum define opções fixas: Status só pode conter ACTIVE ou INACTIVE, ou null se permitido. Evita erros de digitação em status e fornece ao switch um conjunto conhecido de casos.'
],0),
card([
'Switch expression: A switch used as an expression returns a value that can be assigned to a variable. The arrow case for option 1 returns Start, while default handles everything else.',
'Expression switch : Un switch utilisé comme expression retourne une valeur affectable à une variable. Le cas fléché de option 1 retourne Start et default traite le reste.',
'Expresión switch: Un switch usado como expresión devuelve un valor asignable a una variable. El caso con flecha de option 1 devuelve Start y default maneja lo demás.',
'Espressione switch: Uno switch usato come espressione restituisce un valore assegnabile a una variabile. Il caso con freccia di option 1 restituisce Start e default gestisce il resto.',
'switch-Ausdruck: Ein switch als Ausdruck liefert einen Wert, der einer Variablen zugewiesen werden kann. Der Pfeil-Fall für option 1 liefert Start, default behandelt den Rest.',
'Expressão switch: Um switch usado como expressão retorna um valor que pode ser atribuído a uma variável. O caso com seta de option 1 retorna Start, enquanto default trata o restante.'
],1),
card([
'Arrow cases do not fall through: A switch statement with -> runs only the matching branch and does not need break to avoid the next case. Only One appears in this output.',
'Les cas fléchés ne passent pas au cas suivant : Un switch avec -> exécute seulement la branche correspondante sans break. Seul One apparaît dans la sortie.',
'Los casos con flecha no continúan al siguiente: Un switch con -> ejecuta solo la rama coincidente y no necesita break. Solo aparece One.',
'I casi con freccia non proseguono nel successivo: Uno switch con -> esegue solo il ramo corrispondente e non richiede break. Compare soltanto One.',
'Pfeil-Fälle haben kein Fall-through: Eine switch-Anweisung mit -> führt nur den passenden Zweig aus und braucht kein break. In der Ausgabe erscheint nur One.',
'Casos com seta não caem no seguinte: Um switch com -> executa apenas o ramo correspondente e não precisa de break. Apenas One aparece na saída.'
],2),
card([
'Switch on String: Java can match a String selector against constant text labels. Use this for a short command menu with exact, case-sensitive command names.',
'Switch sur String : Java peut comparer un sélecteur String à des libellés de texte constants. Utilisez-le pour un menu de commandes courtes et sensibles à la casse.',
'Switch sobre String: Java puede comparar un selector String con etiquetas de texto constantes. Úsalo para un menú de comandos breves y sensibles a mayúsculas.',
'Switch su String: Java può confrontare un selettore String con etichette di testo costanti. Usalo per un menu di comandi brevi e sensibili alle maiuscole.',
'switch mit String: Java kann einen String-Selektor mit konstanten Textlabels abgleichen. Nutze das für ein kurzes Befehlsmenü mit groß-/kleinschreibungssensitiven Namen.',
'Switch com String: Java pode comparar um seletor String com rótulos de texto constantes. Use em menus curtos de comandos sensíveis a maiúsculas e minúsculas.'
],main('String command = "save";\nswitch (command) {\n    case "save" -> System.out.println("Saved");\n    case "cancel" -> System.out.println("Cancelled");\n    default -> System.out.println("Unknown command");\n}','Saved')),
card([
'Default branch: default handles input that does not match an explicit case. Here 9 is not a known option, so the fallback message helps the user recover.',
'Branche default : default traite une entrée qui ne correspond à aucun cas explicite. Ici 9 n’est pas une option connue, donc le message de secours aide l’utilisateur.',
'Rama default: default maneja una entrada que no coincide con ningún caso explícito. Aquí 9 no es una opción conocida, así que el mensaje alternativo ayuda al usuario.',
'Ramo default: default gestisce un input che non corrisponde a un caso esplicito. Qui 9 non è un’opzione nota, quindi il messaggio alternativo aiuta l’utente.',
'default-Zweig: default behandelt Eingaben, die zu keinem expliziten Fall passen. Hier ist 9 keine bekannte Option, sodass die Ersatzmeldung dem Benutzer hilft.',
'Ramo default: default trata entradas que não correspondem a um caso explícito. Aqui 9 não é uma opção conhecida, então a mensagem alternativa ajuda o usuário.'
],main('int option = 9;\nString result = switch (option) {\n    case 1 -> "Login";\n    case 2 -> "Register";\n    default -> "Unknown option";\n};\nSystem.out.println(result);','Unknown option')),
card([
'Group related cases: Several constant labels can share one arrow branch, separated by commas. Here both 6 and 7 represent weekend days, avoiding repeated code.',
'Regrouper des cas proches : Plusieurs libellés constants séparés par des virgules peuvent partager une branche fléchée. Ici 6 et 7 représentent le week-end, ce qui évite de répéter le code.',
'Agrupar casos relacionados: Varias etiquetas constantes separadas por comas pueden compartir una rama con flecha. Aquí 6 y 7 representan el fin de semana, evitando repetir código.',
'Raggruppare casi simili: Più etichette costanti separate da virgole possono condividere un ramo con freccia. Qui 6 e 7 indicano il weekend, evitando codice ripetuto.',
'Verwandte Fälle gruppieren: Mehrere durch Kommas getrennte konstante Labels können einen Pfeil-Zweig teilen. Hier stehen 6 und 7 für das Wochenende, ohne Code zu wiederholen.',
'Agrupar casos relacionados: Vários rótulos constantes separados por vírgulas podem compartilhar um ramo com seta. Aqui 6 e 7 representam o fim de semana, evitando repetir código.'
],main('int day = 7;\nString type = switch (day) {\n    case 1, 2, 3, 4, 5 -> "Weekday";\n    case 6, 7 -> "Weekend";\n    default -> "Invalid day";\n};\nSystem.out.println(type);','Weekend')),
card([
'Return a value using yield: A switch expression case may contain a block of multiple statements. Use yield to provide that block’s result; return would instead exit the enclosing method.',
'Donner une valeur avec yield : Un cas d’expression switch peut contenir un bloc de plusieurs instructions. yield fournit le résultat du bloc ; return quitterait plutôt la méthode englobante.',
'Devolver un valor con yield: Un caso de una expresión switch puede tener un bloque de varias instrucciones. yield proporciona su resultado; return saldría del método que contiene el switch.',
'Restituire un valore con yield: Un caso di un’espressione switch può avere un blocco di più istruzioni. yield fornisce il risultato del blocco; return uscirebbe dal metodo contenitore.',
'Wert mit yield liefern: Ein Fall eines switch-Ausdrucks kann einen Block mehrerer Anweisungen enthalten. yield liefert dessen Ergebnis; return würde die umgebende Methode verlassen.',
'Fornecer valor com yield: Um caso de expressão switch pode conter um bloco de várias instruções. yield fornece o resultado do bloco; return encerraria o método que contém o switch.'
],main('String plan = "PRO";\nint monthlyFee = switch (plan) {\n    case "PRO" -> {\n        int base = 20;\n        int support = 5;\n        yield base + support;\n    }\n    default -> 0;\n};\nSystem.out.println(monthlyFee);','25')),
card([
'Classic colon syntax: In a traditional switch, a matching case starts executing statements until break or the switch ends. This break prevents executing case 2 after case 1.',
'Syntaxe classique à deux-points : Dans un switch traditionnel, le cas correspondant exécute les instructions jusqu’à break ou la fin du switch. Ce break empêche d’exécuter case 2 après case 1.',
'Sintaxis clásica con dos puntos: En un switch tradicional, el caso coincidente ejecuta instrucciones hasta break o el final del switch. Este break impide ejecutar case 2 después de case 1.',
'Sintassi classica con due punti: In uno switch tradizionale, il caso corrispondente esegue le istruzioni fino a break o alla fine dello switch. Questo break impedisce di eseguire case 2 dopo case 1.',
'Klassische Doppelpunkt-Syntax: Ein passender Fall in einem traditionellen switch führt Anweisungen bis break oder dem Ende aus. Dieses break verhindert case 2 nach case 1.',
'Sintaxe clássica com dois pontos: Num switch tradicional, o caso correspondente executa instruções até break ou o fim do switch. Este break impede executar case 2 depois de case 1.'
],main('int choice = 1;\nswitch (choice) {\n    case 1:\n        System.out.println("One");\n        break;\n    case 2:\n        System.out.println("Two");\n        break;\n    default:\n        System.out.println("Other");\n}','One')),
card([
'Intentional fall-through: Without break in the colon form, execution continues into following cases even if their labels do not match. This demonstration prints both One and Two; prefer arrows when fall-through is not intended.',
'Passage intentionnel au cas suivant : Sans break dans la forme à deux-points, l’exécution continue dans les cas suivants même si leurs libellés ne correspondent pas. Ici One et Two s’affichent ; préférez les flèches si ce passage n’est pas voulu.',
'Caída intencional: Sin break en la forma con dos puntos, la ejecución continúa en los siguientes casos aunque las etiquetas no coincidan. Aquí aparecen One y Two; prefiere flechas cuando no lo quieras.',
'Fall-through intenzionale: Senza break nella forma con due punti, l’esecuzione prosegue nei casi successivi anche se le etichette non corrispondono. Qui stampa One e Two; preferisci le frecce se non lo desideri.',
'Absichtliches Fall-through: Ohne break in der Doppelpunktform läuft die Ausführung in folgende Fälle weiter, auch wenn deren Labels nicht passen. Hier erscheinen One und Two; verwende sonst lieber Pfeile.',
'Fall-through intencional: Sem break na forma com dois pontos, a execução segue nos próximos casos mesmo que seus rótulos não correspondam. Aqui imprime One e Two; prefira setas quando isso não for desejado.'
],main('int choice = 1;\nswitch (choice) {\n    case 1:\n        System.out.println("One");\n    case 2:\n        System.out.println("Two");\n        break;\n    default:\n        System.out.println("Other");\n}','One\nTwo')),
card([
'Exhaustive enum switch: A switch expression must produce a value for every possible selector value it handles. Listing every enum constant lets the compiler verify this without an unnecessary default; null is not handled in this example.',
'Switch enum exhaustif : Une expression switch doit produire une valeur pour chaque valeur possible traitée du sélecteur. Énumérer toutes les constantes enum permet au compilateur de vérifier cela sans default inutile ; null n’est pas traité ici.',
'Switch enum exhaustivo: Una expresión switch debe producir un valor para cada posible valor del selector que maneja. Enumerar todas las constantes permite al compilador verificarlo sin default innecesario; aquí no se maneja null.',
'Switch enum esaustivo: Un’espressione switch deve produrre un valore per ogni valore possibile gestito del selettore. Elencare tutte le costanti enum consente la verifica senza default superfluo; null qui non è gestito.',
'Vollständiger enum-switch: Ein switch-Ausdruck muss für jeden behandelten möglichen Selektorwert ein Ergebnis liefern. Alle enum-Konstanten aufzulisten ermöglicht die Compilerprüfung ohne unnötiges default; null wird hier nicht behandelt.',
'Switch enum exaustivo: Uma expressão switch precisa produzir um valor para cada possível valor tratado do seletor. Listar todas as constantes permite a verificação pelo compilador sem default desnecessário; null não é tratado aqui.'
],main('Payment status = Payment.PAID;\nString message = switch (status) {\n    case PENDING -> "Awaiting payment";\n    case PAID -> "Payment received";\n    case CANCELLED -> "Cancelled";\n};\nSystem.out.println(message);','Payment received','enum Payment { PENDING, PAID, CANCELLED }')),
card([
'Guard against null: In an ordinary switch on String or enum, null can cause a NullPointerException. Validate the selector before the switch if missing input is possible.',
'Se protéger contre null : Dans un switch ordinaire sur String ou enum, null peut causer NullPointerException. Validez le sélecteur avant switch si une entrée manquante est possible.',
'Proteger contra null: En un switch normal sobre String o enum, null puede producir NullPointerException. Valida el selector antes del switch si pueden faltar datos.',
'Proteggersi da null: In uno switch ordinario su String o enum, null può causare NullPointerException. Convalida il selettore prima dello switch se l’input può mancare.',
'Gegen null absichern: In einem gewöhnlichen switch über String oder enum kann null eine NullPointerException auslösen. Prüfe den Selektor vorher, wenn Eingaben fehlen können.',
'Proteger contra null: Em um switch comum com String ou enum, null pode causar NullPointerException. Valide o seletor antes do switch se puder haver entrada ausente.'
],main('String command = null;\nif (command == null) {\n    System.out.println("Command required");\n} else {\n    switch (command) {\n        case "start" -> System.out.println("Starting");\n        default -> System.out.println("Unknown");\n    }\n}','Command required')),
card([
'Business rule as a method: Put the switch expression in a reusable method that translates known status choices into display messages. This removes duplicated decisions when printing more than one order.',
'Règle métier comme méthode : Placez l’expression switch dans une méthode réutilisable qui traduit les statuts connus en messages. Cela évite de dupliquer les décisions pour afficher plusieurs commandes.',
'Regla de negocio como método: Pon la expresión switch en un método reutilizable que traduzca estados conocidos a mensajes. Así evitas duplicar decisiones al mostrar varios pedidos.',
'Regola di business come metodo: Metti l’espressione switch in un metodo riutilizzabile che traduce gli stati noti in messaggi. Eviti decisioni duplicate quando mostri più ordini.',
'Geschäftsregel als Methode: Lege den switch-Ausdruck in eine wiederverwendbare Methode, die bekannte Statuswerte in Meldungen übersetzt. Das vermeidet doppelte Entscheidungen bei mehreren Bestellungen.',
'Regra de negócio como método: Coloque a expressão switch em um método reutilizável que traduz status conhecidos em mensagens. Isso evita decisões duplicadas ao exibir vários pedidos.'
],main('System.out.println(label(Order.NEW));\nSystem.out.println(label(Order.SHIPPED));','Order created\nOrder shipped','enum Order { NEW, SHIPPED }\nstatic String label(Order status) {\n    return switch (status) {\n        case NEW -> "Order created";\n        case SHIPPED -> "Order shipped";\n    };\n}')),
],
'jp-instanceof': [
card([
'Traditional type test and cast: instanceof checks the runtime type of Object before an explicit cast. Because value contains a String, the cast succeeds and length() returns 4.',
'Test de type et conversion classiques : instanceof vérifie le type à l’exécution de Object avant une conversion explicite. Puisque value contient une String, la conversion réussit et length() retourne 4.',
'Prueba de tipo y conversión tradicionales: instanceof comprueba el tipo de ejecución de Object antes de una conversión explícita. Como value contiene un String, la conversión funciona y length() devuelve 4.',
'Test di tipo e cast tradizionali: instanceof verifica il tipo a runtime di Object prima di un cast esplicito. Poiché value contiene una String, il cast riesce e length() restituisce 4.',
'Klassische Typprüfung und Cast: instanceof prüft den Laufzeittyp von Object vor der expliziten Typumwandlung. Da value einen String enthält, gelingt der Cast und length() liefert 4.',
'Teste de tipo e cast tradicionais: instanceof verifica o tipo em tempo de execução de Object antes do cast explícito. Como value contém uma String, o cast funciona e length() retorna 4.'
],0),
card([
'Pattern matching: Since Java 16, instanceof String text both checks the type and introduces a String variable when the check succeeds. This removes the separate cast and keeps the code easier to read.',
'Correspondance de motif : Depuis Java 16, instanceof String text vérifie le type et introduit une variable String en cas de succès. Cela évite la conversion séparée et rend le code plus lisible.',
'Pattern matching: Desde Java 16, instanceof String text comprueba el tipo e introduce una variable String si la comprobación tiene éxito. Evita la conversión separada y mejora la legibilidad.',
'Pattern matching: Da Java 16, instanceof String text verifica il tipo e introduce una variabile String se il controllo riesce. Elimina il cast separato e rende il codice più leggibile.',
'Pattern Matching: Seit Java 16 prüft instanceof String text den Typ und führt bei erfolgreicher Prüfung eine String-Variable ein. Die separate Typumwandlung entfällt und der Code wird lesbarer.',
'Pattern matching: Desde Java 16, instanceof String text verifica o tipo e introduz uma variável String quando a verificação é bem-sucedida. Elimina o cast separado e facilita a leitura.'
],1),
card([
'Null does not match: instanceof returns false if the reference is null, without throwing a NullPointerException. No pattern variable is available in a failed match.',
'null ne correspond pas : instanceof retourne false si la référence est null, sans lever NullPointerException. Aucune variable de motif n’est disponible lorsque la vérification échoue.',
'null no coincide: instanceof devuelve false si la referencia es null, sin lanzar NullPointerException. No hay variable de patrón disponible cuando falla la coincidencia.',
'null non corrisponde: instanceof restituisce false se il riferimento è null, senza sollevare NullPointerException. Nessuna variabile di pattern è disponibile se il controllo fallisce.',
'null passt nicht: instanceof liefert false, wenn die Referenz null ist, ohne eine NullPointerException auszulösen. Bei fehlgeschlagener Übereinstimmung steht keine Pattern-Variable zur Verfügung.',
'null não corresponde: instanceof retorna false se a referência é null, sem lançar NullPointerException. Nenhuma variável de padrão fica disponível quando a verificação falha.'
],2),
card([
'Mismatched type: A value may be declared as Object but actually contain an Integer. The String test fails, so the else branch runs and no unsafe cast is performed.',
'Type incompatible : Une valeur peut être déclarée Object tout en contenant un Integer. Le test String échoue, donc la branche else s’exécute sans conversion dangereuse.',
'Tipo incompatible: Un valor puede declararse Object pero contener un Integer. La prueba String falla, así que se ejecuta else sin realizar una conversión insegura.',
'Tipo non corrispondente: Un valore può essere dichiarato Object ma contenere un Integer. Il test String fallisce, quindi si esegue else senza effettuare un cast pericoloso.',
'Abweichender Typ: Ein Wert kann als Object deklariert sein und tatsächlich einen Integer enthalten. Der String-Test schlägt fehl, also wird else ohne unsicheren Cast ausgeführt.',
'Tipo incompatível: Um valor pode ser declarado Object, mas conter um Integer. O teste String falha, então o ramo else executa sem cast inseguro.'
],main('Object value = 21;\nif (value instanceof String text) {\n    System.out.println(text.length());\n} else {\n    System.out.println("Not a String");\n}','Not a String')),
card([
'Superclass compatibility: instanceof is true when an object is an instance of the tested class or one of its subclasses. A Dog is both a Dog and an Animal.',
'Compatibilité avec la superclasse : instanceof est vrai si l’objet est une instance de la classe testée ou de l’une de ses sous-classes. Un Dog est à la fois Dog et Animal.',
'Compatibilidad con la superclase: instanceof es verdadero cuando el objeto es una instancia de la clase probada o de sus subclases. Un Dog es tanto Dog como Animal.',
'Compatibilità con la superclasse: instanceof è vero quando l’oggetto è un’istanza della classe verificata o di una sottoclasse. Un Dog è sia Dog sia Animal.',
'Oberklassenkompatibilität: instanceof ist wahr, wenn das Objekt zur getesteten Klasse oder einer Unterklasse gehört. Ein Dog ist sowohl Dog als auch Animal.',
'Compatibilidade com a superclasse: instanceof é verdadeiro quando o objeto é instância da classe testada ou de uma subclasse. Um Dog é Dog e Animal.'
],main('Animal pet = new Dog();\nSystem.out.println(pet instanceof Animal);\nSystem.out.println(pet instanceof Dog);','true\ntrue','static class Animal {}\nstatic class Dog extends Animal {}')),
card([
'Interface compatibility: instanceof also checks whether an object implements a given interface. The Runnable pattern variable gives access to run() after a successful match.',
'Compatibilité d’interface : instanceof vérifie aussi si un objet implémente une interface donnée. La variable de motif Runnable donne accès à run() après un test réussi.',
'Compatibilidad de interfaz: instanceof también comprueba si un objeto implementa una interfaz dada. La variable de patrón Runnable permite llamar run() tras una coincidencia.',
'Compatibilità con interfacce: instanceof verifica anche se un oggetto implementa una certa interfaccia. La variabile di pattern Runnable permette di chiamare run() dopo un test riuscito.',
'Interface-Kompatibilität: instanceof prüft auch, ob ein Objekt eine gegebene Schnittstelle implementiert. Die Pattern-Variable Runnable ermöglicht run() nach erfolgreicher Prüfung.',
'Compatibilidade com interface: instanceof verifica também se um objeto implementa determinada interface. A variável de padrão Runnable permite acessar run() após a verificação bem-sucedida.'
],main('Object job = new Task();\nif (job instanceof Runnable runnable) runnable.run();','Running task','static class Task implements Runnable {\n    public void run() { System.out.println("Running task"); }\n}')),
card([
'Combine with &&: The pattern variable can be used on the right of && because that expression is evaluated only when the type check succeeds. This safely checks both String type and non-empty contents.',
'Combiner avec && : La variable de motif peut être utilisée à droite de && car cette partie n’est évaluée que si le test de type réussit. Cela vérifie le type String et le contenu non vide en toute sécurité.',
'Combinar con &&: La variable de patrón puede usarse a la derecha de && porque esa parte solo se evalúa cuando la comprobación del tipo tiene éxito. Así se verifica el tipo String y el contenido no vacío con seguridad.',
'Combinare con &&: La variabile di pattern può essere usata a destra di && perché quella parte è valutata solo se il test di tipo riesce. Così si verifica in sicurezza il tipo String e il contenuto non vuoto.',
'Mit && kombinieren: Rechts von && kann die Pattern-Variable verwendet werden, da dieser Teil nur nach erfolgreicher Typprüfung ausgewertet wird. Das prüft sicheren String-Typ und nichtleeren Inhalt.',
'Combinar com &&: A variável de padrão pode ser usada à direita de && pois essa parte só é avaliada quando a verificação do tipo tem sucesso. Isso verifica com segurança o tipo String e conteúdo não vazio.'
],main('Object value = "Java";\nif (value instanceof String text && !text.isBlank()) {\n    System.out.println(text.toUpperCase());\n}','JAVA')),
card([
'Guard using a negative match: Return immediately if !(value instanceof String text) is true. After that guard, execution can continue only when text was successfully matched, so it is available to use.',
'Garde avec test négatif : Retournez immédiatement si !(value instanceof String text) est vrai. Après cette garde, l’exécution continue seulement si text a été identifié, donc il est disponible.',
'Guarda con coincidencia negativa: Retorna de inmediato si !(value instanceof String text) es verdadera. Tras la guarda, solo continúa si text coincidió correctamente, por lo que está disponible.',
'Guardia con test negativo: Ritorna subito se !(value instanceof String text) è vero. Dopo la guardia, l’esecuzione continua solo se text ha avuto corrispondenza, quindi è disponibile.',
'Guard mit negativer Prüfung: Kehre sofort zurück, wenn !(value instanceof String text) wahr ist. Nach dem Guard geht es nur bei erfolgreicher Übereinstimmung weiter, also ist text verfügbar.',
'Guarda com teste negativo: Retorne imediatamente se !(value instanceof String text) for verdadeiro. Após a guarda, a execução só continua quando text correspondeu, então está disponível.'
],main('describe(25);\ndescribe("Spring");','Not text\nLength: 6','static void describe(Object value) {\n    if (!(value instanceof String text)) {\n        System.out.println("Not text");\n        return;\n    }\n    System.out.println("Length: " + text.length());\n}')),
card([
'Several expected types: An if / else if chain can react differently to Strings, Integers or an unexpected type. Each pattern introduces a correctly typed variable in its own successful branch.',
'Plusieurs types attendus : Une chaîne if / else if peut réagir différemment aux String, Integer ou types inattendus. Chaque motif introduit une variable du bon type dans sa branche réussie.',
'Varios tipos esperados: Una cadena if / else if puede reaccionar de forma distinta a String, Integer o un tipo inesperado. Cada patrón introduce una variable correctamente tipada en su rama exitosa.',
'Più tipi attesi: Una catena if / else if può reagire diversamente a String, Integer o tipi inattesi. Ogni pattern introduce una variabile correttamente tipizzata nel suo ramo riuscito.',
'Mehrere erwartete Typen: Eine if / else if-Kette kann unterschiedlich auf String, Integer oder unerwartete Typen reagieren. Jedes Pattern führt im erfolgreichen Zweig eine passend typisierte Variable ein.',
'Vários tipos esperados: Uma cadeia if / else if pode reagir de forma diferente a String, Integer ou um tipo inesperado. Cada padrão introduz uma variável com o tipo correto no ramo bem-sucedido.'
],main('Object[] values = {"Java", 21, 3.5};\nfor (Object value : values) {\n    if (value instanceof String text) System.out.println(text);\n    else if (value instanceof Integer number) System.out.println(number + 1);\n    else System.out.println("Other");\n}','Java\n22\nOther')),
card([
'Unsafe cast failure: An explicit cast can compile when the declared type is Object yet fail at runtime if the actual object has the wrong type. This example catches ClassCastException to show the failure instead of ending the program.',
'Échec d’une conversion dangereuse : Une conversion explicite peut compiler pour un Object mais échouer à l’exécution si l’objet a le mauvais type. L’exemple intercepte ClassCastException pour afficher l’échec sans terminer le programme.',
'Fallo de una conversión insegura: Una conversión explícita puede compilar con Object pero fallar en ejecución si el objeto tiene otro tipo. El ejemplo captura ClassCastException para mostrar el fallo sin finalizar el programa.',
'Fallimento del cast non sicuro: Un cast esplicito può compilare con Object ma fallire a runtime se l’oggetto ha un altro tipo. L’esempio intercetta ClassCastException per mostrare il fallimento senza terminare il programma.',
'Unsicherer Cast schlägt fehl: Ein expliziter Cast kann mit deklariertem Object kompilieren, aber zur Laufzeit bei falschem Objekttyp fehlschlagen. Das Beispiel fängt ClassCastException ab und zeigt den Fehler ohne Programmabbruch.',
'Falha de cast inseguro: Um cast explícito pode compilar com Object, mas falhar em execução se o objeto tiver tipo diferente. O exemplo captura ClassCastException para mostrar a falha sem encerrar o programa.'
],main('Object value = 21;\ntry {\n    String text = (String) value;\n    System.out.println(text);\n} catch (ClassCastException ex) {\n    System.out.println("Invalid cast");\n}','Invalid cast')),
card([
'Array type pattern: Arrays are objects with runtime types too, so instanceof int[] numbers can check and expose a primitive integer array. Inspect its length only after the successful match.',
'Motif de type tableau : Les tableaux sont des objets ayant un type à l’exécution ; instanceof int[] numbers peut vérifier et exposer un tableau d’entiers primitifs. Consultez sa longueur après le test réussi.',
'Patrón de array: Los arrays son objetos con tipos de ejecución, así que instanceof int[] numbers comprueba y expone un array primitivo de enteros. Consulta su longitud solo después de una coincidencia.',
'Pattern di array: Gli array sono oggetti con tipi a runtime, quindi instanceof int[] numbers verifica ed espone un array di interi primitivi. Controlla la lunghezza dopo il test riuscito.',
'Array-Typmuster: Arrays sind Objekte mit Laufzeittypen, also prüft instanceof int[] numbers auf ein primitives int-Array und stellt es bereit. Lies seine Länge erst bei erfolgreicher Prüfung.',
'Padrão de array: Arrays são objetos com tipos em execução, então instanceof int[] numbers verifica e expõe um array de inteiros primitivos. Consulte seu comprimento apenas após uma verificação bem-sucedida.'
],main('Object value = new int[] {10, 20, 30};\nif (value instanceof int[] numbers) {\n    System.out.println(numbers.length);\n    System.out.println(numbers[1]);\n}','3\n20')),
card([
'Generic type limitation: Java erases most generic type parameters at runtime, so you cannot generally check instanceof List<String>. Use List<?> to recognize a list of unknown element type, then validate elements individually if needed.',
'Limite des types génériques : Java efface la plupart des paramètres génériques à l’exécution ; on ne peut donc généralement pas tester instanceof List<String>. Utilisez List<?> pour reconnaître une liste de type d’élément inconnu, puis validez ses éléments si nécessaire.',
'Límite de tipos genéricos: Java borra la mayoría de parámetros genéricos en ejecución, por lo que en general no puedes probar instanceof List<String>. Usa List<?> para reconocer una lista de elemento desconocido y valida sus elementos individualmente si hace falta.',
'Limite dei tipi generici: Java cancella la maggior parte dei parametri generici a runtime, quindi generalmente non puoi testare instanceof List<String>. Usa List<?> per riconoscere una lista di tipo elemento ignoto e convalida gli elementi singolarmente se necessario.',
'Grenze generischer Typen: Java löscht die meisten generischen Typparameter zur Laufzeit, sodass instanceof List<String> im Allgemeinen nicht möglich ist. Nutze List<?> für eine Liste unbekannten Elementtyps und prüfe bei Bedarf einzelne Elemente.',
'Limitação de tipos genéricos: Java apaga a maioria dos parâmetros genéricos em execução, então geralmente não é possível testar instanceof List<String>. Use List<?> para reconhecer uma lista de tipo de elemento desconhecido e valide os elementos individualmente se necessário.'
],main('Object value = List.of("Java", "SQL");\nif (value instanceof List<?> items) {\n    System.out.println(items.size());\n    if (items.get(0) instanceof String text) System.out.println(text);\n}','2\nJava','',util)),
],
} satisfies ExpansionPack;

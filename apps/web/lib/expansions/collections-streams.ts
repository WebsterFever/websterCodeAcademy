import {card, main, util, streams, type ExpansionPack} from './types';

export default {
'jp-set-map': [
card([
'Equality, not identity: HashSet uses equals() and hashCode() to detect duplicates. Two separately created String objects with identical text are equal, so the size is 1.',
'Égalité, pas identité : HashSet utilise equals() et hashCode() pour détecter les doublons. Deux objets String distincts ayant le même texte sont égaux : la taille vaut 1.',
'Igualdad, no identidad: HashSet usa equals() y hashCode() para detectar duplicados. Dos objetos String distintos con el mismo texto son iguales, por eso el tamaño es 1.',
'Uguaglianza, non identità: HashSet usa equals() e hashCode() per rilevare duplicati. Due oggetti String distinti con lo stesso testo sono uguali, quindi la dimensione è 1.',
'Gleichheit, nicht Identität: HashSet erkennt Duplikate mit equals() und hashCode(). Zwei getrennte String-Objekte mit gleichem Text sind gleich, daher beträgt die Größe 1.',
'Igualdade, não identidade: HashSet usa equals() e hashCode() para detectar duplicatas. Dois objetos String distintos com o mesmo texto são iguais, por isso o tamanho é 1.'
],0),
card([
'Unique keys: a Map associates each key with one value. Calling put(1, "Maya") replaces the old value for key 1; it does not create a second entry.',
'Clés uniques : une Map associe chaque clé à une valeur. put(1, "Maya") remplace l’ancienne valeur de la clé 1 sans créer de seconde entrée.',
'Claves únicas: un Map asocia cada clave a un valor. put(1, "Maya") sustituye el valor de la clave 1 sin crear otra entrada.',
'Chiavi uniche: una Map associa ogni chiave a un valore. put(1, "Maya") sostituisce il valore precedente della chiave 1 senza creare un’altra voce.',
'Eindeutige Schlüssel: Eine Map ordnet jedem Schlüssel einen Wert zu. put(1, "Maya") ersetzt den alten Wert für Schlüssel 1, ohne einen zweiten Eintrag anzulegen.',
'Chaves únicas: uma Map associa cada chave a um valor. put(1, "Maya") substitui o valor anterior da chave 1 sem criar outra entrada.'
],1),
card([
'Ordering: HashSet and HashMap do not promise iteration order. Sort the values explicitly before printing if the displayed order matters; here Alex always comes before Maya.',
'Ordre : HashSet et HashMap ne garantissent pas l’ordre de parcours. Triez explicitement les valeurs avant de les afficher si l’ordre importe ; Alex précède toujours Maya.',
'Orden: HashSet y HashMap no garantizan el orden de recorrido. Ordena explícitamente los valores antes de mostrarlos si importa el orden; Alex siempre precede a Maya.',
'Ordine: HashSet e HashMap non garantiscono l’ordine di iterazione. Ordina esplicitamente i valori prima di mostrarli se l’ordine conta; Alex viene sempre prima di Maya.',
'Reihenfolge: HashSet und HashMap garantieren keine Iterationsreihenfolge. Sortiere die Werte vor der Ausgabe ausdrücklich; Alex steht dann stets vor Maya.',
'Ordem: HashSet e HashMap não garantem ordem de iteração. Ordene explicitamente os valores antes de exibir quando a ordem importar; Alex vem sempre antes de Maya.'
],2),
card([
'Check insertion: Set.add returns true if the collection changed and false if an equal element was already present. This is useful to reject duplicate registration numbers.',
'Tester l’ajout : Set.add renvoie true si la collection change et false si un élément égal existe déjà. Utile pour refuser des matricules en double.',
'Comprobar inserción: Set.add devuelve true si cambia la colección y false si ya existe un elemento igual. Sirve para rechazar matrículas duplicadas.',
'Verificare inserimento: Set.add restituisce true se la collezione cambia e false se esiste già un elemento uguale. È utile per rifiutare matricole duplicate.',
'Einfügen prüfen: Set.add liefert true bei Änderung und false, wenn ein gleiches Element schon vorhanden ist. So lassen sich doppelte Matrikelnummern ablehnen.',
'Verificar inserção: Set.add retorna true se a coleção mudou e false se já havia elemento igual. Isso ajuda a rejeitar matrículas duplicadas.'
],main('Set<String> registrations = new HashSet<>();\nSystem.out.println(registrations.add("S01"));\nSystem.out.println(registrations.add("S01"));','true\nfalse','',util)),
card([
'Membership and removal: contains checks whether an equal element exists. remove removes it and subsequent membership checks report false.',
'Appartenance et suppression : contains vérifie si un élément égal existe. remove le supprime ; les vérifications suivantes donnent false.',
'Pertenencia y eliminación: contains comprueba si existe un elemento igual. remove lo elimina y las comprobaciones posteriores devuelven false.',
'Presenza e rimozione: contains controlla se esiste un elemento uguale. remove lo elimina e i controlli successivi danno false.',
'Mitgliedschaft und Entfernen: contains prüft, ob ein gleiches Element existiert. remove löscht es; danach liefert contains false.',
'Presença e remoção: contains verifica se existe um elemento igual. remove o exclui e as verificações seguintes retornam false.'
],main('Set<String> active = new HashSet<>(List.of("S01", "S02"));\nSystem.out.println(active.contains("S02"));\nactive.remove("S02");\nSystem.out.println(active.contains("S02"));','true\nfalse','',util)),
card([
'Insertion order: LinkedHashSet keeps the order in which distinct elements first appear. It removes a repeated item without moving the original entry.',
'Ordre d’insertion : LinkedHashSet conserve l’ordre de première apparition des éléments distincts. Un doublon est ignoré sans déplacer l’élément initial.',
'Orden de inserción: LinkedHashSet conserva el orden de primera aparición de los elementos distintos. El duplicado se ignora sin mover la entrada original.',
'Ordine d’inserimento: LinkedHashSet mantiene l’ordine della prima comparsa degli elementi distinti. Ignora il duplicato senza spostare la voce originale.',
'Einfügereihenfolge: LinkedHashSet behält die Reihenfolge des ersten Auftretens verschiedener Elemente. Ein Duplikat wird ignoriert, ohne den ursprünglichen Eintrag zu verschieben.',
'Ordem de inserção: LinkedHashSet preserva a primeira ocorrência dos elementos distintos. O duplicado é ignorado sem mover a entrada original.'
],main('Set<String> names = new LinkedHashSet<>(List.of("Maya", "Alex", "Maya", "Sam"));\nSystem.out.println(names);','[Maya, Alex, Sam]','',util)),
card([
'Sorted set: TreeSet keeps elements in their natural order, here lexicographic order of strings. Unlike HashSet, its uniqueness follows comparison (a comparison result of zero).',
'Ensemble trié : TreeSet maintient l’ordre naturel des éléments, ici l’ordre lexicographique des chaînes. Contrairement à HashSet, l’unicité découle de la comparaison (résultat zéro).',
'Conjunto ordenado: TreeSet mantiene el orden natural de los elementos, aquí lexicográfico. A diferencia de HashSet, la unicidad depende de la comparación (resultado cero).',
'Insieme ordinato: TreeSet mantiene l’ordine naturale degli elementi, qui lessicografico. A differenza di HashSet, l’unicità segue il confronto (risultato zero).',
'Sortierte Menge: TreeSet hält Elemente in natürlicher Reihenfolge, hier lexikografisch. Anders als HashSet richtet sich Eindeutigkeit nach dem Vergleich (Ergebnis null).',
'Conjunto ordenado: TreeSet mantém a ordem natural dos elementos, aqui lexicográfica. Ao contrário de HashSet, a unicidade usa a comparação (resultado zero).'
],main('Set<String> courses = new TreeSet<>(List.of("SQL", "Java", "Git", "Java"));\nSystem.out.println(courses);','[Git, Java, SQL]','',util)),
card([
'Missing keys: get returns null when the key is absent. getOrDefault provides an alternative value for absent keys, and containsKey tells you whether the key exists.',
'Clés absentes : get renvoie null si la clé manque. getOrDefault fournit une valeur de remplacement et containsKey indique si la clé existe.',
'Claves ausentes: get devuelve null si falta la clave. getOrDefault ofrece un valor alternativo y containsKey indica si la clave existe.',
'Chiavi assenti: get restituisce null se la chiave manca. getOrDefault fornisce un valore alternativo e containsKey indica se la chiave esiste.',
'Fehlende Schlüssel: get liefert null, wenn der Schlüssel fehlt. getOrDefault bietet einen Ersatzwert, containsKey prüft die Existenz des Schlüssels.',
'Chaves ausentes: get retorna null se a chave não existe. getOrDefault oferece valor alternativo e containsKey informa se a chave existe.'
],main('Map<String, String> students = Map.of("S01", "Maya");\nSystem.out.println(students.get("S02"));\nSystem.out.println(students.getOrDefault("S02", "Not found"));\nSystem.out.println(students.containsKey("S01"));','null\nNot found\ntrue','',util)),
card([
'Do not overwrite accidentally: putIfAbsent adds a mapping only when no non-null value is associated with the key. This keeps Maya as the original registration holder.',
'Éviter un écrasement involontaire : putIfAbsent ajoute une association seulement si aucune valeur non nulle n’est liée à la clé. Maya reste la titulaire initiale.',
'Evitar sobrescribir: putIfAbsent añade una asociación solo si no hay un valor no nulo para la clave. Maya sigue siendo la titular original.',
'Evitare sovrascritture: putIfAbsent aggiunge un’associazione solo se non c’è un valore non nullo per la chiave. Maya resta la titolare iniziale.',
'Nicht versehentlich überschreiben: putIfAbsent fügt nur hinzu, wenn dem Schlüssel kein Nicht-null-Wert zugeordnet ist. Maya bleibt die ursprüngliche Inhaberin.',
'Evitar sobrescrever: putIfAbsent adiciona uma associação apenas quando não há valor não nulo para a chave. Maya permanece titular da matrícula inicial.'
],main('Map<String, String> students = new HashMap<>();\nstudents.put("S01", "Maya");\nstudents.putIfAbsent("S01", "Alex");\nSystem.out.println(students.get("S01"));','Maya','',util)),
card([
'Traverse entries: entrySet presents key-value pairs, so one loop can read both parts. TreeMap sorts by key, making the report deterministic.',
'Parcourir les entrées : entrySet présente les couples clé-valeur pour lire les deux parties dans une seule boucle. TreeMap trie par clé et rend le rapport déterministe.',
'Recorrer entradas: entrySet presenta pares clave-valor para leer ambas partes en un bucle. TreeMap ordena por clave y hace determinista el informe.',
'Iterare le voci: entrySet espone coppie chiave-valore perché un ciclo legga entrambe le parti. TreeMap ordina per chiave, rendendo deterministico il report.',
'Einträge durchlaufen: entrySet liefert Schlüssel-Wert-Paare, sodass eine Schleife beide Teile lesen kann. TreeMap sortiert nach Schlüssel und macht den Bericht deterministisch.',
'Percorrer entradas: entrySet apresenta pares chave-valor para ler as duas partes em um laço. TreeMap ordena pela chave, tornando o relatório determinístico.'
],main('Map<String, String> students = new TreeMap<>();\nstudents.put("S02", "Luis");\nstudents.put("S01", "Maya");\nfor (Map.Entry<String, String> entry : students.entrySet()) {\n    System.out.println(entry.getKey() + ": " + entry.getValue());\n}','S01: Maya\nS02: Luis','',util)),
card([
'Count occurrences with merge: the first occurrence stores 1; later occurrences combine the old value and 1 using Integer::sum. A Map is a practical frequency table.',
'Compter avec merge : la première occurrence stocke 1, les suivantes combinent l’ancienne valeur et 1 avec Integer::sum. Une Map devient ainsi une table de fréquences.',
'Contar con merge: la primera aparición guarda 1; las siguientes combinan el valor anterior y 1 con Integer::sum. Un Map sirve de tabla de frecuencias.',
'Contare con merge: alla prima occorrenza salva 1; le successive combinano il vecchio valore e 1 con Integer::sum. Una Map è una tabella di frequenze.',
'Mit merge zählen: Beim ersten Auftreten wird 1 gespeichert, danach werden alter Wert und 1 mit Integer::sum kombiniert. Eine Map eignet sich als Häufigkeitstabelle.',
'Contar com merge: a primeira ocorrência grava 1; as próximas combinam o valor anterior e 1 usando Integer::sum. Uma Map funciona como tabela de frequências.'
],main('Map<String, Integer> counts = new TreeMap<>();\nfor (String course : List.of("Java", "SQL", "Java")) {\n    counts.merge(course, 1, Integer::sum);\n}\nSystem.out.println(counts);','{Java=2, SQL=1}','',util)),
card([
'Domain objects in a set: a record automatically defines value-based equals and hashCode from its components. Two students with the same registration and name collapse into one; keep hash keys stable.',
'Objets métier dans un ensemble : un record définit automatiquement equals et hashCode à partir de ses composants. Deux étudiants identiques deviennent un seul élément ; gardez les clés stables.',
'Objetos de dominio en un conjunto: un record define automáticamente equals y hashCode a partir de sus componentes. Dos estudiantes iguales se reducen a uno; mantén estables las claves.',
'Oggetti di dominio in un insieme: un record definisce automaticamente equals e hashCode dai suoi componenti. Due studenti uguali diventano uno; mantieni stabili le chiavi.',
'Domänenobjekte in einer Menge: Ein Record definiert equals und hashCode aus seinen Komponenten. Zwei gleiche Studierende ergeben einen Eintrag; Hash-Schlüssel müssen stabil bleiben.',
'Objetos de domínio em conjunto: um record define equals e hashCode automaticamente a partir dos componentes. Dois estudantes iguais viram um só; mantenha as chaves estáveis.'
],main('Set<Student> students = new HashSet<>();\nstudents.add(new Student("S01", "Maya"));\nstudents.add(new Student("S01", "Maya"));\nSystem.out.println(students.size());','1','record Student(String registration, String name) {}',util)),
],
'jp-sort-list': [
card([
'Sort in place: List.sort rearranges the elements in this list using the provided Comparator. naturalOrder puts Integer values in ascending order; an ArrayList is mutable, unlike List.of.',
'Tri sur place : List.sort réorganise les éléments de cette liste selon le Comparator fourni. naturalOrder met les Integer en ordre croissant ; ArrayList est modifiable, contrairement à List.of.',
'Ordenar in situ: List.sort reorganiza los elementos usando el Comparator indicado. naturalOrder coloca Integer de menor a mayor; ArrayList es modificable, a diferencia de List.of.',
'Ordinare sul posto: List.sort riordina gli elementi con il Comparator fornito. naturalOrder ordina gli Integer in modo crescente; ArrayList è modificabile, a differenza di List.of.',
'Direkt sortieren: List.sort ordnet die Elemente dieser Liste mit dem Comparator um. naturalOrder sortiert Integer aufsteigend; eine ArrayList ist veränderbar, List.of nicht.',
'Ordenação no local: List.sort reorganiza os elementos desta lista com o Comparator fornecido. naturalOrder coloca Integer em ordem crescente; ArrayList é mutável, diferente de List.of.'
],0),
card([
'Extract a key: Comparator.comparing accepts a function that obtains a comparable value from each object. String::length is a method reference, so the shortest name comes first.',
'Extraire une clé : Comparator.comparing reçoit une fonction qui extrait une valeur comparable de chaque objet. String::length est une référence de méthode ; le nom le plus court vient en premier.',
'Extraer una clave: Comparator.comparing recibe una función que obtiene un valor comparable de cada objeto. String::length es una referencia de método; el nombre más corto va primero.',
'Estrarre una chiave: Comparator.comparing riceve una funzione che estrae un valore confrontabile da ogni oggetto. String::length è un riferimento a metodo; il nome più corto viene prima.',
'Schlüssel extrahieren: Comparator.comparing nimmt eine Funktion, die aus jedem Objekt einen vergleichbaren Wert gewinnt. String::length ist eine Methodenreferenz; der kürzeste Name steht zuerst.',
'Extrair uma chave: Comparator.comparing recebe uma função que obtém um valor comparável de cada objeto. String::length é referência de método; o nome mais curto vem primeiro.'
],1),
card([
'Tie-breaker: thenComparing is evaluated when the primary comparison returns zero. Both users are 20, so alphabetical name comparison determines the final order.',
'Départage : thenComparing intervient quand la comparaison principale renvoie zéro. Les deux utilisateurs ont 20 ans ; l’ordre alphabétique des noms décide.',
'Desempate: thenComparing se evalúa cuando la comparación principal devuelve cero. Ambos usuarios tienen 20 años; el nombre alfabético determina el orden.',
'Spareggio: thenComparing interviene se il confronto principale restituisce zero. Entrambi hanno 20 anni; il nome in ordine alfabetico decide.',
'Zweitsortierung: thenComparing greift bei einem Ergebnis von null des Hauptvergleichs. Beide Nutzer sind 20, deshalb entscheidet die alphabetische Namensreihenfolge.',
'Desempate: thenComparing é avaliado quando a comparação principal retorna zero. Ambos têm 20 anos, então o nome em ordem alfabética define a ordem.'
],2),
card([
'Descending order: Comparator.reverseOrder reverses the natural ordering. Useful for a ranking where the highest score must appear first.',
'Ordre décroissant : Comparator.reverseOrder inverse l’ordre naturel. Utile pour un classement où le score le plus élevé doit apparaître en premier.',
'Orden descendente: Comparator.reverseOrder invierte el orden natural. Es útil para una clasificación con la puntuación más alta primero.',
'Ordine decrescente: Comparator.reverseOrder inverte l’ordine naturale. È utile per una classifica con il punteggio più alto prima.',
'Absteigend: Comparator.reverseOrder kehrt die natürliche Reihenfolge um. Das ist nützlich für Ranglisten mit der höchsten Punktzahl zuerst.',
'Ordem decrescente: Comparator.reverseOrder inverte a ordem natural. Útil para ranking em que a maior pontuação deve aparecer primeiro.'
],main('List<Integer> scores = new ArrayList<>(List.of(72, 95, 81));\nscores.sort(Comparator.reverseOrder());\nSystem.out.println(scores);','[95, 81, 72]','',util)),
card([
'Case-insensitive comparison: normal String comparison distinguishes uppercase and lowercase. Supply String.CASE_INSENSITIVE_ORDER to comparing so ana sorts before Bob regardless of letter case.',
'Comparaison sans casse : la comparaison String ordinaire distingue majuscules et minuscules. Passez String.CASE_INSENSITIVE_ORDER à comparing pour placer ana avant Bob indépendamment de la casse.',
'Comparación sin distinguir mayúsculas: la comparación normal de String distingue mayúsculas y minúsculas. Pasa String.CASE_INSENSITIVE_ORDER a comparing para ordenar ana antes que Bob.',
'Confronto senza distinzione maiuscole: String normalmente distingue maiuscole e minuscole. Passa String.CASE_INSENSITIVE_ORDER a comparing per ordinare ana prima di Bob.',
'Groß-/Kleinschreibung ignorieren: Normale String-Vergleiche unterscheiden die Schreibweise. String.CASE_INSENSITIVE_ORDER für comparing sorgt dafür, dass ana vor Bob steht.',
'Comparação sem distinguir maiúsculas: a comparação String comum diferencia maiúsculas de minúsculas. Use String.CASE_INSENSITIVE_ORDER em comparing para ana vir antes de Bob.'
],main('List<Student> students = new ArrayList<>(List.of(new Student("Bob"), new Student("ana")));\nstudents.sort(Comparator.comparing(Student::name, String.CASE_INSENSITIVE_ORDER));\nfor (Student student : students) System.out.println(student.name());','ana\nBob','record Student(String name) {}',util)),
card([
'Primitive key comparison: comparingInt avoids boxing int keys into Integer objects. Sort students by age using a method reference rather than arithmetic subtraction, which could overflow.',
'Comparaison primitive : comparingInt évite de convertir les clés int en Integer. Triez les étudiants par âge avec une référence de méthode plutôt qu’une soustraction susceptible de déborder.',
'Comparación primitiva: comparingInt evita convertir claves int a Integer. Ordena estudiantes por edad con referencia de método en vez de restar, lo cual puede desbordarse.',
'Confronto primitivo: comparingInt evita il boxing delle chiavi int in Integer. Ordina gli studenti per età con riferimento a metodo invece di una sottrazione che potrebbe traboccare.',
'Primitive Schlüssel: comparingInt vermeidet Boxing von int in Integer. Sortiere Studierende nach Alter per Methodenreferenz statt Subtraktion, die überlaufen könnte.',
'Comparação primitiva: comparingInt evita boxing de chaves int em Integer. Ordene estudantes por idade com referência de método em vez de subtração, que pode estourar.'
],main('List<Student> students = new ArrayList<>(List.of(new Student("Luis", 32), new Student("Ana", 20)));\nstudents.sort(Comparator.comparingInt(Student::age));\nfor (Student student : students) System.out.println(student.name() + " " + student.age());','Ana 20\nLuis 32','record Student(String name, int age) {}',util)),
card([
'Custom lambda comparator: a negative result means the first value comes before the second, zero means tied and a positive result means after. Integer.compare provides the correct sign without overflow.',
'Comparator lambda : un résultat négatif place la première valeur avant la seconde, zéro indique une égalité et un résultat positif la place après. Integer.compare fournit le bon signe sans débordement.',
'Comparator lambda: un resultado negativo coloca el primero antes del segundo, cero indica empate y positivo lo coloca después. Integer.compare da el signo correcto sin desbordamiento.',
'Comparator lambda: un risultato negativo pone il primo prima del secondo, zero indica parità e positivo lo pone dopo. Integer.compare dà il segno corretto senza overflow.',
'Lambda-Comparator: Ein negatives Ergebnis setzt den ersten Wert vor den zweiten, null bedeutet Gleichstand, positiv danach. Integer.compare liefert das richtige Vorzeichen ohne Überlauf.',
'Comparator lambda: resultado negativo coloca o primeiro antes do segundo, zero é empate e positivo coloca depois. Integer.compare retorna o sinal correto sem overflow.'
],main('List<Integer> values = new ArrayList<>(List.of(4, 2, 9));\nvalues.sort((a, b) -> Integer.compare(a, b));\nSystem.out.println(values);','[2, 4, 9]','',util)),
card([
'Reverse a property comparator: reversed switches the whole comparator it is called on. Reverse age first, then add a name tie-breaker to retain ascending names among equal ages.',
'Inverser un comparateur : reversed inverse le comparateur sur lequel il est appelé. Inversez d’abord l’âge, puis ajoutez le nom pour garder l’ordre croissant des noms en cas d’égalité.',
'Invertir un comparador: reversed invierte el comparador sobre el que se invoca. Invierte primero la edad y después añade el nombre para que los empates tengan nombre ascendente.',
'Invertire un comparatore: reversed inverte il comparatore su cui viene chiamato. Inverti prima l’età, poi aggiungi il nome per mantenere i nomi crescenti a parità di età.',
'Comparator umkehren: reversed kehrt den Comparator um, auf dem es aufgerufen wird. Kehre zuerst das Alter um, ergänze dann den Namen aufsteigend bei Gleichstand.',
'Inverter um comparador: reversed inverte o comparador sobre o qual é chamado. Inverta primeiro a idade e depois adicione nome para manter nomes crescentes nos empates.'
],main('List<Student> students = new ArrayList<>(List.of(new Student("Zoe", 30), new Student("Ana", 20), new Student("Bob", 30)));\nstudents.sort(Comparator.comparingInt(Student::age).reversed().thenComparing(Student::name));\nfor (Student student : students) System.out.println(student.name());','Bob\nZoe\nAna','record Student(String name, int age) {}',util)),
card([
'Null values: many standard comparators throw NullPointerException for null. Comparator.nullsLast wraps another comparator so null items appear at the end safely.',
'Valeurs null : de nombreux comparateurs standards lèvent NullPointerException pour null. Comparator.nullsLast enveloppe un autre comparateur pour placer les null à la fin.',
'Valores null: muchos comparadores estándar lanzan NullPointerException para null. Comparator.nullsLast envuelve otro comparador para colocar null al final.',
'Valori null: molti comparatori standard lanciano NullPointerException con null. Comparator.nullsLast avvolge un altro comparatore per collocare null alla fine.',
'Null-Werte: Viele Standard-Comparatoren werfen NullPointerException für null. Comparator.nullsLast umgibt einen Comparator und platziert null sicher am Ende.',
'Valores null: muitos comparadores padrão lançam NullPointerException para null. Comparator.nullsLast envolve outro comparador para colocar null no final.'
],main('List<String> names = new ArrayList<>(Arrays.asList("Zoe", null, "Ana"));\nnames.sort(Comparator.nullsLast(Comparator.naturalOrder()));\nSystem.out.println(names);','[Ana, Zoe, null]','',util)),
card([
'Preserve the input: construct a new ArrayList from the original before sorting. The original order is preserved, and only the copy is rearranged.',
'Préserver l’entrée : construisez une nouvelle ArrayList à partir de l’original avant de trier. L’ordre initial est conservé et seule la copie est réorganisée.',
'Preservar la entrada: construye un nuevo ArrayList desde el original antes de ordenar. El orden original se conserva y solo la copia se reorganiza.',
'Preservare l’input: crea una nuova ArrayList dall’originale prima di ordinare. L’ordine originario resta invariato e viene riordinata solo la copia.',
'Eingabe bewahren: Erzeuge eine neue ArrayList aus dem Original, bevor du sortierst. Die ursprüngliche Reihenfolge bleibt erhalten, nur die Kopie wird umgeordnet.',
'Preservar a entrada: construa uma nova ArrayList a partir da original antes de ordenar. A ordem original é preservada e somente a cópia é reorganizada.'
],main('List<String> original = List.of("Zoe", "Ana");\nList<String> sorted = new ArrayList<>(original);\nsorted.sort(Comparator.naturalOrder());\nSystem.out.println(original);\nSystem.out.println(sorted);','[Zoe, Ana]\n[Ana, Zoe]','',util)),
card([
'Stable ordering: List.sort is stable, so elements comparing equal keep their previous relative order. The two age-20 students retain the order in which they were supplied.',
'Tri stable : List.sort est stable ; les éléments jugés égaux conservent leur ordre relatif précédent. Les deux étudiants de 20 ans gardent leur ordre d’entrée.',
'Orden estable: List.sort es estable; los elementos iguales en comparación conservan su orden relativo previo. Los dos estudiantes de 20 años mantienen el orden de entrada.',
'Ordinamento stabile: List.sort è stabile; elementi uguali nel confronto mantengono l’ordine relativo precedente. I due studenti di 20 anni mantengono l’ordine iniziale.',
'Stabile Sortierung: List.sort ist stabil, gleiche Elemente behalten ihre relative Reihenfolge. Die beiden 20-Jährigen bleiben in ihrer ursprünglichen Reihenfolge.',
'Ordenação estável: List.sort é estável; elementos iguais na comparação preservam sua ordem relativa anterior. Os dois estudantes de 20 anos mantêm a ordem de entrada.'
],main('List<Student> students = new ArrayList<>(List.of(new Student("Zoe", 20), new Student("Ana", 20), new Student("Bob", 18)));\nstudents.sort(Comparator.comparingInt(Student::age));\nfor (Student student : students) System.out.println(student.name());','Bob\nZoe\nAna','record Student(String name, int age) {}',util)),
card([
'Combine business rules: sort by name ignoring case, then ascending age for names that compare equal. This produces a predictable student directory without altering any Student record.',
'Combiner des règles métier : triez par nom sans casse, puis par âge croissant pour les noms égaux. Le répertoire est prévisible sans modifier les records Student.',
'Combinar reglas de negocio: ordena por nombre sin distinguir mayúsculas y después edad ascendente para nombres iguales. El directorio resulta predecible sin modificar ningún record Student.',
'Combinare regole di dominio: ordina per nome senza distinzione di maiuscole e poi età crescente per nomi uguali. L’elenco è prevedibile senza modificare i record Student.',
'Geschäftsregeln kombinieren: Sortiere nach Namen ohne Beachtung der Schreibweise, dann aufsteigendem Alter bei gleichen Namen. So entsteht ein vorhersehbares Verzeichnis ohne Änderung der Student-Records.',
'Combinar regras de negócio: ordene por nome ignorando maiúsculas e depois idade crescente para nomes iguais. O diretório fica previsível sem modificar nenhum record Student.'
],main('List<Student> students = new ArrayList<>(List.of(new Student("Luis", 32), new Student("ana", 20), new Student("Luis", 18)));\nstudents.sort(Comparator.comparing(Student::name, String.CASE_INSENSITIVE_ORDER).thenComparingInt(Student::age));\nfor (Student student : students) System.out.println(student.name() + ": " + student.age());','ana: 20\nLuis: 18\nLuis: 32','record Student(String name, int age) {}',util)),
],
'jp-generic-crud': [
card([
'Type parameters: in Store<T, ID>, T stands for the stored value type and ID for the lookup key type. Store<String, Integer> accepts a String value and an Integer key, which the compiler checks.',
'Paramètres de type : dans Store<T, ID>, T représente le type stocké et ID le type de clé. Store<String, Integer> accepte une valeur String et une clé Integer, vérifiées à la compilation.',
'Parámetros de tipo: en Store<T, ID>, T representa el tipo almacenado e ID la clave. Store<String, Integer> acepta un valor String y una clave Integer, verificados por el compilador.',
'Parametri di tipo: in Store<T, ID>, T rappresenta il tipo memorizzato e ID il tipo della chiave. Store<String, Integer> accetta valore String e chiave Integer, controllati dal compilatore.',
'Typparameter: In Store<T, ID> steht T für den Werttyp und ID für den Schlüsseltyp. Store<String, Integer> akzeptiert String-Werte und Integer-Schlüssel, vom Compiler geprüft.',
'Parâmetros de tipo: em Store<T, ID>, T representa o tipo armazenado e ID o da chave. Store<String, Integer> aceita valor String e chave Integer, verificados pelo compilador.'
],0),
card([
'CRUD operations: put creates or replaces a value, get retrieves it, and remove deletes it. Replacing key 1 keeps just one entry; after remove the collection has size zero.',
'Opérations CRUD : put crée ou remplace une valeur, get la récupère et remove la supprime. Remplacer la clé 1 conserve une seule entrée ; après remove la taille est zéro.',
'Operaciones CRUD: put crea o sustituye un valor, get lo recupera y remove lo elimina. Sustituir la clave 1 mantiene una entrada; tras remove el tamaño es cero.',
'Operazioni CRUD: put crea o sostituisce un valore, get lo recupera e remove lo elimina. Sostituire la chiave 1 mantiene una voce; dopo remove la dimensione è zero.',
'CRUD-Operationen: put erstellt oder ersetzt einen Wert, get ruft ihn ab und remove löscht ihn. Ersetzen von Schlüssel 1 lässt einen Eintrag; nach remove ist die Größe null.',
'Operações CRUD: put cria ou substitui um valor, get o recupera e remove o exclui. Substituir a chave 1 mantém uma entrada; após remove o tamanho é zero.'
],1),
card([
'Reuse across types: one generic declaration works with different type arguments. Store<String> and Store<Integer> use the same implementation but provide different return types, without explicit casts.',
'Réutiliser entre types : une déclaration générique fonctionne avec plusieurs arguments de type. Store<String> et Store<Integer> partagent l’implémentation mais renvoient des types différents, sans conversion explicite.',
'Reutilizar entre tipos: una declaración genérica funciona con distintos argumentos de tipo. Store<String> y Store<Integer> comparten implementación pero devuelven tipos distintos sin conversiones explícitas.',
'Riutilizzare tra tipi: una dichiarazione generica funziona con diversi argomenti di tipo. Store<String> e Store<Integer> condividono l’implementazione con tipi di ritorno diversi, senza cast espliciti.',
'Wiederverwendung: Eine generische Deklaration funktioniert mit verschiedenen Typargumenten. Store<String> und Store<Integer> teilen die Implementierung mit unterschiedlichen Rückgabetypen ohne explizite Casts.',
'Reutilização entre tipos: uma declaração genérica funciona com argumentos de tipo diferentes. Store<String> e Store<Integer> compartilham implementação mas retornam tipos distintos, sem casts explícitos.'
],2),
card([
'Separate contract and implementation: Crud declares what consumers can do, while Repository decides how to store the entities. A variable typed as Crud depends on the contract, not a particular storage technology.',
'Séparer contrat et implémentation : Crud déclare les opérations disponibles et Repository choisit le stockage. Une variable de type Crud dépend du contrat, pas d’une technologie de stockage.',
'Separar contrato e implementación: Crud declara las operaciones y Repository decide el almacenamiento. Una variable de tipo Crud depende del contrato, no de una tecnología concreta.',
'Separare contratto e implementazione: Crud dichiara le operazioni e Repository decide come memorizzare le entità. Una variabile Crud dipende dal contratto, non da una tecnologia specifica.',
'Vertrag und Implementierung trennen: Crud nennt die Operationen, Repository entscheidet über die Speicherung. Eine Variable vom Typ Crud hängt vom Vertrag ab, nicht von einer Speichertechnologie.',
'Separar contrato e implementação: Crud declara as operações e Repository decide o armazenamento. Uma variável Crud depende do contrato, não de uma tecnologia específica.'
],main('Crud<String, Integer> repo = new Repository<>();\nrepo.save(1, "Monitor");\nSystem.out.println(repo.find(1));','Monitor','interface Crud<T, ID> { void save(ID id, T value); T find(ID id); }\nstatic class Repository<T, ID> implements Crud<T, ID> {\n    private final Map<ID, T> data = new HashMap<>();\n    public void save(ID id, T value) { data.put(id, value); }\n    public T find(ID id) { return data.get(id); }\n}',util)),
card([
'Entity type: a repository may store a record instead of a String. find returns Product so the caller can access name() directly and does not need to cast from Object.',
'Type d’entité : un dépôt peut stocker un record au lieu d’une String. find renvoie Product, donc l’appelant accède directement à name() sans conversion depuis Object.',
'Tipo de entidad: un repositorio puede guardar un record en vez de String. find devuelve Product, por lo que el usuario accede a name() sin convertir desde Object.',
'Tipo di entità: un repository può memorizzare un record invece di String. find restituisce Product, quindi il chiamante accede direttamente a name() senza cast da Object.',
'Entitätstyp: Ein Repository kann einen Record statt eines String speichern. find liefert Product, sodass der Aufrufer direkt auf name() zugreifen kann, ohne Object zu casten.',
'Tipo de entidade: um repositório pode armazenar um record em vez de String. find retorna Product, permitindo acessar name() sem converter de Object.'
],main('Store<Product, Long> repo = new Store<>();\nrepo.save(10L, new Product("Mouse"));\nProduct found = repo.find(10L);\nSystem.out.println(found.name());','Mouse','record Product(String name) {}\nstatic class Store<T, ID> {\n    private final Map<ID, T> data = new HashMap<>();\n    void save(ID id, T value) { data.put(id, value); }\n    T find(ID id) { return data.get(id); }\n}',util)),
card([
'Different ID types: generics work with reference types such as Long and String, not primitives such as long. Use String for an external registration code and Long for a numeric identifier.',
'Types d’identifiant : les génériques utilisent des types référence comme Long et String, pas les primitives comme long. Utilisez String pour un matricule externe et Long pour un identifiant numérique.',
'Tipos de ID: los genéricos usan tipos de referencia como Long y String, no primitivos como long. Usa String para matrícula externa y Long para identificador numérico.',
'Tipi di ID: i generici usano tipi riferimento come Long e String, non primitivi come long. Usa String per una matricola esterna e Long per un identificatore numerico.',
'ID-Typen: Generics verwenden Referenztypen wie Long und String, keine primitiven Typen wie long. String eignet sich für externe Matrikelnummern, Long für numerische IDs.',
'Tipos de ID: genéricos usam referências como Long e String, não primitivas como long. Use String para matrícula externa e Long para identificador numérico.'
],main('Store<Student, String> students = new Store<>();\nStore<Product, Long> products = new Store<>();\nstudents.save("S01", new Student("Ana"));\nproducts.save(10L, new Product("Pen"));\nSystem.out.println(students.find("S01").name());\nSystem.out.println(products.find(10L).name());','Ana\nPen','record Student(String name) {}\nrecord Product(String name) {}\nstatic class Store<T, ID> {\n    private final Map<ID, T> data = new HashMap<>();\n    void save(ID id, T value) { data.put(id, value); }\n    T find(ID id) { return data.get(id); }\n}',util)),
card([
'Lookup with Optional: Map.get returns null for an absent key. Wrapping with Optional.ofNullable permits the caller to handle the missing entity explicitly rather than dereferencing null.',
'Recherche avec Optional : Map.get renvoie null pour une clé absente. Optional.ofNullable permet de gérer explicitement l’entité manquante plutôt que de déréférencer null.',
'Búsqueda con Optional: Map.get devuelve null si falta la clave. Optional.ofNullable permite manejar explícitamente la entidad ausente en lugar de desreferenciar null.',
'Ricerca con Optional: Map.get restituisce null per chiave assente. Optional.ofNullable permette di gestire esplicitamente l’entità mancante anziché dereferenziare null.',
'Suche mit Optional: Map.get liefert null bei fehlendem Schlüssel. Optional.ofNullable erlaubt dem Aufrufer, das Fehlen ausdrücklich zu behandeln statt null zu dereferenzieren.',
'Busca com Optional: Map.get retorna null quando a chave está ausente. Optional.ofNullable permite tratar a entidade ausente explicitamente em vez de acessar null.'
],main('Store<String, Integer> repo = new Store<>();\nrepo.save(1, "Pen");\nSystem.out.println(repo.find(1).orElse("Not found"));\nSystem.out.println(repo.find(2).orElse("Not found"));','Pen\nNot found','static class Store<T, ID> {\n    private final Map<ID, T> data = new HashMap<>();\n    void save(ID id, T value) { data.put(id, value); }\n    Optional<T> find(ID id) { return Optional.ofNullable(data.get(id)); }\n}',util)),
card([
'List all: values() exposes the map values, but its view is backed by the map. Return a snapshot using List.copyOf to prevent callers from adding or removing repository entries through that list.',
'Tout lister : values() expose les valeurs de la map, mais cette vue est liée à la map. Renvoyez un instantané avec List.copyOf pour empêcher les appels d’ajouter ou supprimer des entrées via cette liste.',
'Listar todo: values() expone los valores del map, pero la vista está vinculada al map. Devuelve una copia con List.copyOf para evitar agregar o eliminar entradas mediante esa lista.',
'Elencare tutto: values() espone i valori della map, ma la vista è collegata alla map. Restituisci una copia con List.copyOf per evitare aggiunte o rimozioni tramite la lista.',
'Alles auflisten: values() gibt eine mit der Map verbundene Sicht zurück. Liefere eine Momentaufnahme mit List.copyOf, damit Aufrufer darüber keine Einträge hinzufügen oder entfernen können.',
'Listar tudo: values() expõe valores da map, mas a visão está vinculada a ela. Retorne uma cópia com List.copyOf para impedir inserção ou remoção de entradas pela lista.'
],main('Store<String, Integer> repo = new Store<>();\nrepo.save(2, "Pen");\nrepo.save(1, "Book");\nList<String> snapshot = repo.findAll();\nrepo.save(3, "Desk");\nSystem.out.println(snapshot);\nSystem.out.println(repo.findAll());','[Pen, Book]\n[Pen, Book, Desk]','static class Store<T, ID> {\n    private final Map<ID, T> data = new LinkedHashMap<>();\n    void save(ID id, T value) { data.put(id, value); }\n    List<T> findAll() { return List.copyOf(data.values()); }\n}',util)),
card([
'Create versus update: save with put acts as an upsert. To require that a new ID is unique, create can use putIfAbsent and return false when the ID already has a non-null entity.',
'Création ou mise à jour : save avec put fait une insertion ou mise à jour. Pour exiger un nouvel ID unique, create utilise putIfAbsent et renvoie false si l’ID possède déjà une entité non nulle.',
'Crear frente a actualizar: save con put inserta o actualiza. Para exigir ID nuevo y único, create puede usar putIfAbsent y devolver false si el ID ya tiene entidad no nula.',
'Creare o aggiornare: save con put inserisce o aggiorna. Per esigere un nuovo ID univoco, create può usare putIfAbsent e restituire false se esiste già un’entità non nulla.',
'Erstellen oder Aktualisieren: save mit put ist ein Upsert. Für eine neue eindeutige ID kann create putIfAbsent nutzen und false liefern, wenn bereits eine Nicht-null-Entität vorliegt.',
'Criar versus atualizar: save com put insere ou atualiza. Para exigir ID novo e único, create usa putIfAbsent e retorna false quando o ID já tem entidade não nula.'
],main('Store<String, Integer> repo = new Store<>();\nSystem.out.println(repo.create(1, "Pen"));\nSystem.out.println(repo.create(1, "Book"));\nSystem.out.println(repo.find(1));','true\nfalse\nPen','static class Store<T, ID> {\n    private final Map<ID, T> data = new HashMap<>();\n    boolean create(ID id, T value) { return data.putIfAbsent(id, Objects.requireNonNull(value)) == null; }\n    T find(ID id) { return data.get(id); }\n}',util)),
card([
'Deletion result: remove returns the previous value, or null when no mapping existed. A boolean method can use that result to report whether a non-null entity was deleted.',
'Résultat de suppression : remove renvoie l’ancienne valeur ou null si aucune association n’existait. Une méthode booléenne peut indiquer si une entité non nulle a été supprimée.',
'Resultado de borrado: remove devuelve el valor anterior o null si no existía asociación. Un método booleano informa si eliminó una entidad no nula.',
'Risultato della rimozione: remove restituisce il valore precedente o null se la voce mancava. Un metodo booleano indica se è stata eliminata un’entità non nulla.',
'Löschergebnis: remove liefert den bisherigen Wert oder null, wenn kein Eintrag existierte. Eine boolesche Methode meldet, ob eine Nicht-null-Entität gelöscht wurde.',
'Resultado da exclusão: remove retorna o valor anterior ou null se não havia associação. Um método booleano indica se uma entidade não nula foi excluída.'
],main('Store<String, Integer> repo = new Store<>();\nrepo.save(1, "Pen");\nSystem.out.println(repo.delete(1));\nSystem.out.println(repo.delete(1));','true\nfalse','static class Store<T, ID> {\n    private final Map<ID, T> data = new HashMap<>();\n    void save(ID id, T value) { data.put(id, Objects.requireNonNull(value)); }\n    boolean delete(ID id) { return data.remove(id) != null; }\n}',util)),
card([
'Bounded generics: T extends Identifiable<ID> promises that each stored entity exposes its own ID. The repository can derive the key from the object, avoiding mismatches between supplied ID and entity ID.',
'Génériques bornés : T extends Identifiable<ID> garantit que chaque entité expose son ID. Le dépôt déduit la clé de l’objet, évitant une incohérence entre ID fourni et ID de l’entité.',
'Genéricos acotados: T extends Identifiable<ID> garantiza que cada entidad expone su ID. El repositorio deriva la clave del objeto y evita discrepancias entre ID indicado e ID de entidad.',
'Generici vincolati: T extends Identifiable<ID> garantisce che ogni entità esponga il suo ID. Il repository ricava la chiave dall’oggetto, evitando incongruenze tra ID fornito e ID dell’entità.',
'Beschränkte Generics: T extends Identifiable<ID> garantiert, dass jede Entität ihre ID zugänglich macht. Das Repository leitet den Schlüssel aus dem Objekt ab und vermeidet widersprüchliche IDs.',
'Genéricos limitados: T extends Identifiable<ID> garante que cada entidade exponha seu ID. O repositório deriva a chave do objeto, evitando divergência entre ID recebido e ID da entidade.'
],main('Store<Product, Long> repo = new Store<>();\nrepo.save(new Product(7L, "Chair"));\nSystem.out.println(repo.find(7L).name());','Chair','interface Identifiable<ID> { ID id(); }\nrecord Product(Long id, String name) implements Identifiable<Long> {}\nstatic class Store<T extends Identifiable<ID>, ID> {\n    private final Map<ID, T> data = new HashMap<>();\n    void save(T value) { data.put(value.id(), value); }\n    T find(ID id) { return data.get(id); }\n}',util)),
card([
'In-memory lifecycle: two repository instances have independent maps. This is suitable for practicing CRUD, but restarting the application loses its data; persistent storage is a separate concern.',
'Cycle de vie en mémoire : deux dépôts ont des maps indépendantes. C’est adapté à la pratique CRUD, mais un redémarrage perd les données ; le stockage persistant est un autre sujet.',
'Ciclo de vida en memoria: dos repositorios tienen maps independientes. Sirve para practicar CRUD, pero reiniciar la aplicación pierde los datos; la persistencia es otro asunto.',
'Ciclo di vita in memoria: due repository hanno map indipendenti. È adatto per esercitare CRUD, ma riavviare l’applicazione perde i dati; la persistenza è un altro aspetto.',
'Lebenszyklus im Speicher: Zwei Repository-Instanzen besitzen unabhängige Maps. Das eignet sich für CRUD-Übungen, aber ein Neustart verliert die Daten; Persistenz ist eine separate Aufgabe.',
'Ciclo de vida em memória: duas instâncias possuem maps independentes. Isso serve para praticar CRUD, mas reiniciar a aplicação perde os dados; persistência é outra preocupação.'
],main('Store<String, Integer> first = new Store<>();\nStore<String, Integer> second = new Store<>();\nfirst.save(1, "Pen");\nSystem.out.println(first.find(1));\nSystem.out.println(second.find(1));','Pen\nnull','static class Store<T, ID> {\n    private final Map<ID, T> data = new HashMap<>();\n    void save(ID id, T value) { data.put(id, value); }\n    T find(ID id) { return data.get(id); }\n}',util)),
],
'jp-stream-map': [
card([
'Pipeline: stream() obtains a stream over the list elements; it is not a new list. forEach is a terminal operation that consumes this sequential stream, printing Alex then Maya.',
'Pipeline : stream() obtient un flux des éléments de la liste, pas une nouvelle liste. forEach est une opération terminale qui consomme ce flux séquentiel et affiche Alex puis Maya.',
'Tubería: stream() obtiene un flujo sobre los elementos, no una lista nueva. forEach es terminal y consume este flujo secuencial mostrando Alex y Maya.',
'Pipeline: stream() ottiene un flusso degli elementi, non una nuova lista. forEach è terminale e consuma questo flusso sequenziale stampando Alex poi Maya.',
'Pipeline: stream() liefert einen Stream über die Listenelemente, keine neue Liste. forEach ist terminal und verbraucht den sequenziellen Stream mit Ausgabe Alex, dann Maya.',
'Pipeline: stream() obtém um fluxo dos elementos, não uma lista nova. forEach é terminal e consome este fluxo sequencial exibindo Alex e depois Maya.'
],0),
card([
'Transform with map: map receives a function producing one result per original element. String::toUpperCase refers to a method on each string; the original list remains unchanged.',
'Transformer avec map : map reçoit une fonction produisant un résultat par élément initial. String::toUpperCase référence une méthode de chaque chaîne ; la liste initiale reste intacte.',
'Transformar con map: map recibe una función que produce un resultado por elemento original. String::toUpperCase referencia un método de cada cadena; la lista original no cambia.',
'Trasformare con map: map riceve una funzione che produce un risultato per elemento originale. String::toUpperCase riferisce un metodo di ciascuna stringa; la lista originale resta invariata.',
'Mit map transformieren: map nimmt eine Funktion für ein Ergebnis je Ausgangselement. String::toUpperCase verweist auf eine Methode jedes Strings; die ursprüngliche Liste bleibt unverändert.',
'Transformar com map: map recebe uma função que produz um resultado por elemento original. String::toUpperCase referencia método de cada string; a lista original não muda.'
],1),
card([
'Join values: collect with Collectors.joining(", ") combines strings into one String with the requested separator. No separator appears after the last item, unlike a naive printing loop.',
'Joindre les valeurs : collect avec Collectors.joining(", ") combine les chaînes en une String avec le séparateur demandé. Aucun séparateur ne suit le dernier élément, contrairement à une boucle naïve.',
'Unir valores: collect con Collectors.joining(", ") combina cadenas en un String con el separador indicado. No hay separador al final, a diferencia de un bucle ingenuo.',
'Unire valori: collect con Collectors.joining(", ") combina le stringhe in una String con il separatore richiesto. Non aggiunge un separatore finale, a differenza di un ciclo ingenuo.',
'Werte verbinden: collect mit Collectors.joining(", ") verbindet Strings mit dem angegebenen Trennzeichen zu einem String. Nach dem letzten Element folgt kein Trennzeichen.',
'Juntar valores: collect com Collectors.joining(", ") combina strings em uma String com o separador informado. Não há separador após o último item, ao contrário de um laço ingênuo.'
],2),
card([
'Lambda form: a lambda is an inline function. name -> name.toUpperCase(Locale.ROOT) performs the same kind of transformation as a method reference, with a fixed locale for predictable case conversion.',
'Forme lambda : une lambda est une fonction en ligne. name -> name.toUpperCase(Locale.ROOT) transforme comme une référence de méthode, avec une locale fixe pour une casse prévisible.',
'Forma lambda: una lambda es una función en línea. name -> name.toUpperCase(Locale.ROOT) transforma como una referencia de método, con configuración regional fija.',
'Forma lambda: una lambda è una funzione in linea. name -> name.toUpperCase(Locale.ROOT) trasforma come un riferimento a metodo, con locale fisso per la conversione prevedibile.',
'Lambda-Form: Ein Lambda ist eine Inline-Funktion. name -> name.toUpperCase(Locale.ROOT) transformiert wie eine Methodenreferenz, mit festem Locale für vorhersehbare Großschreibung.',
'Forma lambda: lambda é uma função em linha. name -> name.toUpperCase(Locale.ROOT) transforma como uma referência de método, com locale fixo para conversão previsível.'
],main('List<String> names = List.of("ana", "bob");\nList<String> upper = names.stream().map(name -> name.toUpperCase(Locale.ROOT)).toList();\nSystem.out.println(upper);','[ANA, BOB]','',util)),
card([
'Change the type: map can transform String values into Integer values, for example by extracting lengths. The output type of the lambda determines the new stream type.',
'Changer de type : map peut convertir les String en Integer, par exemple en extrayant les longueurs. Le type de retour de la lambda détermine le nouveau type de flux.',
'Cambiar el tipo: map puede transformar String en Integer, por ejemplo al extraer longitudes. El tipo de salida de la lambda determina el tipo del nuevo flujo.',
'Cambiare tipo: map può trasformare String in Integer, per esempio estraendo le lunghezze. Il tipo restituito dalla lambda determina il nuovo tipo di flusso.',
'Typ wechseln: map kann String in Integer transformieren, etwa durch Extrahieren der Länge. Der Rückgabetyp des Lambdas bestimmt den neuen Stream-Typ.',
'Mudar o tipo: map pode transformar String em Integer, por exemplo extraindo comprimentos. O tipo de saída da lambda determina o tipo do novo fluxo.'
],main('List<Integer> lengths = List.of("Java", "SQL").stream().map(String::length).toList();\nSystem.out.println(lengths);','[4, 3]','',util)),
card([
'Extract object properties: Product::name converts a stream of Product objects into a stream of names. This creates the values needed for a UI or report without exposing every product field.',
'Extraire des propriétés : Product::name transforme un flux de Product en flux de noms. On obtient les valeurs nécessaires à une interface ou un rapport sans exposer tous les champs.',
'Extraer propiedades: Product::name transforma un flujo de Product en flujo de nombres. Así se obtienen los valores para una interfaz o informe sin exponer todos los campos.',
'Estrarre proprietà: Product::name trasforma un flusso di Product in un flusso di nomi. Ottieni i valori per un’interfaccia o report senza esporre tutti i campi.',
'Eigenschaften extrahieren: Product::name wandelt einen Product-Stream in einen Namensstream um. So entstehen Werte für UI oder Berichte, ohne alle Produktfelder offenzulegen.',
'Extrair propriedades: Product::name transforma um fluxo de Product em fluxo de nomes. Isso gera valores para interface ou relatório sem expor todos os campos.'
],main('List<Product> products = List.of(new Product("Mouse", "Tech"), new Product("Desk", "Furniture"));\nSystem.out.println(products.stream().map(Product::name).toList());','[Mouse, Desk]','record Product(String name, String category) {}',util)),
card([
'Several transformations: chain map operations when each step handles a separate concern. Trim whitespace, then uppercase the cleaned value; each step receives the result of the previous one.',
'Plusieurs transformations : enchaînez map quand chaque étape répond à un besoin distinct. Supprimez les espaces puis passez en majuscules ; chaque étape reçoit le résultat précédent.',
'Varias transformaciones: encadena map cuando cada etapa tiene un propósito distinto. Recorta espacios y pasa a mayúsculas; cada etapa recibe el resultado de la anterior.',
'Più trasformazioni: concatena map quando ogni fase ha uno scopo diverso. Rimuovi gli spazi e converti in maiuscolo; ogni fase riceve il risultato precedente.',
'Mehrere Transformationen: Verkette map, wenn jeder Schritt eine eigene Aufgabe hat. Entferne Leerzeichen, dann Großschreibung; jeder Schritt erhält das vorherige Ergebnis.',
'Várias transformações: encadeie map quando cada etapa cuida de algo distinto. Remova espaços e converta para maiúsculas; cada etapa recebe o resultado anterior.'
],main('List<String> raw = List.of("  java ", " sql ");\nList<String> clean = raw.stream().map(String::trim).map(s -> s.toUpperCase(Locale.ROOT)).toList();\nSystem.out.println(clean);','[JAVA, SQL]','',util)),
card([
'Filter before mapping: filter chooses which original elements continue; map transforms the survivors. This pipeline selects Tech products before extracting their names.',
'Filtrer avant de transformer : filter choisit les éléments initiaux qui continuent, map transforme les survivants. On sélectionne les produits Tech avant d’extraire leur nom.',
'Filtrar antes de mapear: filter elige los elementos originales que continúan; map transforma los restantes. Se seleccionan productos Tech antes de extraer nombres.',
'Filtrare prima di map: filter sceglie quali elementi originali proseguono; map trasforma quelli rimasti. Selezioniamo prodotti Tech prima di estrarre i nomi.',
'Vor map filtern: filter wählt die Ausgangselemente, die weiterlaufen, map transformiert die verbleibenden. Tech-Produkte werden vor der Namensextraktion gewählt.',
'Filtrar antes de mapear: filter seleciona os elementos originais que continuam; map transforma os restantes. Selecionamos produtos Tech antes de extrair nomes.'
],main('List<Product> products = List.of(new Product("Mouse", "Tech"), new Product("Desk", "Furniture"));\nList<String> names = products.stream().filter(p -> p.category().equals("Tech")).map(Product::name).toList();\nSystem.out.println(names);','[Mouse]','record Product(String name, String category) {}',util)),
card([
'Original versus result: map creates transformed values in a pipeline rather than updating the source list. Print both lists to observe that only the collected result contains uppercase names.',
'Original et résultat : map produit des valeurs transformées dans un flux sans mettre à jour la liste source. Affichez les deux listes pour constater que seul le résultat est en majuscules.',
'Original y resultado: map produce valores transformados en un flujo sin actualizar la lista fuente. Muestra las dos listas para observar que solo el resultado está en mayúsculas.',
'Originale e risultato: map produce valori trasformati in un flusso senza aggiornare la lista sorgente. Stampa entrambe le liste per vedere che solo il risultato è maiuscolo.',
'Original und Ergebnis: map erzeugt transformierte Werte im Stream, ohne die Quellliste zu aktualisieren. Gib beide Listen aus; nur das Ergebnis enthält Großschreibung.',
'Original e resultado: map gera valores transformados no fluxo sem atualizar a lista de origem. Exiba ambas para observar que apenas o resultado contém maiúsculas.'
],main('List<String> original = List.of("ana", "bob");\nList<String> converted = original.stream().map(s -> s.toUpperCase(Locale.ROOT)).toList();\nSystem.out.println(original);\nSystem.out.println(converted);','[ana, bob]\n[ANA, BOB]','',util)),
card([
'Lazy intermediate operation: map describes the transformation but normally does not execute until a terminal operation requests elements. Here the first line prints before any transformation runs.',
'Opération intermédiaire paresseuse : map décrit la transformation mais ne s’exécute normalement qu’à la demande d’une opération terminale. La première ligne s’affiche avant toute transformation.',
'Operación intermedia perezosa: map describe la transformación pero normalmente no se ejecuta hasta que una operación terminal pide elementos. La primera línea aparece antes de transformar.',
'Operazione intermedia lazy: map descrive la trasformazione ma normalmente non viene eseguita finché un’operazione terminale non chiede elementi. La prima riga appare prima della trasformazione.',
'Verzögerte Zwischenoperation: map beschreibt die Transformation, führt sie normalerweise erst bei Anforderung durch eine Terminaloperation aus. Die erste Zeile erscheint vor jeder Transformation.',
'Operação intermediária preguiçosa: map descreve a transformação, mas normalmente só executa quando uma operação terminal solicita elementos. A primeira linha aparece antes da transformação.'
],main('var pipeline = List.of("java").stream().map(s -> {\n    System.out.println("Transforming " + s);\n    return s.toUpperCase(Locale.ROOT);\n});\nSystem.out.println("Pipeline ready");\nSystem.out.println(pipeline.toList());','Pipeline ready\nTransforming java\n[JAVA]','',util)),
card([
'Control joined format: joining accepts a delimiter, prefix, and suffix. Use it to present an array-like label without leaving an extra comma at the end.',
'Contrôler le format : joining reçoit un séparateur, un préfixe et un suffixe. Utilisez-le pour présenter une étiquette de type tableau sans virgule finale.',
'Controlar el formato: joining admite separador, prefijo y sufijo. Úsalo para presentar una etiqueta como arreglo sin coma final.',
'Controllare il formato: joining accetta delimitatore, prefisso e suffisso. Usalo per mostrare un’etichetta simile a un array senza virgola finale.',
'Verbindungsformat: joining nimmt Trennzeichen, Präfix und Suffix an. So lässt sich eine arrayähnliche Beschriftung ohne abschließendes Komma erstellen.',
'Controlar formato: joining aceita delimitador, prefixo e sufixo. Use para exibir um rótulo semelhante a array sem vírgula final.'
],main('String names = List.of("Java", "SQL").stream().collect(Collectors.joining(" | ", "[", "]"));\nSystem.out.println(names);','[Java | SQL]','',streams)),
card([
'Collect a mutable list: Stream.toList returns an unmodifiable list. If later code must add items, collect explicitly into ArrayList with Collectors.toCollection.',
'Collecter une liste modifiable : Stream.toList renvoie une liste non modifiable. Si le code doit ajouter des éléments ensuite, collectez explicitement dans ArrayList avec Collectors.toCollection.',
'Recoger lista mutable: Stream.toList devuelve una lista no modificable. Si luego debes agregar elementos, recoge explícitamente en ArrayList mediante Collectors.toCollection.',
'Raccogliere una lista modificabile: Stream.toList restituisce una lista non modificabile. Per aggiunte successive raccogli esplicitamente in ArrayList con Collectors.toCollection.',
'Veränderbare Liste sammeln: Stream.toList liefert eine unveränderbare Liste. Wenn später Elemente hinzukommen sollen, sammle explizit in ArrayList mit Collectors.toCollection.',
'Coletar lista mutável: Stream.toList retorna lista não modificável. Se o código posterior precisar adicionar itens, colete explicitamente em ArrayList com Collectors.toCollection.'
],main('List<String> names = List.of("java", "sql").stream().map(s -> s.toUpperCase(Locale.ROOT)).collect(Collectors.toCollection(ArrayList::new));\nnames.add("GIT");\nSystem.out.println(names);','[JAVA, SQL, GIT]','',streams)),
],
'jp-stream-sum': [
card([
'Filter first: filter takes a condition and keeps only elements for which it is true. Quantities greater than zero remain in the pipeline, so the example prints 2 and 5, not 0.',
'Filtrer d’abord : filter reçoit une condition et conserve seulement les éléments pour lesquels elle est vraie. Les quantités positives restent dans le flux ; on affiche 2 et 5, pas 0.',
'Filtrar primero: filter recibe una condición y conserva solo los elementos para los que es verdadera. Quedan cantidades positivas; muestra 2 y 5, no 0.',
'Filtrare prima: filter riceve una condizione e conserva solo gli elementi per cui è vera. Rimangono quantità positive; stampa 2 e 5, non 0.',
'Zuerst filtern: filter nimmt eine Bedingung und behält nur Elemente, für die sie wahr ist. Positive Mengen bleiben im Stream; ausgegeben werden 2 und 5, nicht 0.',
'Filtrar primeiro: filter recebe uma condição e mantém só elementos para os quais é verdadeira. Quantidades positivas continuam; exibe 2 e 5, não 0.'
],0),
card([
'From boxed numbers to primitive stream: mapToDouble extracts double values from the Double objects. The resulting DoubleStream offers numeric operations such as sum that a plain Stream<Double> does not provide directly.',
'Des nombres objets au flux primitif : mapToDouble extrait les double des objets Double. Le DoubleStream obtenu propose des opérations comme sum, absentes directement de Stream<Double>.',
'De números envoltorio al flujo primitivo: mapToDouble extrae double de objetos Double. El DoubleStream resultante ofrece sum, no disponible directamente en Stream<Double>.',
'Dai numeri wrapper al flusso primitivo: mapToDouble estrae double dagli oggetti Double. Il DoubleStream risultante offre sum, non disponibile direttamente in Stream<Double>.',
'Von Wrapper-Zahlen zum primitiven Stream: mapToDouble extrahiert double aus Double-Objekten. Der DoubleStream bietet sum, anders als direkt auf Stream<Double>.',
'De wrappers numéricos a fluxo primitivo: mapToDouble extrai double dos objetos Double. O DoubleStream resultante oferece sum, indisponível diretamente em Stream<Double>.'
],1),
card([
'Terminal operations: sum consumes the numeric stream to add all values; average consumes it to calculate the arithmetic mean. Open a fresh stream for each operation, and choose a fallback for an empty average.',
'Opérations terminales : sum consomme le flux numérique pour additionner les valeurs ; average calcule la moyenne arithmétique. Créez un flux neuf pour chaque opération et prévoyez une moyenne vide.',
'Operaciones terminales: sum consume el flujo numérico para sumar valores; average calcula la media aritmética. Crea un flujo nuevo por operación y decide qué hacer con una media vacía.',
'Operazioni terminali: sum consuma il flusso numerico per sommare i valori; average calcola la media aritmetica. Crea un flusso nuovo per ogni operazione e gestisci la media vuota.',
'Terminaloperationen: sum verbraucht den Zahlenstream zur Addition, average berechnet den Mittelwert. Erzeuge für jede Operation einen neuen Stream und behandle einen leeren Mittelwert.',
'Operações terminais: sum consome o fluxo numérico somando valores; average calcula média aritmética. Abra novo fluxo por operação e defina tratamento para média vazia.'
],2),
card([
'Integer quantities: mapToInt creates an IntStream and sum adds its int values. This is appropriate for modest counts; use mapToLong and long when totals may exceed the int range.',
'Quantités entières : mapToInt crée un IntStream et sum additionne ses int. C’est adapté aux petits comptages ; utilisez mapToLong et long si le total peut dépasser int.',
'Cantidades enteras: mapToInt crea IntStream y sum añade sus int. Sirve para conteos modestos; usa mapToLong y long si el total puede superar int.',
'Quantità intere: mapToInt crea IntStream e sum somma gli int. Va bene per conteggi modesti; usa mapToLong e long se il totale può superare int.',
'Ganzzahlige Mengen: mapToInt erzeugt einen IntStream, sum addiert dessen int-Werte. Das passt für kleine Mengen; mapToLong und long bei möglicher Überschreitung von int.',
'Quantidades inteiras: mapToInt cria IntStream e sum soma seus int. Adequado para contagens modestas; use mapToLong e long quando o total puder exceder int.'
],main('List<Integer> quantities = List.of(3, 7, 2);\nint total = quantities.stream().mapToInt(Integer::intValue).sum();\nSystem.out.println(total);','12','',util)),
card([
'Fractional values: casting each price to int truncates its fractional part before addition. Compare that incorrect total with mapToDouble, which preserves the fractional values.',
'Valeurs fractionnaires : convertir chaque prix en int tronque sa partie fractionnaire avant addition. Comparez ce total erroné à mapToDouble, qui préserve les fractions.',
'Valores fraccionarios: convertir cada precio a int trunca su parte decimal antes de sumar. Compara ese total incorrecto con mapToDouble, que conserva las fracciones.',
'Valori frazionari: convertire ogni prezzo in int tronca la frazione prima della somma. Confronta il totale errato con mapToDouble, che conserva le frazioni.',
'Bruchwerte: Die Umwandlung jedes Preises in int schneidet Nachkommastellen vor der Addition ab. Vergleiche die falsche Summe mit mapToDouble, das Bruchteile beibehält.',
'Valores fracionários: converter cada preço para int trunca a fração antes de somar. Compare o total incorreto com mapToDouble, que mantém as frações.'
],main('List<Double> prices = List.of(1.5, 2.75);\nSystem.out.println(prices.stream().mapToInt(Double::intValue).sum());\nSystem.out.println(prices.stream().mapToDouble(Double::doubleValue).sum());','3\n4.25','',util)),
card([
'Sum a record property: mapToInt or mapToDouble can extract numeric fields from domain objects. Here the stock total comes from each Product quantity rather than the number of Product objects.',
'Sommer une propriété : mapToInt ou mapToDouble extrait un champ numérique des objets métier. Le stock total découle des quantités de Product et non du nombre d’objets.',
'Sumar una propiedad: mapToInt o mapToDouble extrae campos numéricos de objetos de dominio. El stock total usa las cantidades de Product y no la cantidad de objetos.',
'Sommare una proprietà: mapToInt o mapToDouble estrae campi numerici da oggetti di dominio. Lo stock totale usa le quantità di Product, non il numero di oggetti.',
'Eigenschaft summieren: mapToInt oder mapToDouble extrahiert numerische Felder aus Domänenobjekten. Der Lagerbestand ergibt sich aus Product-Mengen, nicht aus der Anzahl der Objekte.',
'Somar uma propriedade: mapToInt ou mapToDouble extrai campos numéricos de objetos de domínio. O estoque total vem das quantidades de Product, não do número de objetos.'
],main('List<Product> products = List.of(new Product("Mouse", 4), new Product("Pen", 10));\nSystem.out.println(products.stream().mapToInt(Product::quantity).sum());','14','record Product(String name, int quantity) {}',util)),
card([
'Count versus sum: count returns a long with the number of matching elements, whereas sum adds their actual numeric values. Two positive quantities add up to seven.',
'Compter ou sommer : count renvoie un long avec le nombre d’éléments correspondants, sum additionne leurs valeurs. Deux quantités positives totalisent sept.',
'Contar frente a sumar: count devuelve long con el número de elementos coincidentes; sum añade sus valores reales. Dos cantidades positivas suman siete.',
'Contare o sommare: count restituisce long con il numero di elementi corrispondenti, sum somma i valori. Due quantità positive totalizzano sette.',
'Zählen oder addieren: count liefert long mit der Anzahl passender Elemente, sum addiert deren Werte. Zwei positive Mengen ergeben zusammen sieben.',
'Contar versus somar: count retorna long com a quantidade de elementos correspondentes; sum soma seus valores reais. Duas quantidades positivas somam sete.'
],main('List<Integer> quantities = List.of(0, 2, 5);\nSystem.out.println(quantities.stream().filter(n -> n > 0).count());\nSystem.out.println(quantities.stream().filter(n -> n > 0).mapToInt(Integer::intValue).sum());','2\n7','',util)),
card([
'Empty results: sum returns zero for an empty numerical stream, but average returns OptionalDouble.empty because there is no mean. Choose a fallback deliberately; zero is not an observed measurement.',
'Résultats vides : sum renvoie zéro pour un flux numérique vide ; average renvoie OptionalDouble.empty car aucune moyenne n’existe. Choisissez le défaut délibérément : zéro n’est pas une mesure observée.',
'Resultados vacíos: sum devuelve cero para flujo numérico vacío; average devuelve OptionalDouble.empty porque no hay media. Elige el valor alternativo conscientemente; cero no es una medida observada.',
'Risultati vuoti: sum restituisce zero per un flusso numerico vuoto; average restituisce OptionalDouble.empty perché la media non esiste. Scegli il valore alternativo consapevolmente.',
'Leere Ergebnisse: sum ergibt 0 bei leerem Zahlenstream, average OptionalDouble.empty, weil kein Mittelwert existiert. Wähle einen Ersatzwert bewusst; 0 ist keine beobachtete Messung.',
'Resultados vazios: sum retorna zero para fluxo numérico vazio; average retorna OptionalDouble.empty porque não há média. Escolha o fallback conscientemente; zero não é uma medida observada.'
],main('List<Integer> noScores = List.of();\nSystem.out.println(noScores.stream().mapToInt(Integer::intValue).sum());\nSystem.out.println(noScores.stream().mapToInt(Integer::intValue).average().isPresent());','0\nfalse','',util)),
card([
'Find minimum and maximum: min and max return optional values because the stream might be empty. The example extracts the result only because the list has known values.',
'Trouver minimum et maximum : min et max renvoient des valeurs optionnelles car le flux peut être vide. Ici l’extraction est sûre puisque la liste contient des valeurs connues.',
'Encontrar mínimo y máximo: min y max devuelven valores opcionales porque el flujo podría estar vacío. Aquí se extrae el resultado porque la lista contiene valores conocidos.',
'Trovare minimo e massimo: min e max restituiscono valori opzionali poiché il flusso potrebbe essere vuoto. Qui estraiamo il risultato perché la lista ha valori noti.',
'Minimum und Maximum finden: min und max liefern optionale Werte, weil der Stream leer sein könnte. Hier wird das Ergebnis entnommen, weil bekannte Werte vorliegen.',
'Encontrar mínimo e máximo: min e max retornam valores opcionais porque o fluxo pode estar vazio. Aqui extraímos o resultado porque a lista tem valores conhecidos.'
],main('List<Integer> scores = List.of(61, 94, 75);\nSystem.out.println(scores.stream().mapToInt(Integer::intValue).min().orElseThrow());\nSystem.out.println(scores.stream().mapToInt(Integer::intValue).max().orElseThrow());','61\n94','',util)),
card([
'One pass statistics: summaryStatistics collects count, sum, minimum, maximum, and average in one terminal operation. This avoids rerunning a stream for each numeric report field.',
'Statistiques en un passage : summaryStatistics rassemble nombre, somme, minimum, maximum et moyenne en une opération terminale. Cela évite un flux distinct par statistique.',
'Estadísticas en una pasada: summaryStatistics recoge cantidad, suma, mínimo, máximo y promedio en una operación terminal. Evita ejecutar un flujo por cada dato estadístico.',
'Statistiche in un passaggio: summaryStatistics raccoglie conteggio, somma, minimo, massimo e media in un’operazione terminale. Evita un flusso separato per ogni statistica.',
'Statistik in einem Durchlauf: summaryStatistics sammelt Anzahl, Summe, Minimum, Maximum und Durchschnitt in einer Terminaloperation. Dadurch sind keine einzelnen Streams je Statistik nötig.',
'Estatísticas em uma passagem: summaryStatistics coleta contagem, soma, mínimo, máximo e média em uma operação terminal. Evita repetir um fluxo para cada campo estatístico.'
],main('IntSummaryStatistics stats = List.of(10, 20, 30).stream().mapToInt(Integer::intValue).summaryStatistics();\nSystem.out.println(stats.getCount());\nSystem.out.println(stats.getSum());\nSystem.out.println(stats.getAverage());','3\n60\n20.0','',util)),
card([
'Exact decimal money: binary floating-point values may introduce rounding artifacts. Construct BigDecimal from decimal strings and use reduce with BigDecimal::add for exact currency addition.',
'Monnaie décimale exacte : les nombres binaires à virgule flottante peuvent produire des erreurs d’arrondi. Construisez BigDecimal à partir de chaînes décimales et utilisez reduce avec BigDecimal::add pour une somme exacte.',
'Dinero decimal exacto: los valores binarios en coma flotante pueden introducir redondeos. Construye BigDecimal desde cadenas decimales y usa reduce con BigDecimal::add para suma exacta.',
'Denaro decimale esatto: i valori binari in virgola mobile possono introdurre arrotondamenti. Crea BigDecimal da stringhe decimali e usa reduce con BigDecimal::add per somma esatta.',
'Exaktes Dezimalgeld: Binäre Gleitkommawerte können Rundungsartefakte verursachen. Konstruiere BigDecimal aus Dezimalstrings und verwende reduce mit BigDecimal::add zur exakten Addition.',
'Dinheiro decimal exato: valores binários em ponto flutuante podem introduzir arredondamentos. Crie BigDecimal de strings decimais e use reduce com BigDecimal::add para soma exata.'
],main('List<BigDecimal> prices = List.of(new BigDecimal("0.10"), new BigDecimal("0.20"));\nBigDecimal total = prices.stream().reduce(BigDecimal.ZERO, BigDecimal::add);\nSystem.out.println(total.toPlainString());','0.30','',util+'\nimport java.math.BigDecimal;')),
card([
'Business rule: aggregate only items that satisfy a condition. Filter active products before multiplying quantity by unit price in integer cents, then sum the resulting amounts using long.',
'Règle métier : agrégez seulement les éléments qui satisfont une condition. Filtrez les produits actifs avant de multiplier quantité par prix unitaire en centimes, puis somme en long.',
'Regla de negocio: agrega solo elementos que cumplen una condición. Filtra productos activos antes de multiplicar cantidad por precio unitario en centavos y suma en long.',
'Regola di dominio: aggrega solo elementi che soddisfano una condizione. Filtra prodotti attivi prima di moltiplicare quantità per prezzo unitario in centesimi e somma in long.',
'Geschäftsregel: Aggregiere nur Elemente, die die Bedingung erfüllen. Filtere aktive Produkte, multipliziere Menge mit Einzelpreis in Cent und summiere in long.',
'Regra de negócio: agregue apenas elementos que satisfazem uma condição. Filtre produtos ativos antes de multiplicar quantidade por preço unitário em centavos e some em long.'
],main('List<Item> items = List.of(new Item(2, 150, true), new Item(1, 500, false), new Item(3, 200, true));\nlong cents = items.stream().filter(Item::active).mapToLong(i -> (long) i.quantity() * i.unitCents()).sum();\nSystem.out.println(cents);','900','record Item(int quantity, int unitCents, boolean active) {}',util)),
],
'jp-grouping': [
card([
'Classifier: groupingBy accepts a function producing the group key for each element. String::length sends Alex and Maya to key 4 and Sam to key 3.',
'Classification : groupingBy reçoit une fonction produisant la clé de groupe pour chaque élément. String::length place Alex et Maya sous la clé 4 et Sam sous 3.',
'Clasificador: groupingBy recibe una función que produce la clave de grupo para cada elemento. String::length lleva Alex y Maya a la clave 4 y Sam a 3.',
'Classificatore: groupingBy riceve una funzione che produce la chiave di gruppo per ogni elemento. String::length colloca Alex e Maya nella chiave 4 e Sam nella 3.',
'Klassifikator: groupingBy erhält eine Funktion, die pro Element den Gruppenschlüssel erzeugt. String::length ordnet Alex und Maya Schlüssel 4, Sam Schlüssel 3 zu.',
'Classificador: groupingBy recebe uma função que produz a chave do grupo por elemento. String::length envia Alex e Maya à chave 4 e Sam à chave 3.'
],0),
card([
'Read the resulting types: Map<Integer, List<String>> maps each length to a list of all original matching names. get(4) returns that list, not one name or the count.',
'Lire les types obtenus : Map<Integer, List<String>> associe chaque longueur à la liste des noms correspondants. get(4) renvoie cette liste, pas un nom ni un nombre.',
'Leer los tipos resultantes: Map<Integer, List<String>> asocia cada longitud con una lista de nombres coincidentes. get(4) devuelve esa lista, no un nombre ni el conteo.',
'Leggere i tipi risultanti: Map<Integer, List<String>> associa ogni lunghezza alla lista dei nomi corrispondenti. get(4) restituisce la lista, non un nome o il conteggio.',
'Ergebnistypen lesen: Map<Integer, List<String>> ordnet jeder Länge eine Liste passender Namen zu. get(4) liefert diese Liste, nicht einen Namen oder die Anzahl.',
'Ler os tipos resultantes: Map<Integer, List<String>> associa cada comprimento a uma lista de nomes correspondentes. get(4) retorna a lista, não um nome nem a contagem.'
],1),
card([
'Group size: after obtaining a known group, call size() to count its elements. The order of map keys is not guaranteed, so querying key 4 directly avoids relying on that order.',
'Taille du groupe : après avoir obtenu un groupe connu, appelez size() pour compter ses éléments. L’ordre des clés n’est pas garanti ; interroger la clé 4 directement évite cette dépendance.',
'Tamaño del grupo: tras obtener un grupo conocido, usa size() para contar sus elementos. El orden de las claves no se garantiza; consultar clave 4 directamente evita depender del orden.',
'Dimensione del gruppo: dopo aver ottenuto un gruppo noto, chiama size() per contare gli elementi. L’ordine delle chiavi non è garantito; interrogare la chiave 4 evita tale dipendenza.',
'Gruppengröße: Rufe size() auf einer bekannten Gruppe auf. Die Reihenfolge der Map-Schlüssel ist nicht garantiert; direkte Abfrage von Schlüssel 4 vermeidet diese Abhängigkeit.',
'Tamanho do grupo: após obter grupo conhecido, use size() para contar elementos. A ordem das chaves não é garantida; consultar a chave 4 evita depender da ordem.'
],2),
card([
'Group domain objects: Product::category extracts the category key, while the default downstream collector keeps complete Product objects in each list. Map the selected group to names for display.',
'Grouper des objets métier : Product::category extrait la clé catégorie et le collecteur par défaut conserve les Product complets dans chaque liste. Transformez le groupe choisi en noms pour l’affichage.',
'Agrupar objetos de dominio: Product::category extrae la categoría y el colector predeterminado conserva Product completos por lista. Transforma el grupo seleccionado en nombres para mostrar.',
'Raggruppare oggetti di dominio: Product::category estrae la categoria e il collector predefinito mantiene i Product completi nelle liste. Trasforma il gruppo scelto in nomi da mostrare.',
'Domänenobjekte gruppieren: Product::category extrahiert die Kategorie; der Standard-Collector behält vollständige Product-Objekte je Liste. Transformiere die gewählte Gruppe zur Anzeige in Namen.',
'Agrupar objetos de domínio: Product::category extrai categoria, e o coletor padrão mantém Product completos por lista. Mapeie o grupo escolhido para nomes na exibição.'
],main('List<Product> products = List.of(new Product("Mouse", "Tech"), new Product("Desk", "Furniture"), new Product("Monitor", "Tech"));\nMap<String, List<Product>> groups = products.stream().collect(Collectors.groupingBy(Product::category));\nSystem.out.println(groups.get("Tech").stream().map(Product::name).toList());','[Mouse, Monitor]','record Product(String name, String category) {}',streams)),
card([
'Missing category: groupingBy creates keys only for categories encountered. getOrDefault("Office", List.of()) safely returns an empty list when no product has that category.',
'Catégorie absente : groupingBy crée des clés seulement pour les catégories rencontrées. getOrDefault("Office", List.of()) renvoie une liste vide si aucun produit n’a cette catégorie.',
'Categoría ausente: groupingBy crea claves solo para categorías encontradas. getOrDefault("Office", List.of()) devuelve lista vacía si no hay productos de esa categoría.',
'Categoria assente: groupingBy crea chiavi solo per categorie incontrate. getOrDefault("Office", List.of()) restituisce lista vuota se nessun prodotto appartiene alla categoria.',
'Fehlende Kategorie: groupingBy erstellt Schlüssel nur für vorhandene Kategorien. getOrDefault("Office", List.of()) gibt eine leere Liste zurück, wenn kein Produkt diese Kategorie hat.',
'Categoria ausente: groupingBy cria chaves apenas para categorias encontradas. getOrDefault("Office", List.of()) retorna lista vazia quando nenhum produto tem essa categoria.'
],main('List<Product> products = List.of(new Product("Mouse", "Tech"));\nMap<String, List<Product>> groups = products.stream().collect(Collectors.groupingBy(Product::category));\nSystem.out.println(groups.getOrDefault("Office", List.of()).size());','0','record Product(String name, String category) {}',streams)),
card([
'Counting downstream: instead of retaining every object, use Collectors.counting() to count each group directly. The result is Map<String, Long>, convenient for totals by category.',
'Comptage en aval : plutôt que conserver chaque objet, utilisez Collectors.counting() pour compter directement chaque groupe. Le résultat Map<String, Long> convient aux totaux par catégorie.',
'Conteo posterior: en vez de retener cada objeto, usa Collectors.counting() para contar directamente cada grupo. El resultado Map<String, Long> sirve para totales por categoría.',
'Conteggio downstream: invece di conservare ogni oggetto, usa Collectors.counting() per contare ogni gruppo direttamente. Map<String, Long> è utile per totali per categoria.',
'Downstream zählen: Statt jedes Objekt zu behalten, nutze Collectors.counting() zur direkten Anzahl je Gruppe. Map<String, Long> eignet sich für Kategorieanzahlen.',
'Contagem downstream: em vez de guardar cada objeto, use Collectors.counting() para contar cada grupo diretamente. O resultado Map<String, Long> serve para totais por categoria.'
],main('List<String> categories = List.of("Tech", "Office", "Tech");\nMap<String, Long> counts = categories.stream().collect(Collectors.groupingBy(s -> s, TreeMap::new, Collectors.counting()));\nSystem.out.println(counts);','{Office=1, Tech=2}','',streams)),
card([
'Choose map ordering: the three-argument groupingBy overload accepts a map supplier and a downstream collector. TreeMap::new creates sorted category keys, while Collectors.toList keeps the elements of each group.',
'Choisir l’ordre : la surcharge groupingBy à trois arguments reçoit un fournisseur de map et un collecteur en aval. TreeMap::new trie les clés, Collectors.toList conserve les éléments.',
'Elegir el orden: groupingBy de tres argumentos recibe proveedor de map y colector posterior. TreeMap::new ordena claves, Collectors.toList conserva elementos de cada grupo.',
'Scegliere l’ordine: groupingBy a tre argomenti riceve fornitore della map e collector downstream. TreeMap::new ordina le chiavi, Collectors.toList mantiene gli elementi.',
'Reihenfolge wählen: groupingBy mit drei Argumenten nimmt einen Map-Supplier und Downstream-Collector. TreeMap::new sortiert Schlüssel, Collectors.toList behält Elemente je Gruppe.',
'Escolher ordem: groupingBy de três argumentos recebe fornecedor da map e coletor downstream. TreeMap::new ordena chaves, Collectors.toList mantém elementos do grupo.'
],main('List<Product> products = List.of(new Product("Mouse", "Tech"), new Product("Desk", "Furniture"));\nMap<String, List<Product>> groups = products.stream().collect(Collectors.groupingBy(Product::category, TreeMap::new, Collectors.toList()));\nSystem.out.println(groups.keySet());','[Furniture, Tech]','record Product(String name, String category) {}',streams)),
card([
'Map inside each group: Collectors.mapping substitutes each Product with its name during collection. The result stores lists of names rather than collections of complete objects.',
'Transformer dans chaque groupe : Collectors.mapping substitue le nom à chaque Product durant la collecte. Le résultat contient des listes de noms au lieu d’objets complets.',
'Mapear dentro de cada grupo: Collectors.mapping sustituye cada Product por su nombre durante la recolección. El resultado contiene listas de nombres en lugar de objetos completos.',
'Trasformare in ogni gruppo: Collectors.mapping sostituisce ciascun Product con il nome durante la raccolta. Il risultato contiene liste di nomi invece di oggetti completi.',
'Innerhalb jeder Gruppe transformieren: Collectors.mapping ersetzt jedes Product beim Sammeln durch seinen Namen. Das Ergebnis enthält Namenslisten statt vollständiger Objekte.',
'Mapear dentro de cada grupo: Collectors.mapping substitui cada Product pelo nome durante a coleta. O resultado contém listas de nomes em vez de objetos completos.'
],main('List<Product> products = List.of(new Product("Mouse", "Tech"), new Product("Monitor", "Tech"), new Product("Desk", "Furniture"));\nMap<String, List<String>> names = products.stream().collect(Collectors.groupingBy(Product::category, TreeMap::new, Collectors.mapping(Product::name, Collectors.toList())));\nSystem.out.println(names);','{Furniture=[Desk], Tech=[Mouse, Monitor]}','record Product(String name, String category) {}',streams)),
card([
'Sum within groups: Collectors.summingInt extracts a quantity and sums it for each category. This yields inventory totals without a second manual loop.',
'Sommer par groupe : Collectors.summingInt extrait une quantité et la somme pour chaque catégorie. On obtient les totaux du stock sans deuxième boucle manuelle.',
'Sumar por grupos: Collectors.summingInt extrae cantidad y la suma para cada categoría. Se obtienen totales de inventario sin segundo bucle manual.',
'Sommare per gruppi: Collectors.summingInt estrae quantità e la somma per ogni categoria. Ottieni totali di magazzino senza secondo ciclo manuale.',
'Je Gruppe summieren: Collectors.summingInt extrahiert Mengen und addiert sie pro Kategorie. So entstehen Lagerbestandssummen ohne zweite manuelle Schleife.',
'Somar por grupos: Collectors.summingInt extrai quantidade e soma por categoria. Isso gera totais de estoque sem segundo laço manual.'
],main('List<Stock> stock = List.of(new Stock("Tech", 3), new Stock("Office", 5), new Stock("Tech", 4));\nMap<String, Integer> totals = stock.stream().collect(Collectors.groupingBy(Stock::category, TreeMap::new, Collectors.summingInt(Stock::quantity)));\nSystem.out.println(totals);','{Office=5, Tech=7}','record Stock(String category, int quantity) {}',streams)),
card([
'Normalize keys: to group names regardless of uppercase and lowercase, transform the category in the classifier. Locale.ROOT provides a predictable language-neutral mapping; use a consistent policy for stored data.',
'Normaliser les clés : pour grouper indépendamment de la casse, transformez la catégorie dans le classificateur. Locale.ROOT fournit une transformation neutre ; adoptez une politique cohérente.',
'Normalizar claves: para agrupar sin distinguir mayúsculas, transforma la categoría en el clasificador. Locale.ROOT ofrece transformación neutral; usa una política coherente en datos almacenados.',
'Normalizzare chiavi: per raggruppare ignorando maiuscole, trasforma la categoria nel classificatore. Locale.ROOT rende la trasformazione neutra; usa una regola coerente per i dati.',
'Schlüssel normalisieren: Um unabhängig von Großschreibung zu gruppieren, transformiere die Kategorie im Klassifikator. Locale.ROOT ist sprachneutral; nutze eine einheitliche Datenregel.',
'Normalizar chaves: para agrupar sem distinguir maiúsculas, transforme a categoria no classificador. Locale.ROOT oferece transformação neutra; use política consistente para os dados.'
],main('List<String> categories = List.of("Tech", "TECH", "Office");\nMap<String, Long> counts = categories.stream().collect(Collectors.groupingBy(s -> s.toLowerCase(Locale.ROOT), TreeMap::new, Collectors.counting()));\nSystem.out.println(counts);','{office=1, tech=2}','',streams)),
card([
'Nested grouping: a downstream groupingBy creates a map inside each outer group. This supports reports such as category then availability; query both keys to get the wanted count.',
'Groupement imbriqué : un groupingBy en aval crée une map dans chaque groupe externe. Cela permet un rapport catégorie puis disponibilité ; interrogez les deux clés pour obtenir le nombre.',
'Agrupación anidada: groupingBy posterior crea un map dentro de cada grupo externo. Permite informes por categoría y disponibilidad; consulta ambas claves para obtener el conteo.',
'Raggruppamento annidato: un groupingBy downstream crea una map dentro ogni gruppo esterno. Consente report per categoria e disponibilità; interroga entrambe le chiavi per il conteggio.',
'Verschachtelte Gruppierung: Ein Downstream-groupingBy erzeugt eine Map je äußerer Gruppe. So entstehen Berichte Kategorie dann Verfügbarkeit; frage beide Schlüssel für die Anzahl ab.',
'Agrupamento aninhado: groupingBy downstream cria map dentro de cada grupo externo. Permite relatório por categoria e disponibilidade; consulte ambas as chaves para obter contagem.'
],main('List<Item> items = List.of(new Item("Tech", true), new Item("Tech", true), new Item("Tech", false), new Item("Office", false));\nMap<String, Map<Boolean, Long>> report = items.stream().collect(Collectors.groupingBy(Item::category, Collectors.groupingBy(Item::available, Collectors.counting())));\nSystem.out.println(report.get("Tech").get(true));','2','record Item(String category, boolean available) {}',streams)),
card([
'Partition by a boolean: partitioningBy creates groups under true and false rather than arbitrary category keys. Both keys are present even if one group is empty.',
'Partition booléenne : partitioningBy crée des groupes sous true et false plutôt que des clés arbitraires. Les deux clés existent même si un groupe est vide.',
'Particionar por booleano: partitioningBy crea grupos true y false en lugar de claves arbitrarias. Ambas claves están presentes aunque un grupo quede vacío.',
'Partizionare per booleano: partitioningBy crea gruppi true e false invece di chiavi arbitrarie. Entrambe le chiavi sono presenti anche se un gruppo è vuoto.',
'Boolesch partitionieren: partitioningBy bildet Gruppen unter true und false statt beliebiger Kategorien. Beide Schlüssel existieren, auch wenn eine Gruppe leer ist.',
'Particionar por booleano: partitioningBy cria grupos true e false em vez de chaves arbitrárias. Ambas as chaves existem mesmo se um grupo estiver vazio.'
],main('Map<Boolean, List<Integer>> groups = List.of(18, 23, 30).stream().collect(Collectors.partitioningBy(age -> age >= 18));\nSystem.out.println(groups.get(true));\nSystem.out.println(groups.get(false));','[18, 23, 30]\n[]','',streams)),
],
'jp-flatmap': [
card([
'Map retains one result per input: List::of wraps each word inside a separate list. The resulting List<List<String>> still has two levels; this is not flattening.',
'Map garde un résultat par entrée : List::of enveloppe chaque mot dans une liste distincte. Le List<List<String>> obtenu garde deux niveaux ; ce n’est pas un aplatissement.',
'Map mantiene un resultado por entrada: List::of envuelve cada palabra en una lista separada. El List<List<String>> resultante mantiene dos niveles; no es aplanar.',
'Map mantiene un risultato per input: List::of avvolge ogni parola in una lista separata. Il List<List<String>> risultante ha ancora due livelli; non è appiattimento.',
'Map behält ein Ergebnis je Eingabe: List::of verpackt jedes Wort in eine eigene Liste. Die resultierende List<List<String>> hat zwei Ebenen; sie ist nicht abgeflacht.',
'Map mantém um resultado por entrada: List::of envolve cada palavra em uma lista separada. O List<List<String>> resultante mantém dois níveis; não é achatamento.'
],0),
card([
'Flatten with flatMap: the function List::stream creates a stream from each inner list. flatMap joins the inner streams into one stream of individual words that forEach can print.',
'Aplatir avec flatMap : List::stream crée un flux pour chaque liste interne. flatMap joint ces flux en un flux de mots individuels que forEach affiche.',
'Aplanar con flatMap: List::stream crea un flujo por cada lista interior. flatMap une esos flujos en un flujo de palabras individuales que forEach puede mostrar.',
'Appiattire con flatMap: List::stream crea un flusso per ogni lista interna. flatMap unisce questi flussi in uno di parole individuali, che forEach stampa.',
'Mit flatMap abflachen: List::stream erzeugt einen Stream aus jeder inneren Liste. flatMap verbindet die inneren Streams zu einem Wortstream, den forEach ausgibt.',
'Achatar com flatMap: List::stream cria fluxo de cada lista interna. flatMap combina os fluxos internos em um fluxo de palavras individuais que forEach exibe.'
],1),
card([
'Collect the result: toList terminates the flattened pipeline and stores the individual elements in List<String>. The unmodifiable result contains Java and SQL, with no nested lists.',
'Collecter le résultat : toList termine le flux aplati et stocke les éléments individuels dans List<String>. Le résultat non modifiable contient Java et SQL sans listes imbriquées.',
'Recoger resultado: toList termina el flujo aplanado y guarda elementos individuales en List<String>. El resultado no modificable contiene Java y SQL sin listas anidadas.',
'Raccogliere il risultato: toList termina il flusso appiattito e salva elementi individuali in List<String>. Il risultato non modificabile contiene Java e SQL senza liste annidate.',
'Ergebnis sammeln: toList beendet die abgeflachte Pipeline und speichert die Einzelelemente in List<String>. Das unveränderbare Ergebnis enthält Java und SQL ohne verschachtelte Listen.',
'Coletar resultado: toList termina o fluxo achatado e armazena elementos em List<String>. O resultado não modificável contém Java e SQL sem listas aninhadas.'
],2),
card([
'Nested loops equivalent: two loops visit each row and each value. flatMap expresses the same operation as a pipeline, preserving encounter order for this ordered sequential source.',
'Équivalent en boucles : deux boucles parcourent chaque ligne et chaque valeur. flatMap exprime la même opération en flux, conservant l’ordre de rencontre de cette source séquentielle ordonnée.',
'Equivalente con bucles: dos bucles visitan cada fila y cada valor. flatMap expresa lo mismo como flujo, conservando el orden de encuentro de esta fuente secuencial ordenada.',
'Equivalente con cicli: due cicli visitano ogni riga e valore. flatMap esprime la stessa operazione in un flusso, preservando l’ordine di incontro della sorgente sequenziale ordinata.',
'Äquivalente Schleifen: Zwei Schleifen besuchen jede Zeile und jeden Wert. flatMap drückt dasselbe als Pipeline aus und behält die Begegnungsreihenfolge dieser geordneten sequenziellen Quelle.',
'Equivalente com laços: dois laços visitam cada linha e valor. flatMap expressa o mesmo em fluxo, preservando a ordem de encontro dessa fonte sequencial ordenada.'
],main('List<List<Integer>> rows = List.of(List.of(1, 2), List.of(3));\nList<Integer> manual = new ArrayList<>();\nfor (List<Integer> row : rows) {\n    for (Integer value : row) manual.add(value);\n}\nSystem.out.println(manual);\nSystem.out.println(rows.stream().flatMap(List::stream).toList());','[1, 2, 3]\n[1, 2, 3]','',util)),
card([
'Empty inner collection: flatMap accepts each inner stream whether it contains zero, one or many elements. An empty inner list contributes no output and does not add null.',
'Collection interne vide : flatMap accepte un flux interne de zéro, un ou plusieurs éléments. Une liste interne vide n’apporte aucun élément et n’ajoute pas null.',
'Colección interna vacía: flatMap acepta cada flujo interno sea de cero, uno o muchos elementos. Una lista interna vacía no aporta elementos ni agrega null.',
'Collezione interna vuota: flatMap accetta flussi interni di zero, uno o molti elementi. Una lista interna vuota non contribuisce elementi e non aggiunge null.',
'Leere innere Sammlung: flatMap akzeptiert innere Streams mit null, einem oder mehreren Elementen. Eine leere innere Liste liefert keine Ausgabe und fügt kein null hinzu.',
'Coleção interna vazia: flatMap aceita fluxo interno com zero, um ou vários elementos. Lista interna vazia não contribui elementos nem adiciona null.'
],main('List<List<Integer>> nested = List.of(List.of(1, 2), List.of(), List.of(3, 4));\nSystem.out.println(nested.stream().flatMap(List::stream).toList());','[1, 2, 3, 4]','',util)),
card([
'Flatten object relationships: an Order can contain a list of item names. order -> order.items().stream() exposes the stream of items for each order, so all names become available in one sequence.',
'Aplatir les relations : une Order peut contenir une liste de noms d’articles. order -> order.items().stream() expose le flux d’articles de chaque commande et réunit tous les noms.',
'Aplanar relaciones: un Order puede contener lista de nombres de artículos. order -> order.items().stream() expone el flujo de artículos de cada pedido y reúne todos los nombres.',
'Appiattire relazioni: un Order può contenere una lista di nomi articoli. order -> order.items().stream() espone il flusso degli articoli di ogni ordine e riunisce tutti i nomi.',
'Objektbeziehungen abflachen: Eine Order kann eine Liste von Artikelnamen enthalten. order -> order.items().stream() liefert den Artikelstream jeder Bestellung, sodass alle Namen verfügbar werden.',
'Achatar relações: um Order pode conter lista de nomes de itens. order -> order.items().stream() expõe o fluxo de itens de cada pedido, reunindo todos os nomes.'
],main('List<Order> orders = List.of(new Order(List.of("Pen", "Book")), new Order(List.of("Desk")));\nList<String> items = orders.stream().flatMap(o -> o.items().stream()).toList();\nSystem.out.println(items);','[Pen, Book, Desk]','record Order(List<String> items) {}',util)),
card([
'Filter the flattened elements: first flatten all grade lists; then select passing grades. Filtering after flatMap operates on individual numbers, not the lists containing them.',
'Filtrer les éléments aplatis : aplatissez d’abord toutes les listes de notes puis choisissez les notes suffisantes. Après flatMap, filter agit sur les nombres individuels, pas les listes.',
'Filtrar elementos aplanados: aplana primero todas las listas de notas y después selecciona las aprobadas. Tras flatMap, filter actúa sobre números individuales, no listas.',
'Filtrare gli elementi appiattiti: appiattisci prima tutte le liste di voti, poi seleziona quelli sufficienti. Dopo flatMap, filter agisce sui singoli numeri, non sulle liste.',
'Abgeflachte Elemente filtern: Flache zuerst alle Notenlisten ab und wähle dann bestandene Noten. filter nach flatMap arbeitet auf Einzelzahlen statt Listen.',
'Filtrar elementos achatados: achate todas as listas de notas e depois selecione as aprovadas. Após flatMap, filter opera em números individuais, não nas listas.'
],main('List<List<Integer>> grades = List.of(List.of(50, 80), List.of(60, 95));\nSystem.out.println(grades.stream().flatMap(List::stream).filter(grade -> grade >= 70).toList());','[80, 95]','',util)),
card([
'Remove repeated elements after flattening: distinct uses equality to keep the first occurrence for this ordered stream. flatMap alone does not remove duplicates; the distinct step does.',
'Supprimer les doublons après aplatissement : distinct utilise l’égalité et conserve la première occurrence dans ce flux ordonné. flatMap seul ne supprime pas de doublon ; distinct le fait.',
'Eliminar duplicados tras aplanar: distinct usa igualdad y conserva la primera aparición de este flujo ordenado. flatMap por sí solo no elimina duplicados; distinct sí.',
'Rimuovere duplicati dopo appiattimento: distinct usa l’uguaglianza e mantiene la prima occorrenza in questo flusso ordinato. flatMap da solo non rimuove duplicati; distinct lo fa.',
'Duplikate nach Abflachen entfernen: distinct verwendet Gleichheit und behält das erste Auftreten im geordneten Stream. flatMap allein entfernt keine Duplikate; distinct übernimmt das.',
'Remover duplicados após achatar: distinct usa igualdade e mantém primeira ocorrência neste fluxo ordenado. flatMap sozinho não remove duplicados; distinct faz isso.'
],main('List<List<String>> courses = List.of(List.of("Java", "SQL"), List.of("Java", "Git"));\nSystem.out.println(courses.stream().flatMap(List::stream).distinct().toList());','[Java, SQL, Git]','',util)),
card([
'Split multiple words: split returns an array of words for each sentence, and Arrays.stream converts that array to a stream. flatMap combines all words rather than returning one array per sentence.',
'Découper plusieurs mots : split renvoie un tableau de mots par phrase et Arrays.stream convertit ce tableau en flux. flatMap réunit tous les mots plutôt qu’un tableau par phrase.',
'Dividir palabras: split devuelve un arreglo de palabras por frase y Arrays.stream lo convierte en flujo. flatMap reúne todas las palabras en vez de un arreglo por frase.',
'Dividere parole: split restituisce un array di parole per frase e Arrays.stream lo converte in flusso. flatMap riunisce tutte le parole anziché un array per frase.',
'Wörter teilen: split liefert ein Wortarray pro Satz, Arrays.stream macht daraus einen Stream. flatMap verbindet alle Wörter statt eines Arrays pro Satz.',
'Dividir palavras: split retorna array de palavras por frase e Arrays.stream converte o array em fluxo. flatMap junta todas as palavras em vez de um array por frase.'
],main('List<String> sentences = List.of("Java SQL", "Git Maven");\nList<String> words = sentences.stream().flatMap(sentence -> Arrays.stream(sentence.split(" "))).toList();\nSystem.out.println(words);','[Java, SQL, Git, Maven]','',util)),
card([
'Primitive nested arrays: Arrays.stream on a two-dimensional int array produces a stream of int[] rows. flatMapToInt turns each row into an IntStream and combines the values, allowing sum directly.',
'Tableaux primitifs imbriqués : Arrays.stream sur un tableau int à deux dimensions produit un flux de lignes int[]. flatMapToInt transforme chaque ligne en IntStream et réunit les valeurs pour sum.',
'Arreglos primitivos anidados: Arrays.stream sobre arreglo int bidimensional produce flujo de filas int[]. flatMapToInt convierte cada fila en IntStream y reúne los valores para sum.',
'Array primitivi annidati: Arrays.stream su array int bidimensionale produce flusso di righe int[]. flatMapToInt trasforma ogni riga in IntStream e riunisce i valori per sum.',
'Primitive verschachtelte Arrays: Arrays.stream über ein zweidimensionales int-Array liefert einen Stream von int[]-Zeilen. flatMapToInt wandelt jede Zeile in IntStream um und ermöglicht sum.',
'Arrays primitivos aninhados: Arrays.stream de array int bidimensional produz fluxo de linhas int[]. flatMapToInt transforma cada linha em IntStream e combina valores para sum.'
],main('int[][] matrix = {{1, 2}, {3, 4, 5}};\nint sum = Arrays.stream(matrix).flatMapToInt(Arrays::stream).sum();\nSystem.out.println(sum);','15','',util)),
card([
'More than two levels: a single flatMap removes one level of nesting. Two flatMap operations here remove two levels and produce a stream of Integer values.',
'Plus de deux niveaux : un flatMap supprime un niveau d’imbrication. Deux opérations flatMap suppriment ici deux niveaux et produisent un flux d’Integer.',
'Más de dos niveles: un flatMap elimina un nivel de anidamiento. Dos operaciones flatMap eliminan dos niveles y producen flujo de Integer.',
'Più di due livelli: un flatMap rimuove un livello di annidamento. Due operazioni flatMap rimuovono due livelli e producono un flusso di Integer.',
'Mehr als zwei Ebenen: Ein flatMap entfernt genau eine Verschachtelungsebene. Zwei flatMap-Operationen entfernen hier zwei Ebenen und erzeugen einen Integer-Stream.',
'Mais de dois níveis: um flatMap remove um nível de aninhamento. Duas operações flatMap removem dois níveis e produzem fluxo de Integer.'
],main('List<List<List<Integer>>> nested = List.of(List.of(List.of(1, 2)), List.of(List.of(3), List.of(4)));\nSystem.out.println(nested.stream().flatMap(List::stream).flatMap(List::stream).toList());','[1, 2, 3, 4]','',util)),
card([
'One-to-many transformation: a function can return multiple stream elements for each source item. Here each product produces two label strings, and flatMap makes them one ordered sequence.',
'Transformation un-vers-plusieurs : une fonction peut renvoyer plusieurs éléments du flux par élément source. Chaque produit produit deux étiquettes et flatMap en fait une séquence ordonnée.',
'Transformación uno a muchos: una función puede devolver varios elementos de flujo por elemento fuente. Cada producto produce dos etiquetas y flatMap las une en secuencia ordenada.',
'Trasformazione uno-a-molti: una funzione può restituire più elementi di flusso per ogni elemento sorgente. Ogni prodotto produce due etichette e flatMap le riunisce in sequenza ordinata.',
'Eins-zu-viele-Transformation: Eine Funktion kann mehrere Streamelemente je Ausgangselement liefern. Jedes Produkt erzeugt zwei Beschriftungen; flatMap macht daraus eine geordnete Folge.',
'Transformação um-para-muitos: uma função pode retornar vários elementos de fluxo por elemento de origem. Cada produto gera dois rótulos, e flatMap os reúne em sequência ordenada.'
],main('List<String> products = List.of("Pen", "Book");\nList<String> labels = products.stream().flatMap(p -> java.util.stream.Stream.of(p + "-A", p + "-B")).toList();\nSystem.out.println(labels);','[Pen-A, Pen-B, Book-A, Book-B]','',util)),
],
} satisfies ExpansionPack;

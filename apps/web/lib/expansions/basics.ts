import {card,keep,main,print,util,type ExpansionPack} from './types';

export default {
    'hello-java': [
        ...Array.from({length:10},(_,i)=>keep(i)),
        card([
            'print versus println: System.out.print keeps the cursor on the current line; println finishes that line. Run this example to see how separate instructions build one message. This matters when printing prompts and formatted output.',
            'print et println : System.out.print laisse le curseur sur la ligne actuelle ; println termine la ligne. Exécutez cet exemple pour voir plusieurs instructions former un seul message. Cela est utile pour les invites et les affichages formatés.',
            'print y println: System.out.print deja el cursor en la línea actual; println termina esa línea. Ejecuta este ejemplo para ver cómo varias instrucciones forman un mensaje. Es útil para mensajes de entrada y salidas formateadas.',
            'print e println: System.out.print lascia il cursore sulla riga attuale; println termina la riga. Esegui l’esempio per vedere diverse istruzioni formare un messaggio. È utile per richieste e output formattati.',
            'print und println: System.out.print lässt den Cursor in der aktuellen Zeile; println beendet die Zeile. Starte das Beispiel und beobachte, wie mehrere Anweisungen eine Nachricht bilden. Das ist für Eingabeaufforderungen und formatierte Ausgaben nützlich.',
            'print e println: System.out.print mantém o cursor na linha atual; println termina a linha. Execute para ver como instruções separadas formam uma mensagem. Isso é útil para perguntas e saídas formatadas.'
        ],main('System.out.print("Hello ");\nSystem.out.print("Java");\nSystem.out.println("!");\nSystem.out.println("Next line");','Hello Java!\nNext line')),
        card([
            'Escape sequences: a backslash introduces a special character inside a String literal. The sequence \\n creates a line break and \\" prints a quotation mark. Java treats these as part of the text, not as the end of the Java statement.',
            'Séquences d’échappement : une barre oblique inverse introduit un caractère spécial dans une String. La séquence \\n crée un saut de ligne et \\" affiche un guillemet. Java les considère comme du texte, pas comme la fin de l’instruction.',
            'Secuencias de escape: la barra invertida introduce un carácter especial dentro de un String. La secuencia \\n crea un salto de línea y \\" imprime comillas. Java las trata como texto, no como el final de la instrucción.',
            'Sequenze di escape: un backslash introduce un carattere speciale in una String. \\n crea una nuova riga e \\" stampa una virgoletta. Java li considera parte del testo, non la fine dell’istruzione.',
            'Escape-Sequenzen: Ein Backslash leitet ein Sonderzeichen in einem String ein. \\n erzeugt einen Zeilenumbruch, \\" ein Anführungszeichen. Java behandelt sie als Text und nicht als Ende der Anweisung.',
            'Sequências de escape: a barra invertida introduz um caractere especial em uma String. \\n cria uma quebra de linha e \\" exibe aspas. Java as trata como texto, não como final da instrução.'
        ],print('"First\\nSecond: \\"Java\\""','First\nSecond: "Java"')),
    ],
    'jp-clean-code': [
        ...Array.from({length:10},(_,i)=>keep(i)),
        card([
            'Extract a named calculation: calculateRemainingStock describes a business action and takes the starting stock and sold quantity as parameters. Returning a result makes the calculation reusable independently of the console. Compare this to repeating the subtraction in every print statement.',
            'Extraire un calcul nommé : calculateRemainingStock décrit une action métier et reçoit le stock initial et la quantité vendue. Renvoyer le résultat permet de réutiliser le calcul indépendamment de la console. Comparez cela à répéter la soustraction partout.',
            'Extraer un cálculo con nombre: calculateRemainingStock describe una acción de negocio y recibe el stock inicial y la cantidad vendida. Devolver el resultado permite reutilizar el cálculo sin depender de la consola. Compáralo con repetir la resta en cada impresión.',
            'Estrarre un calcolo con nome: calculateRemainingStock descrive un’azione aziendale e riceve lo stock iniziale e la quantità venduta. Restituire il risultato rende il calcolo riutilizzabile indipendentemente dalla console. Confrontalo con ripetere la sottrazione ogni volta.',
            'Benannte Berechnung auslagern: calculateRemainingStock beschreibt einen Geschäftsvorgang und erhält Anfangsbestand und verkaufte Menge. Der Rückgabewert macht die Berechnung unabhängig von der Konsole wiederverwendbar. Vergleiche das mit einer ständig wiederholten Subtraktion.',
            'Extrair um cálculo com nome: calculateRemainingStock descreve uma ação de negócio e recebe estoque inicial e quantidade vendida. Retornar o resultado permite reutilizar o cálculo independentemente do console. Compare com repetir a subtração a cada impressão.'
        ],main('int remainingStock = calculateRemainingStock(42, 7);\nSystem.out.println("Remaining: " + remainingStock);','Remaining: 35','static int calculateRemainingStock(int initialStock, int soldQuantity) {\n    return initialStock - soldQuantity;\n}')),
        card([
            'Replace magic numbers: a name such as MINIMUM_STOCK explains why the value 5 matters. Store the result of an important comparison in a boolean named needsRestock. The output tells the business what action is required rather than exposing an unexplained number.',
            'Remplacer les nombres magiques : MINIMUM_STOCK explique pourquoi la valeur 5 est importante. Stockez le résultat de la comparaison dans un boolean nommé needsRestock. Le résultat indique l’action métier au lieu d’un nombre inexpliqué.',
            'Reemplazar números mágicos: MINIMUM_STOCK explica por qué importa el valor 5. Guarda el resultado de la comparación en un boolean llamado needsRestock. La salida indica la acción de negocio en vez de un número sin contexto.',
            'Sostituire numeri magici: MINIMUM_STOCK spiega perché il valore 5 è importante. Salva il risultato del confronto in un boolean chiamato needsRestock. L’output indica un’azione aziendale invece di un numero senza spiegazione.',
            'Magische Zahlen ersetzen: MINIMUM_STOCK erklärt, warum der Wert 5 wichtig ist. Speichere das Vergleichsergebnis in einem boolean namens needsRestock. Die Ausgabe benennt die erforderliche Geschäftsaktion statt einer unerklärten Zahl.',
            'Substituir números mágicos: MINIMUM_STOCK explica por que o valor 5 importa. Armazene o resultado da comparação em um boolean chamado needsRestock. A saída indica a ação de negócio em vez de exibir um número sem contexto.'
        ],main('int currentStock = 3;\nboolean needsRestock = currentStock < MINIMUM_STOCK;\nSystem.out.println("Needs restock: " + needsRestock);','Needs restock: true','static final int MINIMUM_STOCK = 5;')),
    ],
    'jp-arithmetic': [
        card([
            'Basic arithmetic: + adds two numbers, - subtracts, * multiplies and / divides. The expression produces a value that Java can print or store. These operators are used in business applications to calculate totals, quantities and balances.',
            'Arithmétique de base : + additionne, - soustrait, * multiplie et / divise deux nombres. L’expression produit une valeur que Java peut afficher ou stocker. Ces opérateurs servent à calculer totaux, quantités et soldes.',
            'Aritmética básica: + suma, - resta, * multiplica y / divide dos números. La expresión produce un valor que Java puede imprimir o guardar. Estos operadores sirven para calcular totales, cantidades y saldos.',
            'Aritmetica di base: + somma, - sottrae, * moltiplica e / divide due numeri. L’espressione produce un valore che Java può stampare o salvare. Questi operatori servono per calcolare totali, quantità e saldi.',
            'Grundrechenarten: + addiert, - subtrahiert, * multipliziert und / dividiert zwei Zahlen. Der Ausdruck ergibt einen Wert, den Java ausgeben oder speichern kann. So berechnet man Summen, Mengen und Salden.',
            'Aritmética básica: + soma, - subtrai, * multiplica e / divide dois números. A expressão produz um valor que Java pode imprimir ou armazenar. Esses operadores servem para calcular totais, quantidades e saldos.'
        ],0),
        card([
            'Decimal division: double can represent fractional results. At least one operand must be floating-point before division; 5.0 / 2 gives 2.5. Declaring the result as double alone does not change integer division.',
            'Division décimale : double peut représenter des résultats fractionnaires. Au moins un opérande doit être flottant avant la division ; 5.0 / 2 donne 2.5. Déclarer seulement le résultat comme double ne change pas la division entière.',
            'División decimal: double representa resultados fraccionarios. Al menos un operando debe ser de punto flotante antes de dividir; 5.0 / 2 da 2.5. Declarar solo el resultado como double no cambia la división entera.',
            'Divisione decimale: double rappresenta risultati frazionari. Almeno un operando deve essere in virgola mobile prima della divisione; 5.0 / 2 dà 2.5. Dichiarare soltanto il risultato double non cambia la divisione intera.',
            'Dezimaldivision: double kann Bruchergebnisse darstellen. Mindestens ein Operand muss vor der Division eine Gleitkommazahl sein; 5.0 / 2 ergibt 2.5. Nur den Ergebniswert double zu nennen, ändert die Ganzzahldivision nicht.',
            'Divisão decimal: double representa resultados fracionários. Pelo menos um operando precisa ser de ponto flutuante antes de dividir; 5.0 / 2 resulta em 2.5. Declarar apenas o resultado como double não muda a divisão inteira.'
        ],1),
        card([
            'Concatenation and calculation: when a String appears on the left of +, Java joins text. Parentheses tell the compiler to calculate 2 + 3 first. Without them the label followed by 2 and 3 would produce Total: 23.',
            'Concaténation et calcul : avec une String à gauche de +, Java assemble du texte. Les parenthèses demandent de calculer 2 + 3 d’abord. Sans elles, le résultat serait Total: 23.',
            'Concatenación y cálculo: con un String a la izquierda de +, Java une texto. Los paréntesis indican que se calcule 2 + 3 primero. Sin ellos se produciría Total: 23.',
            'Concatenazione e calcolo: con una String a sinistra di +, Java unisce testo. Le parentesi fanno calcolare prima 2 + 3. Senza parentesi si otterrebbe Total: 23.',
            'Verkettung und Rechnung: Steht links von + ein String, verkettet Java Text. Klammern veranlassen Java, zuerst 2 + 3 zu rechnen. Ohne Klammern entsteht Total: 23.',
            'Concatenação e cálculo: com uma String à esquerda de +, Java junta texto. Os parênteses mandam calcular 2 + 3 primeiro. Sem eles, o resultado seria Total: 23.'
        ],2),
        card([
            'Integer division truncates: dividing 7 by 2 as int produces 3, not 3.5. Java discards the fractional part toward zero, even if the result is stored in double afterward. This is useful for counting full boxes.',
            'Division entière tronquée : 7 divisé par 2 avec des int donne 3, pas 3.5. Java supprime la fraction vers zéro, même si le résultat est ensuite stocké en double. Cela sert à compter des boîtes complètes.',
            'División entera truncada: 7 dividido entre 2 como int produce 3, no 3.5. Java descarta la fracción hacia cero aunque el resultado se guarde después en double. Sirve para contar cajas completas.',
            'Divisione intera troncata: 7 diviso 2 come int produce 3, non 3.5. Java scarta la frazione verso zero, anche salvando poi il risultato in double. È utile per contare scatole complete.',
            'Ganzzahldivision: 7 geteilt durch 2 als int ergibt 3 statt 3.5. Java schneidet den Bruchteil Richtung null ab, selbst wenn das Ergebnis danach als double gespeichert wird. So zählt man volle Kisten.',
            'Divisão inteira truncada: 7 dividido por 2 como int produz 3, não 3.5. Java descarta a fração em direção a zero, mesmo armazenando depois em double. Isso serve para contar caixas completas.'
        ],main('int products = 7;\nint boxCapacity = 2;\nSystem.out.println(products / boxCapacity);\ndouble result = products / boxCapacity;\nSystem.out.println(result);','3\n3.0')),
        card([
            'Remainder with %: the modulo operator gives what is left after integer division. Seven products fill three boxes of two and leave one product. The remainder is useful for batching and checking whether a number is even.',
            'Reste avec % : cet opérateur donne ce qui reste après la division entière. Sept produits remplissent trois boîtes de deux et il reste un produit. Il sert à répartir des lots et à tester si un nombre est pair.',
            'Resto con %: este operador devuelve lo que queda tras la división entera. Siete productos llenan tres cajas de dos y sobra uno. El resto es útil para lotes y comprobar si un número es par.',
            'Resto con %: questo operatore restituisce ciò che resta dopo la divisione intera. Sette prodotti riempiono tre scatole da due e ne rimane uno. È utile per lotti e per verificare se un numero è pari.',
            'Rest mit %: Dieser Operator liefert den Rest der Ganzzahldivision. Sieben Produkte füllen drei Kisten zu zwei, ein Produkt bleibt übrig. Damit lassen sich Chargen und gerade Zahlen prüfen.',
            'Resto com %: esse operador devolve o restante da divisão inteira. Sete produtos enchem três caixas de dois e sobra um. É útil para lotes e para verificar se um número é par.'
        ],main('int products = 7;\nSystem.out.println(products / 2);\nSystem.out.println(products % 2);','3\n1')),
        card([
            'Operator precedence: multiplication and division happen before addition and subtraction. Use parentheses to make your intended calculation explicit. Two plus three times four is not the same as (2 + 3) times four.',
            'Priorité des opérateurs : multiplication et division passent avant addition et soustraction. Utilisez les parenthèses pour rendre le calcul explicite. Deux plus trois fois quatre se calcule autrement que (2 + 3) fois quatre.',
            'Precedencia de operadores: multiplicación y división ocurren antes que suma y resta. Usa paréntesis para expresar el cálculo deseado. Dos más tres por cuatro no equivale a (2 + 3) por cuatro.',
            'Precedenza degli operatori: moltiplicazione e divisione precedono somma e sottrazione. Usa parentesi per rendere esplicito il calcolo. Due più tre per quattro non equivale a (2 + 3) per quattro.',
            'Operatorrangfolge: Multiplikation und Division erfolgen vor Addition und Subtraktion. Klammern machen die beabsichtigte Rechnung deutlich. Zwei plus drei mal vier ist nicht gleich (2 + 3) mal vier.',
            'Precedência de operadores: multiplicação e divisão ocorrem antes de soma e subtração. Use parênteses para deixar o cálculo explícito. Dois mais três vezes quatro não equivale a (2 + 3) vezes quatro.'
        ],main('System.out.println(2 + 3 * 4);\nSystem.out.println((2 + 3) * 4);','14\n20')),
        card([
            'Unary minus: - placed before a single number reverses its sign; placed between two numbers it performs subtraction. A negative inventory adjustment can represent a product being removed. Apply the sign to a variable to reverse a change.',
            'Moins unaire : - placé devant une valeur inverse son signe ; entre deux valeurs, il soustrait. Un ajustement de stock négatif peut représenter une sortie de produit. Inversez le signe d’une variable pour annuler son sens.',
            'Menos unario: - delante de un número invierte su signo; entre dos números resta. Un ajuste negativo de inventario puede representar una salida. Invierte el signo de una variable para revertir el cambio.',
            'Meno unario: - davanti a un numero ne inverte il segno; tra due numeri sottrae. Un aggiustamento negativo del magazzino può indicare un’uscita. Inverti il segno di una variabile.',
            'Unäres Minus: - vor einer Zahl kehrt ihr Vorzeichen um; zwischen zwei Zahlen subtrahiert es. Eine negative Bestandsänderung kann einen Abgang darstellen. Mit - lässt sich die Richtung einer Änderung umkehren.',
            'Menos unário: - antes de um número inverte seu sinal; entre dois números subtrai. Um ajuste negativo de estoque pode representar uma saída. Inverta o sinal de uma variável para reverter a mudança.'
        ],main('int adjustment = -4;\nint reverse = -adjustment;\nSystem.out.println(20 + adjustment);\nSystem.out.println(reverse);','16\n4')),
        card([
            'Increment and decrement: quantity++ increases quantity by one and quantity-- decreases it by one. When used inside another expression, postfix returns the old value and prefix returns the updated value. Prefer a separate instruction while learning so the order is clear.',
            'Incrémenter et décrémenter : quantity++ ajoute un et quantity-- retire un. Dans une autre expression, la forme postfixée renvoie l’ancienne valeur et la forme préfixée la valeur mise à jour. Préférez une instruction séparée pour bien comprendre l’ordre.',
            'Incremento y decremento: quantity++ suma uno y quantity-- resta uno. Dentro de otra expresión, el sufijo devuelve el valor anterior y el prefijo el actualizado. Prefiere instrucciones separadas mientras aprendes el orden.',
            'Incremento e decremento: quantity++ aggiunge uno e quantity-- sottrae uno. In un’altra espressione, il suffisso restituisce il valore precedente e il prefisso quello aggiornato. Preferisci istruzioni separate per capire l’ordine.',
            'Inkrement und Dekrement: quantity++ erhöht um eins, quantity-- verringert um eins. In anderen Ausdrücken liefert die Postfix-Form den alten Wert, die Präfix-Form den neuen Wert. Separate Anweisungen machen die Reihenfolge leichter verständlich.',
            'Incremento e decremento: quantity++ aumenta um e quantity-- diminui um. Dentro de outra expressão, a forma pós-fixada retorna o valor anterior e a pré-fixada o atualizado. Prefira instruções separadas para entender a ordem.'
        ],main('int quantity = 5;\nSystem.out.println(quantity++);\nSystem.out.println(++quantity);\nquantity--;\nSystem.out.println(quantity);','5\n7\n6')),
        card([
            'Percentage calculation: divide a percentage rate by 100.0 to get its decimal form. Multiplying the original price by that rate finds the discount; subtracting it finds the final price. This is a simplified calculation; exact money should use BigDecimal.',
            'Calcul de pourcentage : divisez le taux par 100.0 pour obtenir sa forme décimale. Le prix multiplié par ce taux donne la remise ; sa soustraction donne le prix final. Pour l’argent exact, utilisez BigDecimal.',
            'Cálculo de porcentaje: divide la tasa entre 100.0 para obtener su forma decimal. Multiplicar el precio por esa tasa da el descuento; restarlo da el precio final. Para dinero exacto usa BigDecimal.',
            'Calcolo percentuale: dividi il tasso per 100.0 per ottenere la forma decimale. Moltiplica il prezzo per il tasso per trovare lo sconto; sottrailo per il prezzo finale. Per denaro esatto usa BigDecimal.',
            'Prozentrechnung: Teile den Prozentsatz durch 100.0, um die Dezimalform zu erhalten. Preis mal Rate ergibt den Rabatt; die Subtraktion den Endpreis. Für exakte Geldbeträge nutze BigDecimal.',
            'Cálculo de porcentagem: divida a taxa por 100.0 para obter a forma decimal. Multiplicar o preço pela taxa encontra o desconto; subtraí-lo encontra o preço final. Para dinheiro exato use BigDecimal.'
        ],main('double price = 80.0;\nint discountPercent = 25;\ndouble discount = price * (discountPercent / 100.0);\nSystem.out.println(discount);\nSystem.out.println(price - discount);','20.0\n60.0')),
        card([
            'Division by zero: Java throws ArithmeticException for integer division by zero. Check the divisor before dividing; an invalid average should not silently pretend to be a real value. This guard avoids the exception.',
            'Division par zéro : Java lève ArithmeticException pour une division entière par zéro. Vérifiez le diviseur avant la division ; une moyenne invalide ne doit pas être présentée comme réelle. Cette vérification évite l’exception.',
            'División por cero: Java lanza ArithmeticException para división entera por cero. Comprueba el divisor antes de dividir; un promedio inválido no debe presentarse como real. Esta guarda evita la excepción.',
            'Divisione per zero: Java genera ArithmeticException per la divisione intera per zero. Controlla prima il divisore; una media non valida non deve apparire come reale. Questo controllo evita l’eccezione.',
            'Division durch null: Java löst bei Ganzzahldivision durch null ArithmeticException aus. Prüfe den Divisor vorher; ein ungültiger Mittelwert darf nicht als echter Wert erscheinen. Die Prüfung verhindert die Exception.',
            'Divisão por zero: Java lança ArithmeticException na divisão inteira por zero. Verifique o divisor antes da operação; uma média inválida não deve parecer real. Essa verificação evita a exceção.'
        ],main('int total = 100;\nint count = 0;\nif (count == 0) {\n    System.out.println("No values");\n} else {\n    System.out.println(total / count);\n}','No values')),
        card([
            'Overflow: int has a limited range. Adding one to Integer.MAX_VALUE wraps around to Integer.MIN_VALUE, which can silently corrupt calculations. A long stores a much larger whole number; make an operand long before doing the calculation.',
            'Dépassement : int a une plage limitée. Ajouter un à Integer.MAX_VALUE produit Integer.MIN_VALUE, ce qui peut fausser un calcul sans avertissement. long stocke un entier bien plus grand ; utilisez un opérande long avant le calcul.',
            'Desbordamiento: int tiene un rango limitado. Sumar uno a Integer.MAX_VALUE produce Integer.MIN_VALUE, lo que puede corromper cálculos sin aviso. long almacena enteros mayores; usa un operando long antes de calcular.',
            'Overflow: int ha un intervallo limitato. Aggiungere uno a Integer.MAX_VALUE produce Integer.MIN_VALUE, corrompendo potenzialmente i calcoli senza avviso. long conserva numeri interi molto maggiori; usa un operando long prima del calcolo.',
            'Überlauf: int hat einen begrenzten Wertebereich. Integer.MAX_VALUE plus eins springt zu Integer.MIN_VALUE, was Berechnungen unbemerkt verfälschen kann. long speichert größere Ganzzahlen; verwende vor der Rechnung einen long-Operanden.',
            'Estouro: int possui uma faixa limitada. Somar um a Integer.MAX_VALUE resulta em Integer.MIN_VALUE e pode corromper cálculos silenciosamente. long armazena inteiros maiores; use um operando long antes do cálculo.'
        ],main('int maximum = Integer.MAX_VALUE;\nSystem.out.println(maximum + 1);\nSystem.out.println(maximum + 1L);','-2147483648\n2147483648')),
        card([
            'Exact currency preview: floating-point numbers approximate many decimals, so 0.1 + 0.2 is not exactly 0.3 as a double. BigDecimal constructed from decimal text preserves the decimal value. You will use this idea for real backend invoices and payments.',
            'Aperçu des montants exacts : les flottants représentent approximativement de nombreux décimaux ; 0.1 + 0.2 n’est donc pas exactement 0.3 en double. BigDecimal construit à partir de texte préserve la valeur décimale. Cette idée sert aux factures et paiements backend.',
            'Avance de moneda exacta: los números flotantes aproximan muchos decimales; 0.1 + 0.2 no es exactamente 0.3 como double. BigDecimal construido desde texto conserva el decimal. Es útil para facturas y pagos en backend.',
            'Anteprima della valuta esatta: i numeri in virgola mobile approssimano molti decimali; 0.1 + 0.2 non è esattamente 0.3 come double. BigDecimal costruito da testo conserva il valore decimale. Serve per fatture e pagamenti backend.',
            'Exakte Geldbeträge: Gleitkommazahlen nähern viele Dezimalzahlen an; 0.1 + 0.2 ergibt als double nicht exakt 0.3. Ein aus Dezimaltext erzeugtes BigDecimal erhält den Dezimalwert. Das ist bei Rechnungen und Zahlungen wichtig.',
            'Prévia de moeda exata: números de ponto flutuante aproximam muitos decimais; 0.1 + 0.2 não é exatamente 0.3 em double. BigDecimal construído a partir de texto mantém o valor decimal. Use isso em faturas e pagamentos no backend.'
        ],main('System.out.println(0.1 + 0.2);\nBigDecimal total = new BigDecimal("0.1").add(new BigDecimal("0.2"));\nSystem.out.println(total);','0.30000000000000004\n0.3','','import java.math.BigDecimal;')),
    ],
    'jp-types': [
        ...Array.from({length:8},(_,i)=>keep(i)),
        card([
            'Choose a numeric type using its range: each primitive integral type has a minimum and maximum. Java exposes the limits through wrapper constants such as Integer.MAX_VALUE. A large customer identifier may need long instead of int.',
            'Choisir le type selon sa plage : chaque entier primitif possède un minimum et un maximum. Java expose ces limites par des constantes comme Integer.MAX_VALUE. Un grand identifiant client peut nécessiter long plutôt que int.',
            'Elegir el tipo por su rango: cada entero primitivo tiene un mínimo y un máximo. Java expone los límites con constantes como Integer.MAX_VALUE. Un identificador de cliente grande puede necesitar long.',
            'Scegliere il tipo in base all’intervallo: ogni intero primitivo ha minimo e massimo. Java espone i limiti tramite costanti come Integer.MAX_VALUE. Un grande identificatore cliente può richiedere long.',
            'Zahlentyp nach dem Wertebereich wählen: Jeder primitive Ganzzahltyp hat Minimum und Maximum. Java bietet Grenzwerte über Konstanten wie Integer.MAX_VALUE. Eine große Kunden-ID benötigt möglicherweise long.',
            'Escolher o tipo pelo intervalo: cada inteiro primitivo possui mínimo e máximo. Java fornece limites por constantes como Integer.MAX_VALUE. Um identificador de cliente grande pode precisar de long.'
        ],main('System.out.println(Byte.MAX_VALUE);\nSystem.out.println(Integer.MAX_VALUE);\nSystem.out.println(Long.MAX_VALUE);','127\n2147483647\n9223372036854775807')),
        card([
            'Wrapper methods: an Integer object provides methods such as intValue() and compareTo(), whereas a primitive int has no object methods. Integer.parseInt converts text into a primitive. Use wrappers when you need these object capabilities or nullable values.',
            'Méthodes des enveloppes : un objet Integer offre intValue() et compareTo(), tandis qu’un int primitif n’a pas de méthodes d’objet. Integer.parseInt convertit du texte en entier primitif. Les enveloppes servent aussi pour les valeurs nullables.',
            'Métodos de envoltorios: un objeto Integer tiene intValue() y compareTo(), mientras que un int primitivo no tiene métodos de objeto. Integer.parseInt convierte texto en un entero primitivo. Usa envoltorios cuando necesites estos métodos o valores nulos.',
            'Metodi wrapper: un oggetto Integer offre intValue() e compareTo(), mentre un int primitivo non ha metodi oggetto. Integer.parseInt converte testo in un intero primitivo. Usa wrapper quando servono questi metodi o valori nullable.',
            'Wrapper-Methoden: Integer bietet intValue() und compareTo(), ein primitiver int hat keine Objektmethoden. Integer.parseInt wandelt Text in eine primitive Ganzzahl um. Wrapper helfen auch bei nullable Werten.',
            'Métodos dos wrappers: um Integer oferece intValue() e compareTo(), enquanto int primitivo não tem métodos de objeto. Integer.parseInt converte texto em inteiro primitivo. Use wrappers quando precisar desses métodos ou de valores nulos.'
        ],main('Integer score = Integer.valueOf(75);\nSystem.out.println(score.intValue());\nSystem.out.println(score.compareTo(80));\nSystem.out.println(Integer.parseInt("42"));','75\n-1\n42')),
        card([
            'Check for null before unboxing: an absent score can be represented as a null Integer, but a primitive int must contain a number. Use a condition before extracting its value. This protects against NullPointerException.',
            'Vérifier null avant le déballage : une note absente peut être un Integer null, mais un int primitif doit contenir un nombre. Vérifiez avant d’extraire la valeur pour éviter NullPointerException.',
            'Comprobar null antes del unboxing: una nota ausente puede ser un Integer null, pero un int primitivo debe contener un número. Comprueba antes de extraer el valor para evitar NullPointerException.',
            'Controllare null prima dell’unboxing: un voto assente può essere un Integer null, ma un int primitivo deve contenere un numero. Controlla prima di estrarre il valore per evitare NullPointerException.',
            'Vor Unboxing auf null prüfen: Ein fehlender Wert kann als Integer null dargestellt werden; ein primitiver int muss eine Zahl enthalten. Prüfe vor dem Auslesen den Wert, um NullPointerException zu vermeiden.',
            'Verificar null antes do unboxing: uma nota ausente pode ser um Integer null, mas int primitivo precisa conter número. Verifique antes de extrair o valor para evitar NullPointerException.'
        ],main('Integer score = null;\nif (score == null) {\n    System.out.println("Not graded yet");\n} else {\n    int result = score;\n    System.out.println(result);\n}','Not graded yet')),
        card([
            'Compare wrapper values with equals: == checks whether two reference operands point to the same object, while equals compares Integer values. Java may reuse certain wrapper objects, so identity is not a reliable numeric comparison. Use equals on a non-null wrapper or Objects.equals for nullable references.',
            'Comparer les valeurs avec equals : == vérifie si deux références pointent vers le même objet, tandis que equals compare les valeurs Integer. Java peut réutiliser des enveloppes ; l’identité n’est donc pas fiable pour comparer des nombres. Utilisez equals ou Objects.equals si null est possible.',
            'Comparar valores con equals: == comprueba si dos referencias apuntan al mismo objeto; equals compara valores Integer. Java puede reutilizar ciertos objetos, por lo que la identidad no es fiable para comparar números. Usa equals u Objects.equals si puede haber null.',
            'Confrontare i valori con equals: == verifica se due riferimenti puntano allo stesso oggetto; equals confronta valori Integer. Java può riutilizzare wrapper, quindi l’identità non è affidabile per numeri. Usa equals o Objects.equals per riferimenti nullable.',
            'Wrapper-Werte mit equals vergleichen: == vergleicht Referenzidentität, equals die Integer-Werte. Java kann Wrapper-Objekte wiederverwenden; Identität ist deshalb kein zuverlässiger Zahlenvergleich. Nutze equals oder Objects.equals bei möglichen null-Werten.',
            'Comparar valores com equals: == verifica se referências apontam para o mesmo objeto; equals compara valores Integer. Java pode reutilizar wrappers; identidade não é comparação numérica confiável. Use equals ou Objects.equals quando null for possível.'
        ],main('Integer first = 500;\nInteger second = 500;\nSystem.out.println(first.equals(second));\nSystem.out.println(Objects.equals(first, null));','true\nfalse','',util)),
    ],
    'jp-var': [
        ...Array.from({length:9},(_,i)=>keep(i)),
        card([
            'Infer text and truth values: var also works with String and boolean, not only numbers. Java uses the expression’s actual type, so String methods are available on name and boolean conditions work with active. The compiler still rejects incompatible assignments.',
            'Inférer texte et booléens : var fonctionne aussi avec String et boolean, pas seulement les nombres. Le compilateur utilise le type réel de l’expression : les méthodes String sont disponibles sur name et active peut servir dans une condition. Les affectations incompatibles restent refusées.',
            'Inferir texto y booleanos: var funciona con String y boolean, no solo números. Java usa el tipo real de la expresión, por lo que name permite métodos String y active sirve en condiciones. El compilador rechaza asignaciones incompatibles.',
            'Inferire testo e booleani: var funziona anche con String e boolean, non solo con numeri. Java usa il tipo reale dell’espressione, quindi name offre metodi String e active può essere usato in condizioni. Il compilatore rifiuta assegnazioni incompatibili.',
            'Text und Wahrheitswerte ableiten: var funktioniert auch mit String und boolean. Java nutzt den echten Typ des Ausdrucks, sodass name String-Methoden hat und active in Bedingungen passt. Unvereinbare Zuweisungen werden abgelehnt.',
            'Inferir texto e booleanos: var funciona também com String e boolean. Java usa o tipo real da expressão, então name permite métodos String e active funciona em condições. O compilador rejeita atribuições incompatíveis.'
        ],main('var name = "Charlie";\nvar active = true;\nSystem.out.println(name.length());\nSystem.out.println(active);','7\ntrue')),
        card([
            'Infer the expression, not just the literal: combining an int with a double promotes the calculation to double. The variable inferred from 3 + 2.5 therefore stores 5.5. Changing the initializer can change the inferred type when you recompile.',
            'Inférer l’expression, pas seulement le littéral : un calcul mêlant int et double devient double. La variable issue de 3 + 2.5 contient donc 5.5. Modifier l’initialisation peut changer le type lors de la recompilation.',
            'Inferir la expresión, no solo el literal: combinar int y double promociona el cálculo a double. La variable inferida de 3 + 2.5 contiene 5.5. Cambiar la inicialización puede modificar el tipo al recompilar.',
            'Inferire l’espressione, non solo il letterale: combinare int e double promuove il calcolo a double. La variabile da 3 + 2.5 contiene 5.5. Cambiare l’inizializzazione può modificare il tipo alla ricompilazione.',
            'Den Ausdruck ableiten, nicht nur das Literal: Ein int zusammen mit double lässt die Rechnung zu double werden. Die Variable aus 3 + 2.5 speichert 5.5. Ein anderer Initialisierer kann den Typ beim Neukompilieren ändern.',
            'Inferir a expressão, não só o literal: combinar int e double promove o cálculo para double. A variável derivada de 3 + 2.5 armazena 5.5. Alterar o inicializador pode mudar o tipo ao recompilar.'
        ],main('var total = 3 + 2.5;\nSystem.out.println(total);\nSystem.out.println(total / 2);','5.5\n2.75')),
        card([
            'Infer a method result: var receives the declared return type of the expression. The method calculateTotal returns int, so Java infers int for total even though the type is not spelled out locally. Clear method names can make var readable.',
            'Inférer le résultat d’une méthode : var reçoit le type de retour déclaré de l’expression. calculateTotal renvoie int ; Java déduit donc int pour total. Les noms de méthodes explicites améliorent la lisibilité de var.',
            'Inferir el resultado de un método: var recibe el tipo de retorno declarado de la expresión. calculateTotal devuelve int, por lo que Java infiere int para total. Los nombres claros mejoran la legibilidad de var.',
            'Inferire il risultato di un metodo: var riceve il tipo di ritorno dichiarato dell’espressione. calculateTotal restituisce int, quindi Java deduce int per total. Nomi di metodi chiari rendono var leggibile.',
            'Methodenrückgabe ableiten: var übernimmt den deklarierten Ergebnistyp des Ausdrucks. calculateTotal liefert int, also wird total zu int. Aussagekräftige Methodennamen machen var lesbar.',
            'Inferir resultado de método: var recebe o tipo de retorno declarado da expressão. calculateTotal retorna int, portanto Java infere int para total. Nomes claros de métodos tornam var legível.'
        ],main('var total = calculateTotal(4, 6);\nSystem.out.println(total);','10','static int calculateTotal(int a, int b) {\n    return a + b;\n}')),
    ],
    'jp-casting': [
        card([
            'Widening: int count stores a whole number, and long can represent a larger range of whole numbers. Assigning count to a long is automatic because all int values fit. The original number is unchanged.',
            'Élargissement : int count stocke un entier et long peut représenter une plus grande plage. L’affectation de count à long est automatique car tous les int y tiennent. La valeur d’origine reste identique.',
            'Ampliación: int count almacena un entero y long representa un rango mayor. Asignar count a long es automático porque todos los int caben. El número original no cambia.',
            'Widening: int count contiene un intero e long ha un intervallo maggiore. Assegnare count a long è automatico perché tutti gli int vi rientrano. Il valore originale non cambia.',
            'Erweiterung: int count speichert eine Ganzzahl und long hat einen größeren Wertebereich. Die Zuweisung von count an long ist automatisch, da alle int-Werte hineinpassen. Der Wert bleibt gleich.',
            'Ampliação: int count armazena um inteiro e long representa uma faixa maior. Atribuir count a long é automático porque todos os int cabem. O valor original permanece igual.'
        ],0),
        card([
            'Explicit narrowing: double contains decimals, while int stores whole numbers. (int) tells Java to convert intentionally. Casting 9.75 to int produces 9 because fractional digits are truncated toward zero, not rounded.',
            'Réduction explicite : double contient des décimaux, int des entiers. (int) demande une conversion volontaire. Convertir 9.75 en int donne 9, car la fraction est tronquée vers zéro et non arrondie.',
            'Conversión reductora explícita: double contiene decimales, int enteros. (int) indica la conversión intencional. Convertir 9.75 a int produce 9 porque la fracción se trunca hacia cero, no se redondea.',
            'Narrowing esplicito: double contiene decimali, int interi. (int) indica una conversione intenzionale. Convertire 9.75 in int dà 9 perché la frazione è troncata verso zero, non arrotondata.',
            'Explizite Verengung: double kann Nachkommastellen enthalten, int speichert Ganzzahlen. (int) verlangt die Konvertierung ausdrücklich. 9.75 als int ergibt 9, weil der Bruchteil Richtung null abgeschnitten, nicht gerundet wird.',
            'Redução explícita: double contém decimais, int armazena inteiros. (int) indica conversão intencional. Converter 9.75 para int produz 9, pois a fração é truncada em direção a zero, não arredondada.'
        ],1),
        card([
            'Compound assignment: stock += 5 adds five to the current stock and stores the result back in the same variable. For int values here it behaves like stock = stock + 5. This is convenient for counting changes in a quantity.',
            'Affectation composée : stock += 5 ajoute cinq au stock actuel et réaffecte la même variable. Pour les int de cet exemple, cela équivaut à stock = stock + 5. C’est pratique pour suivre les variations.',
            'Asignación compuesta: stock += 5 añade cinco al stock actual y guarda el resultado en la misma variable. Con estos int equivale a stock = stock + 5. Es útil para contar cambios.',
            'Assegnazione composta: stock += 5 aggiunge cinque e salva il risultato nella stessa variabile. Per questi int equivale a stock = stock + 5. È utile per contare variazioni.',
            'Zusammengesetzte Zuweisung: stock += 5 addiert fünf und speichert das Ergebnis in derselben Variablen. Bei diesen int-Werten entspricht es stock = stock + 5. Das ist für Mengenänderungen praktisch.',
            'Atribuição composta: stock += 5 soma cinco e armazena na mesma variável. Para esses int equivale a stock = stock + 5. É útil para acompanhar mudanças de quantidade.'
        ],2),
        card([
            'Negative decimals truncate toward zero too: casting -9.75 to int gives -9, not -10. Math.floor instead returns the greatest whole-valued double no larger than the input. Pick the operation that matches your business rule.',
            'Les décimaux négatifs sont aussi tronqués vers zéro : -9.75 converti en int donne -9, pas -10. Math.floor renvoie au contraire le plus grand entier inférieur ou égal sous forme double. Choisissez selon la règle métier.',
            'Los decimales negativos también se truncan hacia cero: -9.75 convertido a int da -9, no -10. Math.floor devuelve el mayor valor entero double no superior a la entrada. Elige según la regla de negocio.',
            'Anche i decimali negativi sono troncati verso zero: -9.75 convertito in int dà -9, non -10. Math.floor restituisce il maggiore valore intero double non superiore all’input. Scegli secondo la regola aziendale.',
            'Negative Dezimalzahlen werden ebenfalls Richtung null abgeschnitten: -9.75 als int ergibt -9, nicht -10. Math.floor liefert den größten ganzzahligen double-Wert, der nicht größer als die Eingabe ist. Wähle passend zur Geschäftsregel.',
            'Decimais negativos também são truncados em direção a zero: -9.75 convertido em int dá -9, não -10. Math.floor retorna o maior double inteiro não superior à entrada. Escolha conforme a regra de negócio.'
        ],main('double value = -9.75;\nSystem.out.println((int) value);\nSystem.out.println(Math.floor(value));','-9\n-10.0')),
        card([
            'Cast before division: converting one operand to double before / changes the calculation itself. Converting the result afterward cannot recover a fraction already lost through integer division. This is essential for accurate averages.',
            'Convertir avant la division : convertir un opérande en double avant / change le calcul. Convertir le résultat après ne récupère pas une fraction perdue. C’est essentiel pour des moyennes correctes.',
            'Convertir antes de dividir: convertir un operando a double antes de / cambia el cálculo. Convertir después no recupera una fracción perdida. Es esencial para promedios correctos.',
            'Convertire prima della divisione: convertire un operando in double prima di / modifica il calcolo. Convertire dopo non recupera una frazione persa. È essenziale per medie corrette.',
            'Vor dem Teilen casten: Einen Operanden vor / in double umzuwandeln ändert die Rechnung selbst. Eine spätere Konvertierung kann einen verlorenen Bruchteil nicht zurückholen. Das ist für Mittelwerte wesentlich.',
            'Converter antes da divisão: converter um operando para double antes de / muda o cálculo. Converter depois não recupera a fração perdida. Isso é essencial para médias corretas.'
        ],main('int total = 7;\nint count = 2;\nSystem.out.println((double) total / count);\nSystem.out.println((double) (total / count));','3.5\n3.0')),
        card([
            'Narrowing can overflow: byte ranges from -128 to 127. A cast to byte keeps only the low eight bits, so casting 130 produces -126. Never narrow an identifier or quantity without checking its range.',
            'Une réduction peut déborder : byte va de -128 à 127. Une conversion byte ne garde que les huit bits de poids faible ; 130 devient -126. Vérifiez la plage avant de réduire un identifiant ou une quantité.',
            'Una reducción puede desbordar: byte va de -128 a 127. Un cast a byte conserva solo los ocho bits bajos, así que 130 da -126. Comprueba el rango antes de reducir un identificador o cantidad.',
            'Il narrowing può causare overflow: byte va da -128 a 127. Un cast a byte conserva solo gli otto bit meno significativi; 130 diventa -126. Controlla l’intervallo prima di ridurre un identificatore o quantità.',
            'Verengung kann überlaufen: byte reicht von -128 bis 127. Ein Cast zu byte behält die unteren acht Bits, sodass 130 zu -126 wird. Prüfe vor der Verengung einer ID oder Menge den Wertebereich.',
            'Redução pode estourar: byte vai de -128 a 127. Um cast para byte mantém somente os oito bits inferiores; 130 vira -126. Verifique a faixa antes de reduzir identificadores ou quantidades.'
        ],main('int value = 130;\nbyte small = (byte) value;\nSystem.out.println(small);','-126')),
        card([
            'Widening to a floating-point type can lose precision: a float cannot represent every int exactly. The number 16777217 becomes 16777216 when assigned to float. Use double or an appropriate integer type when exact large counts matter.',
            'Un élargissement vers un flottant peut perdre en précision : float ne représente pas exactement chaque int. 16777217 devient 16777216 en float. Préférez double ou un type entier approprié pour les grands comptes exacts.',
            'Ampliar a punto flotante puede perder precisión: float no representa todos los int exactamente. 16777217 se convierte en 16777216 al asignarlo a float. Usa double o un entero adecuado para conteos grandes exactos.',
            'Il widening a virgola mobile può perdere precisione: float non rappresenta esattamente ogni int. 16777217 diventa 16777216 quando si assegna a float. Usa double o un tipo intero adatto per conteggi grandi esatti.',
            'Erweiterung zu Gleitkomma kann Genauigkeit verlieren: float stellt nicht jeden int exakt dar. 16777217 wird bei Zuweisung an float zu 16777216. Nutze double oder einen passenden Ganzzahltyp für exakte große Mengen.',
            'Ampliar para ponto flutuante pode perder precisão: float não representa todo int exatamente. 16777217 vira 16777216 ao atribuir em float. Use double ou um inteiro adequado para contagens grandes exatas.'
        ],main('int number = 16777217;\nfloat approximate = number;\nSystem.out.println(number);\nSystem.out.println((int) approximate);','16777217\n16777216')),
        card([
            'Explicit rounding versus casting: Math.round rounds a double to the nearest long, while an int cast truncates. For 19.9 the results are 20 and 19. Requirements such as rounding a score must be stated explicitly.',
            'Arrondi contre conversion : Math.round arrondit un double au long le plus proche, tandis qu’un cast int tronque. Pour 19.9, les résultats sont 20 et 19. La règle d’arrondi d’une note doit être explicite.',
            'Redondeo frente a conversión: Math.round redondea un double al long más cercano, mientras un cast int trunca. Para 19.9 los resultados son 20 y 19. La regla de redondeo de una nota debe ser explícita.',
            'Arrotondamento e cast: Math.round arrotonda un double al long più vicino, mentre un cast int tronca. Per 19.9 i risultati sono 20 e 19. La regola di arrotondamento va esplicitata.',
            'Runden statt Cast: Math.round rundet einen double zum nächsten long, während ein int-Cast Nachkommastellen abschneidet. Für 19.9 sind die Ergebnisse 20 und 19. Rundungsregeln müssen ausdrücklich festgelegt werden.',
            'Arredondar versus converter: Math.round arredonda double para o long mais próximo, enquanto cast int trunca. Para 19.9 os resultados são 20 e 19. A regra de arredondamento precisa ser explícita.'
        ],main('double grade = 19.9;\nSystem.out.println(Math.round(grade));\nSystem.out.println((int) grade);','20\n19')),
        card([
            'Convert character codes: char holds a UTF-16 code unit. The Latin capital A has code value 65, so assigning it to int exposes that number; casting 66 to char gives B. This is not how Java parses the text "66" as a number.',
            'Convertir les codes caractères : char contient une unité UTF-16. Le A latin majuscule vaut 65 ; le convertir en int expose ce nombre et convertir 66 en char donne B. Ce n’est pas l’analyse du texte "66" comme nombre.',
            'Convertir códigos de caracteres: char almacena una unidad UTF-16. La A latina mayúscula tiene valor 65; asignarla a int muestra ese número y convertir 66 a char da B. No es lo mismo que interpretar el texto "66".',
            'Convertire codici di caratteri: char conserva un’unità UTF-16. La A latina maiuscola vale 65; assegnarla a int mostra quel numero e convertire 66 in char dà B. Non equivale a interpretare il testo "66".',
            'Zeichencodes umwandeln: char enthält eine UTF-16-Codeeinheit. Das lateinische große A hat den Wert 65; als int erscheint diese Zahl, und 66 als char ergibt B. Das ist nicht das Parsen des Textes "66".',
            'Converter códigos de caracteres: char contém uma unidade UTF-16. A letra A latina maiúscula vale 65; atribuí-la a int mostra o número e converter 66 para char produz B. Isso não é interpretar o texto "66" como número.'
        ],main("char letter = 'A';\nint code = letter;\nSystem.out.println(code);\nSystem.out.println((char) 66);",'65\nB')),
        card([
            'Safer long-to-int conversion: Math.toIntExact checks whether a long fits in int. If not, it throws ArithmeticException instead of silently wrapping. The example catches the error and prints a clear message rather than saving an incorrect identifier.',
            'Conversion long vers int sûre : Math.toIntExact vérifie si long tient dans int. Sinon, il lève ArithmeticException plutôt que de déborder silencieusement. L’exemple intercepte l’erreur et affiche un message.',
            'Conversión long a int más segura: Math.toIntExact comprueba si long cabe en int. Si no, lanza ArithmeticException en vez de desbordar en silencio. El ejemplo captura el error y muestra un mensaje.',
            'Conversione long-int sicura: Math.toIntExact verifica che long rientri in int. Altrimenti genera ArithmeticException anziché overflow silenzioso. L’esempio intercetta l’errore e mostra un messaggio.',
            'Sichere long-int-Konvertierung: Math.toIntExact prüft, ob long in int passt. Andernfalls löst es ArithmeticException statt eines stillen Überlaufs aus. Das Beispiel fängt den Fehler und gibt eine Nachricht aus.',
            'Conversão long para int segura: Math.toIntExact verifica se long cabe em int. Caso contrário lança ArithmeticException em vez de estourar silenciosamente. O exemplo captura o erro e mostra uma mensagem.'
        ],main('long id = 3000000000L;\ntry {\n    System.out.println(Math.toIntExact(id));\n} catch (ArithmeticException e) {\n    System.out.println("ID too large");\n}','ID too large')),
        card([
            'A compound assignment includes an implicit conversion: byte count = 10; count += 5 compiles, even though count + 5 is promoted to int. The += operation includes a cast back to byte, which can overflow. Separate arithmetic and range checks when precision matters.',
            'Une affectation composée inclut une conversion implicite : byte count = 10; count += 5 compile, même si count + 5 est promu en int. += rétrécit à byte et peut déborder. Vérifiez les plages lorsque la précision compte.',
            'Una asignación compuesta incluye conversión implícita: byte count = 10; count += 5 compila aunque count + 5 se promocione a int. += convierte de nuevo a byte y puede desbordar. Comprueba rangos si importa la precisión.',
            'Un’assegnazione composta include una conversione implicita: byte count = 10; count += 5 compila, anche se count + 5 è promosso a int. += riconverte a byte e può traboccare. Controlla gli intervalli quando conta la precisione.',
            'Zusammengesetzte Zuweisung enthält implizite Konvertierung: byte count = 10; count += 5 kompiliert, obwohl count + 5 zu int wird. += castet zurück zu byte und kann überlaufen. Prüfe Wertebereiche bei Genauigkeitsanforderungen.',
            'Uma atribuição composta inclui conversão implícita: byte count = 10; count += 5 compila mesmo que count + 5 seja promovido a int. += converte de volta para byte e pode estourar. Verifique intervalos quando a precisão importar.'
        ],main('byte count = 10;\ncount += 5;\nSystem.out.println(count);\ncount += 120;\nSystem.out.println(count);','15\n-121')),
        card([
            'Converting text is not a cast: "42" is a String, not a number, so (int) "42" is invalid Java. Integer.parseInt reads digits from text and returns int. This is common when converting form fields or API input.',
            'Convertir du texte n’est pas un cast : "42" est une String, pas un nombre ; (int) "42" est invalide. Integer.parseInt lit les chiffres et renvoie int. C’est courant avec les formulaires et les entrées API.',
            'Convertir texto no es un cast: "42" es String, no número; (int) "42" es Java inválido. Integer.parseInt lee los dígitos y devuelve int. Es habitual al convertir formularios o entradas API.',
            'Convertire testo non è un cast: "42" è una String, non un numero; (int) "42" non è valido. Integer.parseInt legge le cifre e restituisce int. È tipico per moduli e input API.',
            'Textkonvertierung ist kein Cast: "42" ist ein String, keine Zahl; (int) "42" ist ungültig. Integer.parseInt liest Ziffern aus Text und liefert int. Das ist bei Formular- und API-Eingaben üblich.',
            'Converter texto não é cast: "42" é String, não número; (int) "42" é inválido. Integer.parseInt lê os dígitos e retorna int. Isso é comum em formulários ou entradas de APIs.'
        ],main('String input = "42";\nint quantity = Integer.parseInt(input);\nSystem.out.println(quantity + 8);','50')),
    ],
    'jp-boolean': [
        card([
            'Combine boolean rules: && is AND, so both conditions must be true; || is OR, so at least one must be true. For an account to use a paid feature it may need to be active AND paid. An alternative rule could allow a free trial OR a paid subscription.',
            'Combiner les règles : && signifie ET, les deux conditions doivent être vraies ; || signifie OU, au moins une doit être vraie. Un compte peut devoir être actif ET payé. Une autre règle peut accepter un essai OU un abonnement.',
            'Combinar reglas: && es Y, ambas condiciones deben ser verdaderas; || es O, basta una. Una cuenta puede necesitar estar activa Y pagada. Otra regla puede admitir prueba gratuita O suscripción.',
            'Combinare regole: && è AND, entrambe devono essere vere; || è OR, ne basta una. Un account può dover essere attivo E pagato. Un’altra regola può accettare prova gratuita O abbonamento.',
            'Regeln kombinieren: && ist UND, beide Bedingungen müssen wahr sein; || ist ODER, mindestens eine genügt. Ein Konto muss etwa aktiv UND bezahlt sein. Alternativ kann Testzugang ODER Abonnement genügen.',
            'Combinar regras: && é E, ambas precisam ser verdadeiras; || é OU, pelo menos uma precisa. Uma conta pode precisar estar ativa E paga. Outra regra pode permitir teste OU assinatura paga.'
        ],0),
        card([
            'Negation: ! reverses a boolean. If blocked is false then !blocked is true, so a valid application can express the rule in the positive form canLogin. A second ! reverses the result again.',
            'Négation : ! inverse un boolean. Si blocked vaut false, !blocked vaut true ; une application peut donc exprimer canLogin positivement. Un second ! inverse de nouveau le résultat.',
            'Negación: ! invierte un boolean. Si blocked es false, !blocked es true, lo que permite expresar canLogin de forma positiva. Otro ! vuelve a invertir el resultado.',
            'Negazione: ! inverte un boolean. Se blocked è false, !blocked è true e si può esprimere canLogin in positivo. Un secondo ! inverte di nuovo il risultato.',
            'Negation: ! kehrt einen boolean um. Ist blocked false, ist !blocked true; so kann canLogin positiv ausgedrückt werden. Ein zweites ! kehrt erneut um.',
            'Negação: ! inverte um boolean. Se blocked é false, !blocked é true, permitindo expressar canLogin positivamente. Um segundo ! inverte novamente.'
        ],1),
        card([
            'Relational operators: >= means greater than or equal; == tests equality. Java returns a boolean for every comparison. At an age limit of 18, >= accepts exactly 18, while > would exclude it.',
            'Opérateurs relationnels : >= signifie supérieur ou égal ; == teste l’égalité. Java renvoie un boolean pour chaque comparaison. À une limite d’âge de 18 ans, >= accepte exactement 18 alors que > l’exclut.',
            'Operadores relacionales: >= significa mayor o igual; == comprueba igualdad. Java devuelve un boolean por cada comparación. Con límite de edad 18, >= acepta exactamente 18 y > lo excluye.',
            'Operatori relazionali: >= significa maggiore o uguale; == verifica uguaglianza. Java restituisce un boolean per ogni confronto. Con limite di età 18, >= accetta esattamente 18 mentre > lo esclude.',
            'Vergleichsoperatoren: >= bedeutet größer oder gleich; == prüft Gleichheit. Java gibt bei jedem Vergleich einen boolean zurück. Bei einem Mindestalter von 18 akzeptiert >= genau 18, > würde es ausschließen.',
            'Operadores relacionais: >= significa maior ou igual; == compara igualdade. Java retorna boolean para toda comparação. Com limite de idade 18, >= aceita exatamente 18, enquanto > exclui.'
        ],2),
        card([
            'Compare boundaries: <= includes equality and < excludes equality. A hotel can accept a reservation when guests <= capacity, including a group that exactly fills the room. Test both operators at the boundary.',
            'Comparer les limites : <= inclut l’égalité et < l’exclut. Un hôtel peut accepter une réservation si guests <= capacity, même si le groupe remplit exactement la chambre. Testez les deux à la limite.',
            'Comparar límites: <= incluye igualdad y < la excluye. Un hotel acepta una reserva cuando guests <= capacity, incluso si llena exactamente la habitación. Prueba ambos en el límite.',
            'Confrontare limiti: <= include uguaglianza e < la esclude. Un hotel può accettare una prenotazione se guests <= capacity, anche a capienza esatta. Prova entrambi al limite.',
            'Grenzen vergleichen: <= schließt Gleichheit ein, < nicht. Ein Hotel kann buchen, wenn guests <= capacity, auch wenn das Zimmer genau voll wird. Teste beide an der Grenze.',
            'Comparar limites: <= inclui igualdade e < exclui. Um hotel pode aceitar reserva se guests <= capacity, inclusive quando lota exatamente o quarto. Teste ambos no limite.'
        ],main('int guests = 4;\nint capacity = 4;\nSystem.out.println(guests <= capacity);\nSystem.out.println(guests < capacity);','true\nfalse')),
        card([
            'Assignment is not comparison: = changes a variable; == asks whether values are equal; != asks whether they differ. An assignment used by mistake inside a boolean condition can change program state. Use clear expressions and verify their results.',
            'Affectation et comparaison : = change une variable ; == teste l’égalité ; != teste la différence. Une affectation utilisée par erreur dans une condition booléenne peut changer l’état du programme. Vérifiez vos expressions.',
            'Asignar no es comparar: = cambia una variable; == pregunta si dos valores son iguales; != si difieren. Una asignación por error dentro de una condición booleana puede cambiar el estado. Verifica las expresiones.',
            'Assegnazione e confronto: = cambia una variabile; == verifica uguaglianza; != verifica differenza. Un’assegnazione errata in una condizione booleana può cambiare lo stato. Verifica le espressioni.',
            'Zuweisung ist kein Vergleich: = ändert eine Variable; == prüft Gleichheit; != prüft Ungleichheit. Eine versehentliche Zuweisung in einer booleschen Bedingung kann den Zustand ändern. Prüfe die Ausdrücke.',
            'Atribuição não é comparação: = muda a variável; == verifica igualdade; != verifica diferença. Uma atribuição acidental em condição booleana pode mudar o estado. Verifique as expressões.'
        ],main('int status = 1;\nSystem.out.println(status == 1);\nSystem.out.println(status != 1);\nstatus = 2;\nSystem.out.println(status == 1);','true\nfalse\nfalse')),
        card([
            'String equality: == checks reference identity for two Strings, not text content. Use equals to compare the actual text. Two separately created String objects can contain exactly the same word without being the same object.',
            'Égalité des String : == compare l’identité des références, pas leur texte. Utilisez equals pour comparer le contenu. Deux objets String distincts peuvent contenir exactement le même mot.',
            'Igualdad de String: == compara identidad de referencias, no contenido. Usa equals para comparar el texto. Dos objetos String distintos pueden contener exactamente la misma palabra.',
            'Uguaglianza String: == verifica identità dei riferimenti, non contenuto. Usa equals per confrontare il testo. Due oggetti String distinti possono contenere la stessa parola.',
            'String-Gleichheit: == prüft Referenzidentität, nicht Textinhalt. Nutze equals für den Inhalt. Zwei getrennte String-Objekte können dasselbe Wort enthalten.',
            'Igualdade String: == verifica identidade das referências, não texto. Use equals para o conteúdo. Dois objetos String distintos podem conter exatamente a mesma palavra.'
        ],main('String first = new String("ADMIN");\nString second = new String("ADMIN");\nSystem.out.println(first == second);\nSystem.out.println(first.equals(second));','false\ntrue')),
        card([
            'Short-circuit AND: Java stops evaluating && when the left condition is false. This makes a null check useful before calling a method on a reference. With name equal to null, the second expression never runs and no NullPointerException occurs.',
            'ET à court-circuit : Java arrête && lorsque la gauche est fausse. On peut vérifier null avant d’appeler une méthode. Si name est null, la seconde expression ne s’exécute pas et évite NullPointerException.',
            'Y de cortocircuito: Java detiene && si la izquierda es falsa. Esto permite comprobar null antes de llamar un método. Si name es null, la segunda expresión no se ejecuta y evita NullPointerException.',
            'AND a corto circuito: Java interrompe && se il lato sinistro è falso. È utile verificare null prima di chiamare un metodo. Con name null, la seconda espressione non viene eseguita e si evita NullPointerException.',
            'Kurzschluss-UND: Java beendet &&, wenn links false ist. So kann null vor einem Methodenaufruf geprüft werden. Bei name null wird rechts nicht ausgeführt und NullPointerException vermieden.',
            'E de curto-circuito: Java interrompe && quando a esquerda é falsa. Isso permite verificar null antes de chamar um método. Com name null, a segunda expressão não executa e evita NullPointerException.'
        ],main('String name = null;\nboolean valid = name != null && !name.isBlank();\nSystem.out.println(valid);','false')),
        card([
            'Short-circuit OR: when the left side of || is true, Java does not evaluate the right side. Here the administrator has access; checkSubscription is not called. Avoid placing essential side effects inside a short-circuited expression.',
            'OU à court-circuit : si la gauche de || est vraie, Java n’évalue pas la droite. Ici l’administrateur a accès ; checkSubscription n’est pas appelée. Évitez les actions indispensables dans une expression à court-circuit.',
            'O de cortocircuito: cuando la izquierda de || es verdadera, Java no evalúa la derecha. Aquí el administrador tiene acceso; checkSubscription no se llama. Evita efectos esenciales dentro de expresiones de cortocircuito.',
            'OR a corto circuito: se la sinistra di || è vera, Java non valuta la destra. Qui l’amministratore ha accesso e checkSubscription non viene chiamato. Evita effetti essenziali nelle espressioni a corto circuito.',
            'Kurzschluss-ODER: Ist links von || true, wird rechts nicht ausgewertet. Hier hat der Administrator Zugriff und checkSubscription wird nicht aufgerufen. Vermeide wichtige Seiteneffekte in Kurzschlussausdrücken.',
            'OU de curto-circuito: quando a esquerda de || é verdadeira, Java não avalia a direita. Aqui o administrador possui acesso e checkSubscription não é chamado. Evite efeitos essenciais em expressões de curto-circuito.'
        ],main('boolean admin = true;\nSystem.out.println(admin || checkSubscription());','true','static boolean checkSubscription() {\n    System.out.println("Subscription checked");\n    return false;\n}')),
        card([
            'Boolean precedence: && is evaluated before ||. Parentheses can change the business meaning of combined access rules. Compare admin || (active && paid) with (admin || active) && paid and predict what happens to an unpaid administrator.',
            'Priorité booléenne : && est évalué avant ||. Les parenthèses changent le sens métier des règles. Comparez admin || (active && paid) à (admin || active) && paid pour un administrateur non payé.',
            'Precedencia booleana: && se evalúa antes que ||. Los paréntesis cambian el significado de negocio. Compara admin || (active && paid) con (admin || active) && paid para un administrador sin pago.',
            'Precedenza booleana: && si valuta prima di ||. Le parentesi cambiano il significato aziendale. Confronta admin || (active && paid) con (admin || active) && paid per un amministratore non pagante.',
            'Boolesche Rangfolge: && wird vor || ausgewertet. Klammern ändern die Bedeutung der Zugriffsregel. Vergleiche admin || (active && paid) mit (admin || active) && paid für einen unbezahlten Administrator.',
            'Precedência booleana: && avalia antes de ||. Parênteses podem mudar a regra de negócio. Compare admin || (active && paid) com (admin || active) && paid para um administrador não pagante.'
        ],main('boolean admin = true;\nboolean active = false;\nboolean paid = false;\nSystem.out.println(admin || active && paid);\nSystem.out.println((admin || active) && paid);','true\nfalse')),
        card([
            'Inclusive range: a score must be at least zero AND at most 100. The expression score >= 0 && score <= 100 expresses both limits explicitly. Java does not support a chained numerical comparison like 0 <= score <= 100.',
            'Plage inclusive : une note doit être au moins zéro ET au plus 100. score >= 0 && score <= 100 exprime les deux limites. Java ne permet pas une comparaison chaînée comme 0 <= score <= 100.',
            'Rango inclusivo: una nota debe ser al menos cero Y como máximo 100. score >= 0 && score <= 100 expresa ambos límites. Java no admite comparaciones numéricas encadenadas como 0 <= score <= 100.',
            'Intervallo inclusivo: un punteggio deve essere almeno zero E al massimo 100. score >= 0 && score <= 100 esprime entrambi i limiti. Java non supporta confronti concatenati come 0 <= score <= 100.',
            'Inklusiver Bereich: Eine Punktzahl muss mindestens null UND höchstens 100 sein. score >= 0 && score <= 100 drückt beide Grenzen aus. Java unterstützt keine verketteten Vergleiche wie 0 <= score <= 100.',
            'Intervalo inclusivo: uma nota deve ser pelo menos zero E no máximo 100. score >= 0 && score <= 100 expressa os dois limites. Java não suporta comparação encadeada como 0 <= score <= 100.'
        ],main('int score = 100;\nSystem.out.println(score >= 0 && score <= 100);\nscore = 101;\nSystem.out.println(score >= 0 && score <= 100);','true\nfalse')),
        card([
            'Exclusive OR: ^ between two boolean values returns true when exactly one is true. Unlike ||, it returns false when both are true; both operands are evaluated. This can express a choice between two mutually exclusive options.',
            'OU exclusif : ^ entre deux boolean renvoie true si exactement un est vrai. Contrairement à ||, il renvoie false si les deux sont vrais ; les deux opérandes sont évalués. Il exprime un choix exclusif.',
            'O exclusivo: ^ entre dos boolean devuelve true si exactamente uno es verdadero. A diferencia de ||, devuelve false si ambos son verdaderos; ambos se evalúan. Expresa una elección exclusiva.',
            'OR esclusivo: ^ tra due boolean restituisce true se esattamente uno è vero. A differenza di ||, dà false se entrambi sono veri; entrambi vengono valutati. Esprime una scelta esclusiva.',
            'Exklusives ODER: ^ zwischen zwei boolean-Werten ist true, wenn genau einer true ist. Anders als || ist es bei zwei true-Werten false; beide Operanden werden ausgewertet. Das drückt eine exklusive Auswahl aus.',
            'OU exclusivo: ^ entre dois boolean retorna true quando exatamente um é verdadeiro. Ao contrário de ||, retorna false se ambos forem verdadeiros; os dois operandos são avaliados. Expressa escolha exclusiva.'
        ],main('System.out.println(true ^ false);\nSystem.out.println(true ^ true);\nSystem.out.println(true || true);','true\nfalse\ntrue')),
        card([
            'Name business rules: build canShip from meaningful boolean variables such as paid, inStock and addressValid. A named result is easier to read, test and reuse than repeating a long expression. Change one value and check whether shipping remains allowed.',
            'Nommer les règles métier : construisez canShip à partir de paid, inStock et addressValid. Un résultat nommé est plus lisible, testable et réutilisable qu’une expression répétée. Modifiez une valeur et vérifiez l’autorisation d’expédier.',
            'Nombrar reglas de negocio: construye canShip con paid, inStock y addressValid. Un resultado con nombre es más legible, comprobable y reutilizable que repetir una expresión larga. Cambia un valor y verifica el permiso.',
            'Nominare regole aziendali: crea canShip da paid, inStock e addressValid. Un risultato nominato è più leggibile, testabile e riutilizzabile di un’espressione ripetuta. Cambia un valore e verifica il permesso.',
            'Geschäftsregeln benennen: Erstelle canShip aus paid, inStock und addressValid. Ein benanntes Ergebnis ist lesbarer, testbar und wiederverwendbar. Ändere einen Wert und prüfe, ob Versand weiterhin erlaubt ist.',
            'Nomear regras de negócio: construa canShip com paid, inStock e addressValid. Um resultado nomeado é mais legível, testável e reutilizável que uma expressão repetida. Mude um valor e verifique a autorização.'
        ],main('boolean paid = true;\nboolean inStock = true;\nboolean addressValid = false;\nboolean canShip = paid && inStock && addressValid;\nSystem.out.println("Can ship: " + canShip);','Can ship: false')),
    ],
    'jp-string': [
        card([
            'Convert a number into text: String.valueOf(38) creates the String "38". It is called on the String class because valueOf is static, so no String object needs to be created first. This is useful for creating a message or displaying data.',
            'Convertir un nombre en texte : String.valueOf(38) crée la String "38". valueOf est statique, donc on l’appelle sur la classe String sans créer d’objet auparavant. Cela est utile pour afficher des données.',
            'Convertir números a texto: String.valueOf(38) crea el String "38". valueOf es estático y se llama en la clase String, sin crear antes un objeto. Sirve para mostrar datos o crear mensajes.',
            'Convertire numeri in testo: String.valueOf(38) crea la String "38". valueOf è statico, quindi si chiama sulla classe String senza creare prima un oggetto. È utile per mostrare dati o creare messaggi.',
            'Zahlen in Text umwandeln: String.valueOf(38) erstellt den String "38". valueOf ist statisch, also wird es auf der Klasse String aufgerufen. Das ist für die Datenausgabe und Nachrichten praktisch.',
            'Converter número em texto: String.valueOf(38) cria a String "38". valueOf é estático e chamado na classe String, sem criar um objeto antes. Isso é útil para exibir dados e montar mensagens.'
        ],0),
        card([
            'Default primitive values: Java initializes new array slots and class fields automatically. Every element of new int[2] starts at zero, and an uninitialized boolean field starts as false. You can change these defaults after initialization.',
            'Valeurs primitives par défaut : Java initialise automatiquement les cases des tableaux et les champs de classe. Chaque élément de new int[2] vaut zéro et un champ boolean non initialisé vaut false. Vous pouvez modifier ces valeurs ensuite.',
            'Valores primitivos predeterminados: Java inicializa automáticamente elementos de arrays y campos de clase. Cada elemento de new int[2] empieza en cero y un campo boolean no inicializado en false. Puedes cambiar los valores después.',
            'Valori primitivi predefiniti: Java inizializza automaticamente elementi degli array e campi di classe. Ogni elemento di new int[2] parte da zero e un campo boolean non inizializzato da false. Puoi modificarli dopo.',
            'Primitive Standardwerte: Java initialisiert Array-Elemente und Klassenfelder automatisch. Jedes Element von new int[2] beginnt bei null und ein nicht initialisiertes boolean-Feld bei false. Diese Werte lassen sich später ändern.',
            'Valores primitivos padrão: Java inicializa automaticamente elementos de arrays e campos de classe. Cada elemento de new int[2] começa em zero e um campo boolean não inicializado em false. Você pode alterar depois.'
        ],1),
        card([
            'Default references: a String field that has no initializer starts as null. This means the variable does not point to a String object, not that it contains empty text. Check a potentially null reference before calling its methods.',
            'Références par défaut : un champ String sans initialiseur commence à null. La variable ne pointe vers aucun objet String ; ce n’est pas un texte vide. Vérifiez une référence potentiellement null avant ses méthodes.',
            'Referencias predeterminadas: un campo String sin inicializador empieza en null. No apunta a un objeto String, lo que no equivale a texto vacío. Comprueba referencias posiblemente nulas antes de llamar sus métodos.',
            'Riferimenti predefiniti: un campo String senza inizializzatore parte da null. Non punta a un oggetto String, che non equivale a testo vuoto. Controlla i riferimenti potenzialmente null prima dei metodi.',
            'Standardreferenzen: Ein String-Feld ohne Initialisierer beginnt mit null. Die Variable verweist auf kein String-Objekt, nicht auf leeren Text. Prüfe mögliche null-Referenzen vor Methodenaufrufen.',
            'Referências padrão: um campo String sem inicializador começa como null. Não aponta para um objeto String, diferente de texto vazio. Verifique referências possivelmente nulas antes de chamar métodos.'
        ],2),
        card([
            'String conversion versus numeric calculation: after String.valueOf, + concatenates instead of adding. Use a numeric variable for calculations and convert to String only when displaying it. In this example "30" + 2 produces "302", but 30 + 2 produces 32.',
            'Conversion String et calcul numérique : après String.valueOf, + concatène au lieu d’additionner. Calculez avec une variable numérique et convertissez en String seulement pour l’affichage. "30" + 2 donne "302", mais 30 + 2 donne 32.',
            'Conversión String frente a cálculo: después de String.valueOf, + concatena en vez de sumar. Usa números para calcular y convierte a String al mostrar. "30" + 2 da "302", pero 30 + 2 da 32.',
            'Conversione String e calcolo: dopo String.valueOf, + concatena anziché sommare. Calcola con numeri e converti in String solo per mostrare. "30" + 2 dà "302", ma 30 + 2 dà 32.',
            'String-Konvertierung und Rechnung: Nach String.valueOf verkettet + statt zu addieren. Rechne numerisch und wandle erst zur Ausgabe in String um. "30" + 2 ergibt "302", 30 + 2 ergibt 32.',
            'Conversão String versus cálculo: após String.valueOf, + concatena em vez de somar. Calcule com números e converta em String apenas ao exibir. "30" + 2 produz "302", mas 30 + 2 produz 32.'
        ],main('int quantity = 30;\nString text = String.valueOf(quantity);\nSystem.out.println(text + 2);\nSystem.out.println(quantity + 2);','302\n32')),
        card([
            'Reverse conversion with parseInt: String.valueOf changes a number to text, while Integer.parseInt reads integer digits from a String. The returned int can be used in arithmetic. Invalid text needs validation or exception handling.',
            'Conversion inverse avec parseInt : String.valueOf transforme un nombre en texte, tandis que Integer.parseInt lit les chiffres d’une String. Le int renvoyé permet les calculs. Un texte invalide nécessite validation ou gestion d’exception.',
            'Conversión inversa con parseInt: String.valueOf cambia un número a texto; Integer.parseInt lee dígitos de un String. El int devuelto permite calcular. Texto inválido requiere validación o manejo de excepciones.',
            'Conversione inversa con parseInt: String.valueOf converte un numero in testo, Integer.parseInt legge cifre da una String. L’int restituito consente calcoli. Il testo non valido richiede validazione o gestione eccezioni.',
            'Rückkonvertierung mit parseInt: String.valueOf macht eine Zahl zu Text, Integer.parseInt liest Ziffern aus einem String. Der int-Rückgabewert erlaubt Rechnungen. Ungültiger Text erfordert Prüfung oder Fehlerbehandlung.',
            'Conversão inversa com parseInt: String.valueOf converte número em texto; Integer.parseInt lê dígitos de uma String. O int retornado serve para cálculos. Texto inválido exige validação ou tratamento de exceções.'
        ],main('String input = "150";\nint quantity = Integer.parseInt(input);\nSystem.out.println(quantity + 50);','200')),
        card([
            'Convert several primitive types: String.valueOf has overloaded methods for boolean, char, int, long, float and double. Each returns a String representation of the supplied value. Check how true and 12.5 appear when converted.',
            'Convertir plusieurs primitives : String.valueOf propose plusieurs surcharges pour boolean, char, int, long, float et double. Chacune renvoie la représentation String de sa valeur. Observez true et 12.5 après conversion.',
            'Convertir varios primitivos: String.valueOf tiene métodos sobrecargados para boolean, char, int, long, float y double. Cada uno devuelve su representación String. Observa true y 12.5 al convertirlos.',
            'Convertire più primitivi: String.valueOf ha overload per boolean, char, int, long, float e double. Ognuno restituisce una rappresentazione String. Osserva true e 12.5 convertiti.',
            'Mehrere primitive Typen konvertieren: String.valueOf ist für boolean, char, int, long, float und double überladen. Jede Variante liefert eine String-Darstellung. Beobachte true und 12.5 nach der Umwandlung.',
            'Converter vários primitivos: String.valueOf possui sobrecargas para boolean, char, int, long, float e double. Cada uma retorna representação String. Observe true e 12.5 convertidos.'
        ],main('String enabled = String.valueOf(true);\nString price = String.valueOf(12.5);\nSystem.out.println(enabled + ": " + price);','true: 12.5')),
        card([
            'The default values of numeric and boolean fields: integers are zero, floating-point values are positive zero, and boolean is false. These defaults apply to both static and instance fields, not automatically to local variables inside methods. Use explicit initializers when the business rule requires a different starting state.',
            'Valeurs par défaut des champs : entiers à zéro, flottants à zéro positif et boolean à false. Cela concerne les champs statiques et d’instance, pas les variables locales. Initialisez explicitement si la règle métier exige un autre état.',
            'Valores predeterminados de campos: enteros en cero, flotantes en cero positivo y boolean en false. Aplica a campos estáticos y de instancia, no a variables locales. Inicializa explícitamente si el negocio requiere otro estado.',
            'Valori predefiniti dei campi: interi a zero, decimali a zero positivo e boolean a false. Vale per campi statici e di istanza, non per variabili locali. Inizializza esplicitamente per stati aziendali diversi.',
            'Standardwerte von Feldern: Ganzzahlen null, Gleitkommazahlen positive null und boolean false. Das gilt für statische und Instanzfelder, nicht automatisch für lokale Variablen. Initialisiere explizit, wenn die Geschäftsregel etwas anderes verlangt.',
            'Valores padrão dos campos: inteiros zero, ponto flutuante zero positivo e boolean false. Vale para campos estáticos e de instância, não para variáveis locais. Inicialize explicitamente se a regra de negócio exigir outro estado.'
        ],main('System.out.println(quantity);\nSystem.out.println(price);\nSystem.out.println(active);','0\n0.0\nfalse','static int quantity;\nstatic double price;\nstatic boolean active;')),
        card([
            'The default of a char is the zero code unit, not a blank space. Printing it directly may look like nothing, so cast it to int to inspect its code value. A regular space has code value 32.',
            'La valeur char par défaut est l’unité de code zéro, pas un espace. Son affichage direct peut sembler vide, donc convertissez en int pour lire son code. Un espace ordinaire vaut 32.',
            'El char predeterminado es la unidad de código cero, no un espacio. Imprimirlo directamente puede parecer vacío; conviértelo a int para ver su código. Un espacio normal vale 32.',
            'Il char predefinito è l’unità di codice zero, non uno spazio. Stamparlo può sembrare vuoto; convertilo in int per vedere il codice. Uno spazio normale vale 32.',
            'Der char-Standardwert ist die Codeeinheit null, kein Leerzeichen. Direkte Ausgabe kann leer wirken; caste zu int, um den Code zu sehen. Ein normales Leerzeichen hat den Wert 32.',
            'O char padrão é a unidade de código zero, não um espaço. Imprimi-lo diretamente pode parecer vazio; converta para int para ver o código. Um espaço comum vale 32.'
        ],main("System.out.println((int) letter);\nSystem.out.println((int) ' ');",'0\n32','static char letter;')),
        card([
            'Local variables must be assigned: int count declared inside main has no automatic starting value. Trying to read it before an assignment is a compilation error. This program initializes count before printing it; uncommenting an early read would fail.',
            'Les variables locales doivent être affectées : int count déclaré dans main n’a pas de valeur initiale automatique. Le lire avant affectation est une erreur de compilation. Ce programme initialise count avant l’affichage.',
            'Las variables locales deben asignarse: int count dentro de main no tiene valor inicial automático. Leerlo antes de asignar produce error de compilación. El programa inicializa count antes de imprimir.',
            'Le variabili locali devono essere assegnate: int count in main non ha valore iniziale automatico. Leggerlo prima dell’assegnazione è un errore di compilazione. Il programma inizializza count prima di stampare.',
            'Lokale Variablen müssen zugewiesen werden: int count in main hat keinen automatischen Anfangswert. Lesen vor der Zuweisung ist ein Compilerfehler. Dieses Programm initialisiert count vor der Ausgabe.',
            'Variáveis locais precisam receber valor: int count dentro de main não tem valor inicial automático. Ler antes de atribuir causa erro de compilação. O programa inicializa count antes de imprimir.'
        ],main('int count;\n// System.out.println(count); // not initialized\ncount = 5;\nSystem.out.println(count);','5')),
        card([
            'Reference arrays start with null elements: new String[2] creates an array object with two slots, not two String objects. Assigning names[0] fills only that slot. Validate a slot before using a String method on it.',
            'Les tableaux de références commencent avec des éléments null : new String[2] crée un tableau à deux cases, pas deux objets String. Affecter names[0] remplit seulement cette case. Vérifiez avant d’utiliser une méthode String.',
            'Los arrays de referencias empiezan con elementos null: new String[2] crea un array con dos posiciones, no dos objetos String. Asignar names[0] llena solo esa posición. Comprueba antes de usar un método String.',
            'Gli array di riferimenti iniziano con elementi null: new String[2] crea un array con due posizioni, non due oggetti String. Assegnare names[0] riempie solo quella posizione. Controlla prima dei metodi String.',
            'Referenzarrays beginnen mit null-Elementen: new String[2] erstellt ein Array mit zwei Plätzen, keine zwei String-Objekte. Die Zuweisung an names[0] füllt nur diesen Platz. Prüfe vor String-Methodenaufrufen.',
            'Arrays de referências começam com elementos null: new String[2] cria um array de duas posições, não dois objetos String. Atribuir names[0] preenche só aquela posição. Verifique antes de chamar método String.'
        ],main('String[] names = new String[2];\nnames[0] = "Maya";\nSystem.out.println(names[0]);\nSystem.out.println(names[1]);','Maya\nnull')),
        card([
            'Null, empty and blank mean different things. null means no object; "" is a String of length zero; "  " has two spaces and is blank but not empty. A registration form often needs to reject all three as a missing name.',
            'null, vide et blanc sont différents. null signifie aucun objet ; "" est une String de longueur zéro ; "  " contient deux espaces, blanche mais non vide. Un formulaire doit souvent rejeter ces trois cas comme nom manquant.',
            'null, vacío y en blanco significan cosas distintas. null significa ningún objeto; "" es String de longitud cero; "  " contiene dos espacios y está en blanco pero no vacío. Un formulario suele rechazar los tres como nombre ausente.',
            'null, vuoto e bianco sono diversi. null significa nessun oggetto; "" è una String lunga zero; "  " contiene due spazi ed è blank ma non vuota. Un modulo spesso deve rifiutare tutti e tre come nome mancante.',
            'null, leer und blank sind verschieden. null bedeutet kein Objekt; "" ist ein String mit Länge null; "  " enthält zwei Leerzeichen und ist blank, aber nicht leer. Ein Registrierungsformular sollte alle drei als fehlenden Namen ablehnen.',
            'null, vazio e branco são diferentes. null significa nenhum objeto; "" é String de tamanho zero; "  " tem dois espaços e está em branco mas não vazia. Um formulário geralmente rejeita os três como nome ausente.'
        ],main('String missing = null;\nString empty = "";\nString blank = "  ";\nSystem.out.println(missing == null);\nSystem.out.println(empty.isEmpty());\nSystem.out.println(blank.isEmpty());\nSystem.out.println(blank.isBlank());','true\ntrue\nfalse\ntrue')),
        card([
            'Override defaults with explicit initialization: a boolean field can begin true when the business rule says that a new account is active. A String field initialized to "PENDING" is not null. An explicit value communicates the intended state to maintainers.',
            'Remplacer les valeurs par défaut : un champ boolean peut commencer à true si la règle métier veut qu’un nouveau compte soit actif. Un champ String initialisé à "PENDING" n’est pas null. La valeur explicite communique l’état prévu.',
            'Reemplazar valores predeterminados: un campo boolean puede empezar true si un nuevo usuario debe estar activo. Un campo String inicializado a "PENDING" no es null. La inicialización explícita comunica el estado previsto.',
            'Sostituire i valori predefiniti: un campo boolean può partire true se un nuovo account deve essere attivo. Un campo String inizializzato a "PENDING" non è null. Un valore esplicito comunica lo stato previsto.',
            'Standardwerte überschreiben: Ein boolean-Feld kann mit true beginnen, wenn ein neues Konto aktiv sein soll. Ein mit "PENDING" initialisiertes String-Feld ist nicht null. Explizite Werte verdeutlichen den beabsichtigten Zustand.',
            'Substituir valores padrão: um campo boolean pode iniciar true se a regra disser que uma conta nova está ativa. Um campo String inicializado com "PENDING" não é null. O valor explícito comunica o estado pretendido.'
        ],main('System.out.println(active);\nSystem.out.println(status);','true\nPENDING','static boolean active = true;\nstatic String status = "PENDING";')),
    ],
    'jp-scanner': Array.from({length:12},(_,i)=>keep(i)),
} satisfies ExpansionPack;

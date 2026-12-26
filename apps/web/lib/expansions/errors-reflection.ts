import {card,main,program,util,type ExpansionPack} from './types';

const reflect='import java.lang.reflect.*;\nimport java.util.*;';
const annotations='import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;';
const account='static class InsufficientBalanceException extends Exception {}\nstatic class Account {\n    private int balance = 500;\n    public void withdraw(int amount) throws InsufficientBalanceException {\n        if (amount <= 0 || amount > balance) throw new InsufficientBalanceException();\n        balance -= amount;\n    }\n    public int getBalance() { return balance; }\n}';
const tracked='static class DemoResource implements AutoCloseable {\n    private final String name;\n    DemoResource(String name) { this.name = name; }\n    public void close() { System.out.println("Close " + name); }\n}';

export default {
'jp-catch': [
card([
'Invalid numeric input: Integer.parseInt expects a string representing a whole number within int range. When "abc" cannot be converted, Java jumps to the matching NumberFormatException handler and prints a friendly message instead of terminating.',
'Saisie numérique invalide : Integer.parseInt attend un texte représentant un entier dans la plage de int. Lorsque "abc" ne peut pas être converti, Java passe au gestionnaire NumberFormatException et affiche un message utile au lieu de s’arrêter.',
'Entrada numérica no válida: Integer.parseInt espera un texto que represente un entero dentro del rango de int. Cuando "abc" no se puede convertir, Java salta al bloque NumberFormatException y muestra un mensaje útil en vez de terminar.',
'Input numerico non valido: Integer.parseInt richiede una stringa con un intero nell’intervallo di int. Se "abc" non è convertibile, Java passa al gestore NumberFormatException e stampa un messaggio utile anziché terminare.',
'Ungültige Zahleneingabe: Integer.parseInt erwartet einen Text mit einer Ganzzahl im int-Bereich. Bei "abc" springt Java zum passenden NumberFormatException-Handler und zeigt eine hilfreiche Meldung statt abzubrechen.',
'Entrada numérica inválida: Integer.parseInt espera um texto que represente um inteiro dentro da faixa de int. Se "abc" não puder ser convertido, Java vai ao bloco NumberFormatException e exibe uma mensagem útil em vez de encerrar.'
],0),
card([
'Integer division by zero: Java cannot compute 10 / 0 using int operands, so it throws ArithmeticException at that instruction. Catching that specific exception gives the user a clear explanation; the attempted println never executes.',
'Division entière par zéro : Java ne peut pas calculer 10 / 0 avec des opérandes int, donc il lance ArithmeticException à cette instruction. Le catch fournit une explication claire ; le println tenté ne s’exécute pas.',
'División entera por cero: Java no puede calcular 10 / 0 con operandos int, así que lanza ArithmeticException en esa instrucción. El catch da una explicación clara; el println que se intentaba ejecutar no se completa.',
'Divisione intera per zero: Java non può calcolare 10 / 0 con operandi int e lancia ArithmeticException in quella istruzione. Il catch dà una spiegazione chiara; il println tentato non viene eseguito.',
'Ganzzahldivision durch null: Java kann 10 / 0 mit int-Operanden nicht berechnen und wirft dort ArithmeticException. Der catch-Block erklärt den Fehler; der versuchte println wird nicht ausgeführt.',
'Divisão inteira por zero: Java não consegue calcular 10 / 0 com operandos int e lança ArithmeticException nessa instrução. O catch fornece uma explicação clara; o println tentado não é executado.'
],1),
card([
'Catch the specific problem: a catch block should describe the operation that failed, such as converting a quantity. Catching NumberFormatException rather than every Exception avoids accidentally hiding unrelated programming errors.',
'Intercepter précisément le problème : un catch doit décrire l’opération qui a échoué, comme la conversion d’une quantité. Intercepter NumberFormatException au lieu de toute Exception évite de masquer d’autres erreurs de programmation.',
'Capturar el problema específico: un catch debe describir la operación fallida, como convertir una cantidad. Capturar NumberFormatException en lugar de cualquier Exception evita ocultar errores de programación no relacionados.',
'Intercetta il problema specifico: il catch dovrebbe descrivere l’operazione fallita, ad esempio la conversione di una quantità. Intercettare NumberFormatException invece di ogni Exception evita di nascondere errori di programmazione estranei.',
'Gezielt abfangen: Ein catch sollte die fehlgeschlagene Operation benennen, etwa die Umwandlung einer Menge. NumberFormatException statt jeder Exception abzufangen verhindert, dass andere Programmierfehler verborgen werden.',
'Capture o problema específico: o catch deve descrever a operação que falhou, como converter uma quantidade. Capturar NumberFormatException em vez de toda Exception evita esconder erros de programação não relacionados.'
],2),
card([
'Successful try: when parsing succeeds, all statements in the try block run normally. The catch block is skipped, so only the calculated value and the final continuation message appear.',
'Try réussi : si la conversion réussit, toutes les instructions du try s’exécutent normalement. Le catch est ignoré ; seuls la valeur calculée et le message final apparaissent.',
'Try exitoso: cuando la conversión funciona, todas las instrucciones del try se ejecutan normalmente. El catch se omite y solo aparecen el valor calculado y el mensaje final.',
'Try riuscito: quando la conversione funziona, tutte le istruzioni del try vengono eseguite normalmente. Il catch viene saltato e compaiono soltanto il valore calcolato e il messaggio finale.',
'Erfolgreiches try: Wenn die Umwandlung gelingt, laufen alle Anweisungen im try normal ab. Der catch-Block wird übersprungen; nur der berechnete Wert und die Abschlussmeldung erscheinen.',
'Try bem-sucedido: quando a conversão funciona, todas as instruções do try executam normalmente. O catch é ignorado; aparecem apenas o valor calculado e a mensagem final.'
],main('try {\n    int value = Integer.parseInt("5");\n    System.out.println(100 / value);\n} catch (NumberFormatException e) {\n    System.out.println("Invalid number");\n}\nSystem.out.println("Continue");','20\nContinue')),
card([
'After a handled exception: statements remaining inside the failing try block are skipped. The program can continue after catch, which lets an application recover and process the next request.',
'Après une exception traitée : les instructions restantes du try sont ignorées. Le programme peut continuer après le catch, ce qui permet à une application de récupérer et de traiter la prochaine demande.',
'Después de una excepción gestionada: se omiten las instrucciones restantes del try que falló. El programa puede continuar después del catch y procesar la siguiente solicitud.',
'Dopo un’eccezione gestita: le istruzioni rimanenti del try vengono saltate. Il programma può proseguire dopo il catch e gestire la richiesta successiva.',
'Nach einer behandelten Ausnahme: Die übrigen Anweisungen des fehlgeschlagenen try werden übersprungen. Das Programm kann nach catch weiterlaufen und die nächste Anfrage verarbeiten.',
'Após uma exceção tratada: as instruções restantes do try são puladas. O programa pode continuar depois do catch e processar a próxima solicitação.'
],main('try {\n    Integer.parseInt("x");\n    System.out.println("Unreachable at runtime");\n} catch (NumberFormatException e) {\n    System.out.println("Recovered");\n}\nSystem.out.println("Next request");','Recovered\nNext request')),
card([
'Multiple catch blocks: one operation can fail for different reasons. The string "0" parses successfully, but division then fails, so only the ArithmeticException branch executes.',
'Plusieurs catch : une opération peut échouer pour différentes raisons. Le texte "0" est converti correctement, mais la division échoue ; seul le bloc ArithmeticException s’exécute.',
'Varios catch: una operación puede fallar por distintas razones. El texto "0" se convierte correctamente, pero la división falla, por lo que solo se ejecuta ArithmeticException.',
'Più catch: un’operazione può fallire per motivi diversi. La stringa "0" viene convertita, ma la divisione fallisce, quindi si esegue soltanto ArithmeticException.',
'Mehrere catch-Blöcke: Eine Operation kann aus unterschiedlichen Gründen scheitern. Der Text "0" wird umgewandelt, dann scheitert die Division, sodass nur ArithmeticException behandelt wird.',
'Vários catch: uma operação pode falhar por razões diferentes. O texto "0" é convertido corretamente, mas a divisão falha; apenas o bloco ArithmeticException executa.'
],main('try {\n    int value = Integer.parseInt("0");\n    System.out.println(100 / value);\n} catch (NumberFormatException e) {\n    System.out.println("Invalid number");\n} catch (ArithmeticException e) {\n    System.out.println("Division by zero");\n}','Division by zero')),
card([
'Multi-catch: when two unrelated exception types need the same recovery behavior, separate them with | in one catch declaration. This removes duplicate handlers but still limits which errors are covered.',
'Multi-catch : lorsque deux types d’exception sans relation nécessitent la même récupération, séparez-les par | dans une déclaration catch. Cela évite de dupliquer les gestionnaires tout en limitant les erreurs traitées.',
'Multi-catch: si dos tipos de excepción no relacionados requieren la misma recuperación, sepáralos con | en un catch. Así se evita duplicar el código sin capturar errores ajenos.',
'Multi-catch: se due tipi distinti di eccezione richiedono lo stesso recupero, separali con | in un catch. Si evita codice duplicato limitando comunque gli errori gestiti.',
'Multi-Catch: Wenn zwei nicht verwandte Ausnahmetypen gleich behandelt werden sollen, trenne sie mit | in einem catch. Dadurch entfällt doppelter Code, während die abgefangenen Fehler begrenzt bleiben.',
'Multi-catch: se dois tipos de exceção não relacionados exigem a mesma recuperação, separe-os com | no catch. Isso evita duplicação sem capturar erros não relacionados.'
],main('for (String input : new String[]{"x", "0", "4"}) {\n    try {\n        System.out.println(100 / Integer.parseInt(input));\n    } catch (NumberFormatException | ArithmeticException e) {\n        System.out.println("Invalid calculation");\n    }\n}','Invalid calculation\nInvalid calculation\n25')),
card([
'Ordering handlers: NumberFormatException is a subclass of IllegalArgumentException. If both handlers are present, the more specific one must come first; reversing them would make the narrower catch unreachable at compile time.',
'Ordre des gestionnaires : NumberFormatException est une sous-classe de IllegalArgumentException. Le type le plus précis doit apparaître en premier ; l’ordre inverse rendrait le catch spécialisé inaccessible à la compilation.',
'Orden de los gestores: NumberFormatException es una subclase de IllegalArgumentException. El tipo más específico debe ir primero; invertir el orden haría inalcanzable el catch específico al compilar.',
'Ordine dei gestori: NumberFormatException è una sottoclasse di IllegalArgumentException. Il tipo più specifico va prima; invertire l’ordine renderebbe il catch specifico irraggiungibile in compilazione.',
'Reihenfolge: NumberFormatException ist eine Unterklasse von IllegalArgumentException. Der speziellere Handler muss zuerst stehen; die umgekehrte Reihenfolge wäre beim Kompilieren nicht erreichbar.',
'Ordem dos tratadores: NumberFormatException é uma subclasse de IllegalArgumentException. O tipo mais específico vem primeiro; a ordem inversa tornaria o catch específico inalcançável na compilação.'
],main('try {\n    Integer.parseInt("no");\n} catch (NumberFormatException e) {\n    System.out.println("Specific");\n} catch (IllegalArgumentException e) {\n    System.out.println("General");\n}','Specific')),
card([
'Reading an exception message: exceptions are objects; getMessage() returns the detail supplied when throwing one. A controlled message can describe the invalid argument without printing a large stack trace to users.',
'Lire un message d’exception : les exceptions sont des objets ; getMessage() renvoie le détail fourni au lancement. Un message contrôlé peut décrire l’argument invalide sans afficher une longue trace aux utilisateurs.',
'Leer el mensaje de una excepción: las excepciones son objetos; getMessage() devuelve el detalle indicado al lanzarla. Un mensaje controlado describe el argumento inválido sin mostrar una larga traza al usuario.',
'Leggere il messaggio: le eccezioni sono oggetti; getMessage() restituisce il dettaglio fornito al lancio. Un messaggio controllato descrive l’argomento non valido senza mostrare una lunga traccia all’utente.',
'Eine Ausnahmemeldung lesen: Ausnahmen sind Objekte; getMessage() liefert die beim Werfen angegebene Beschreibung. Eine kontrollierte Meldung erklärt das ungültige Argument ohne langen Stacktrace für Benutzer.',
'Ler a mensagem: exceções são objetos; getMessage() devolve o detalhe fornecido ao lançá-la. Uma mensagem controlada explica o argumento inválido sem mostrar uma longa pilha ao usuário.'
],main('try {\n    throw new IllegalArgumentException("Quantity must be positive");\n} catch (IllegalArgumentException e) {\n    System.out.println(e.getMessage());\n}','Quantity must be positive')),
card([
'Handle each record independently: put try/catch inside a loop rather than around the entire loop when one invalid record must not reject all others. The middle invalid entry is skipped and the valid values still contribute to the total.',
'Traiter chaque enregistrement séparément : placez try/catch dans la boucle si une seule donnée invalide ne doit pas rejeter les autres. L’entrée invalide au milieu est ignorée et les valeurs valides contribuent au total.',
'Procesar cada registro por separado: coloca try/catch dentro del bucle si un registro inválido no debe rechazar los demás. Se omite la entrada inválida del medio y las válidas contribuyen al total.',
'Elabora ogni record separatamente: metti try/catch dentro il ciclo se un record non valido non deve scartare gli altri. L’elemento non valido viene saltato e i valori validi contribuiscono al totale.',
'Datensätze einzeln behandeln: Setze try/catch in die Schleife, wenn ein ungültiger Datensatz nicht alle anderen verwerfen soll. Der mittlere ungültige Eintrag wird übersprungen; gültige Werte zählen zur Summe.',
'Processar cada registro separadamente: coloque try/catch dentro do loop quando uma entrada inválida não deve rejeitar as outras. A entrada inválida do meio é ignorada e os valores válidos entram na soma.'
],main('int total = 0;\nfor (String value : new String[]{"10", "bad", "20"}) {\n    try {\n        total += Integer.parseInt(value);\n    } catch (NumberFormatException e) {\n        System.out.println("Skipped: " + value);\n    }\n}\nSystem.out.println(total);','Skipped: bad\n30')),
card([
'Validate predictable conditions first: if a denominator is available before division, checking it with if avoids triggering an exception for an ordinary invalid value. Exceptions remain useful for errors which cannot be prevented by a simple check.',
'Valider d’abord les conditions prévisibles : si le dénominateur est connu avant la division, un if évite une exception pour une valeur invalide ordinaire. Les exceptions restent utiles pour les erreurs impossibles à empêcher par un simple contrôle.',
'Validar condiciones previsibles primero: si el denominador está disponible antes de dividir, comprobarlo con if evita una excepción por un valor inválido habitual. Las excepciones siguen siendo útiles cuando no basta una comprobación simple.',
'Valida prima le condizioni prevedibili: se il denominatore è noto, un if evita di provocare un’eccezione per un valore normalmente non valido. Le eccezioni sono comunque utili quando un semplice controllo non basta.',
'Vorhersehbare Bedingungen zuerst prüfen: Ist der Nenner vor der Division bekannt, vermeidet eine if-Prüfung eine Ausnahme für einen gewöhnlichen ungültigen Wert. Ausnahmen bleiben für nicht einfach prüfbare Fehler sinnvoll.',
'Valide primeiro condições previsíveis: se o denominador está disponível antes da divisão, verificar com if evita uma exceção por um valor inválido comum. Exceções continuam úteis para erros que uma verificação simples não evita.'
],main('int divisor = 0;\nif (divisor == 0) {\n    System.out.println("Provide a nonzero divisor");\n} else {\n    System.out.println(100 / divisor);\n}','Provide a nonzero divisor')),
card([
'Not every division by zero throws: Java floating-point division with double follows IEEE 754 rules and can produce Infinity instead of ArithmeticException. Integer division throws, so choose the numeric type intentionally and validate inputs.',
'Toute division par zéro ne lance pas d’exception : la division double suit les règles IEEE 754 et peut produire Infinity au lieu de ArithmeticException. La division entière lance une exception ; choisissez le type numérique et validez les entrées.',
'No toda división por cero lanza una excepción: la división double sigue IEEE 754 y puede producir Infinity en lugar de ArithmeticException. La división entera sí falla; elige el tipo numérico y valida las entradas.',
'Non ogni divisione per zero lancia un’eccezione: double segue IEEE 754 e può produrre Infinity anziché ArithmeticException. La divisione intera lancia un’eccezione; scegli il tipo e valida gli input.',
'Nicht jede Division durch null wirft eine Ausnahme: double-Division folgt IEEE 754 und kann Infinity statt ArithmeticException ergeben. Ganzzahldivision wirft eine Ausnahme; wähle den Zahlentyp bewusst und prüfe Eingaben.',
'Nem toda divisão por zero lança exceção: a divisão double segue IEEE 754 e pode gerar Infinity em vez de ArithmeticException. Divisão inteira lança exceção; escolha o tipo numérico e valide os dados.'
],main('double denominator = 0.0;\nSystem.out.println(Double.isInfinite(10.0 / denominator));\nint divisor = 0;\ntry {\n    System.out.println(10 / divisor);\n} catch (ArithmeticException e) {\n    System.out.println("Integer division failed");\n}','true\nInteger division failed')),
],
'jp-custom-exception': [
card([
'A named checked exception: extending Exception creates a checked exception type that describes a business failure. The throw instruction creates and raises an object of that type; Java requires the checked exception to be handled or declared.',
'Exception contrôlée nommée : étendre Exception crée un type décrivant un échec métier. L’instruction throw crée et lance un objet de ce type ; Java exige que cette exception soit traitée ou déclarée.',
'Excepción comprobada propia: extender Exception crea un tipo que describe un fallo de negocio. La instrucción throw crea y lanza un objeto de ese tipo; Java exige capturarlo o declararlo.',
'Eccezione controllata con nome: estendere Exception crea un tipo per descrivere un errore applicativo. Throw crea e lancia un oggetto di quel tipo; Java richiede di gestirlo o dichiararlo.',
'Benannte geprüfte Ausnahme: Durch extends Exception entsteht ein Typ für einen Geschäftsfehler. throw erzeugt und wirft ein Objekt dieses Typs; Java verlangt Behandlung oder Deklaration.',
'Exceção verificada personalizada: estender Exception cria um tipo que descreve uma falha de negócio. Throw cria e lança um objeto desse tipo; Java exige que a exceção seja tratada ou declarada.'
],0),
card([
'The throws clause: a method that may reject an amount declares the checked exception with throws in its signature. The caller decides what to do when the rule fails, here printing Invalid amount.',
'La clause throws : une méthode qui peut refuser un montant déclare l’exception contrôlée avec throws dans sa signature. L’appelant décide de la réaction à l’échec, ici afficher Invalid amount.',
'La cláusula throws: un método que puede rechazar un importe declara la excepción comprobada con throws en su firma. El llamador decide qué hacer si falla la regla, aquí mostrar Invalid amount.',
'La clausola throws: un metodo che può rifiutare un importo dichiara l’eccezione controllata con throws nella firma. Il chiamante decide cosa fare, qui stampare Invalid amount.',
'Die throws-Klausel: Eine Methode, die einen Betrag ablehnen kann, deklariert die geprüfte Ausnahme mit throws in ihrer Signatur. Der Aufrufer entscheidet über die Reaktion, hier die Meldung Invalid amount.',
'A cláusula throws: um método que pode rejeitar um valor declara a exceção verificada com throws na assinatura. O chamador decide como reagir à falha, aqui mostrando Invalid amount.'
],1),
card([
'Validate before modifying state: an invalid negative amount must not change the balance. This simple conditional demonstrates the guard idea; the following examples use exceptions to communicate why a withdrawal failed.',
'Valider avant de modifier l’état : un montant négatif invalide ne doit pas modifier le solde. Cette condition illustre la vérification préalable ; les exemples suivants utilisent des exceptions pour expliquer le refus.',
'Validar antes de cambiar el estado: un importe negativo inválido no debe cambiar el saldo. Este condicional muestra la idea de protección; los siguientes ejemplos usan excepciones para comunicar por qué falló un retiro.',
'Valida prima di modificare lo stato: un importo negativo non valido non deve alterare il saldo. Questa condizione mostra il controllo preliminare; negli esempi successivi le eccezioni comunicano il motivo del rifiuto.',
'Vor Zustandsänderung prüfen: Ein ungültiger negativer Betrag darf den Kontostand nicht ändern. Die Bedingung zeigt die Schutzidee; die folgenden Beispiele erklären den Fehlschlag mit Ausnahmen.',
'Valide antes de alterar o estado: um valor negativo inválido não deve mudar o saldo. Essa condição demonstra a proteção; os próximos exemplos usam exceções para comunicar por que um saque falhou.'
],2),
card([
'An account with an explicit business rule: a valid withdrawal subtracts the requested amount from the private balance. With 500 units initially and a withdrawal of 200, the final balance is 300.',
'Un compte avec une règle métier explicite : un retrait valide soustrait le montant demandé du solde privé. Avec 500 unités au départ et un retrait de 200, le solde final vaut 300.',
'Una cuenta con regla de negocio explícita: un retiro válido resta el importe solicitado del saldo privado. Con 500 unidades iniciales y un retiro de 200, el saldo final es 300.',
'Un conto con regola applicativa esplicita: un prelievo valido sottrae l’importo richiesto dal saldo privato. Partendo da 500 unità e prelevandone 200, il saldo finale è 300.',
'Konto mit ausdrücklicher Geschäftsregel: Eine gültige Abhebung zieht den Betrag vom privaten Kontostand ab. Mit anfangs 500 Einheiten und einer Abhebung von 200 bleiben 300.',
'Conta com regra de negócio explícita: um saque válido subtrai o valor solicitado do saldo privado. Com 500 unidades iniciais e um saque de 200, o saldo final é 300.'
],main('Account account = new Account();\ntry {\n    account.withdraw(200);\n    System.out.println("Approved");\n} catch (InsufficientBalanceException e) {\n    System.out.println("Rejected");\n}\nSystem.out.println(account.getBalance());','Approved\n300',account)),
card([
'An insufficient balance leaves the account unchanged: throwing the exception ends withdraw before reaching the subtraction. Catching it in main allows the program to report the rejection and show that the original 500 units remain.',
'Un solde insuffisant laisse le compte inchangé : lancer l’exception termine withdraw avant la soustraction. Le catch dans main permet de signaler le refus et de montrer que les 500 unités restent disponibles.',
'Un saldo insuficiente deja intacta la cuenta: lanzar la excepción termina withdraw antes de la resta. Capturarla en main permite informar del rechazo y verificar que las 500 unidades permanecen.',
'Un saldo insufficiente lascia il conto invariato: l’eccezione termina withdraw prima della sottrazione. Il catch in main segnala il rifiuto e mostra che rimangono 500 unità.',
'Nicht ausreichender Kontostand lässt das Konto unverändert: Die Ausnahme beendet withdraw vor der Subtraktion. Der catch in main meldet die Ablehnung und zeigt, dass die ursprünglichen 500 Einheiten bleiben.',
'Saldo insuficiente deixa a conta intacta: lançar a exceção encerra withdraw antes da subtração. Capturá-la em main permite informar a rejeição e mostrar que as 500 unidades permanecem.'
],main('Account account = new Account();\ntry {\n    account.withdraw(600);\n} catch (InsufficientBalanceException e) {\n    System.out.println("Withdrawal rejected");\n}\nSystem.out.println(account.getBalance());','Withdrawal rejected\n500',account)),
card([
'Test the boundary: withdrawing exactly the available balance is allowed because the guard rejects amounts greater than the balance, not equal ones. The result is zero, a valid balance.',
'Tester la limite : retirer exactement le solde disponible est autorisé car la garde refuse les montants supérieurs au solde, pas ceux égaux. Le résultat est zéro, un solde valide.',
'Probar el límite: retirar exactamente el saldo disponible es válido porque la protección rechaza importes superiores, no iguales. El resultado es cero, un saldo válido.',
'Testa il limite: prelevare esattamente il saldo disponibile è permesso perché il controllo rifiuta importi maggiori, non uguali. Il risultato è zero, un saldo valido.',
'Grenzfall testen: Genau den verfügbaren Kontostand abzuheben ist zulässig, da die Prüfung nur größere Beträge ablehnt. Null ist ein gültiger Kontostand.',
'Teste o limite: sacar exatamente o saldo disponível é permitido porque a proteção rejeita valores maiores, não iguais. O resultado é zero, um saldo válido.'
],main('Account account = new Account();\ntry {\n    account.withdraw(500);\n    System.out.println(account.getBalance());\n} catch (InsufficientBalanceException e) {\n    System.out.println("Rejected");\n}','0',account)),
card([
'Add an explanatory message to a custom exception: define a constructor that calls super(message). The caller can read the message through getMessage(), avoiding repeated error text in each handler.',
'Ajouter un message explicatif : définissez un constructeur qui appelle super(message). L’appelant peut lire le message avec getMessage(), sans répéter le texte dans chaque gestionnaire.',
'Añadir un mensaje explicativo: define un constructor que llama a super(message). El llamador lee el mensaje con getMessage(), evitando repetirlo en cada gestor.',
'Aggiungi un messaggio esplicativo: definisci un costruttore che chiama super(message). Il chiamante legge il messaggio con getMessage(), evitando di ripeterlo in ogni gestore.',
'Eine erläuternde Nachricht hinzufügen: Definiere einen Konstruktor, der super(message) aufruft. Der Aufrufer liest die Nachricht über getMessage(), ohne sie in jedem Handler zu wiederholen.',
'Adicione uma mensagem explicativa: defina um construtor que chama super(message). O chamador pode ler a mensagem com getMessage(), evitando repetir o texto em cada tratador.'
],main('try {\n    throw new InvalidAmountException("Amount must be positive");\n} catch (InvalidAmountException e) {\n    System.out.println(e.getMessage());\n}','Amount must be positive','static class InvalidAmountException extends Exception {\n    InvalidAmountException(String message) { super(message); }\n}')),
card([
'Carry useful structured data: exception subclasses can have fields and getters just like other classes. A handler can inspect the missing amount without parsing a human-readable error message.',
'Transporter des données structurées utiles : les sous-classes d’exception peuvent avoir des champs et getters comme les autres classes. Le gestionnaire peut consulter le montant manquant sans analyser un message destiné à l’humain.',
'Transportar datos estructurados útiles: las subclases de excepciones pueden tener campos y getters como cualquier clase. El gestor puede consultar cuánto falta sin analizar un mensaje para humanos.',
'Trasporta dati strutturati utili: le sottoclassi di eccezione possono avere campi e getter come altre classi. Il gestore può leggere l’importo mancante senza analizzare un messaggio testuale.',
'Nützliche strukturierte Daten: Ausnahme-Unterklassen können wie andere Klassen Felder und Getter haben. Ein Handler liest den fehlenden Betrag ohne eine menschenlesbare Meldung zu analysieren.',
'Transporte dados estruturados úteis: subclasses de exceção podem ter campos e getters como outras classes. O tratador pode consultar o valor faltante sem interpretar uma mensagem textual.'
],main('try {\n    throw new InsufficientBalanceException(100);\n} catch (InsufficientBalanceException e) {\n    System.out.println("Missing: " + e.getMissing());\n}','Missing: 100','static class InsufficientBalanceException extends Exception {\n    private final int missing;\n    InsufficientBalanceException(int missing) { this.missing = missing; }\n    int getMissing() { return missing; }\n}')),
card([
'Delegate handling to the caller: a service method can declare the same checked exception rather than catching it and suppressing the failure. Main receives the rejection and can decide what message to show.',
'Déléguer le traitement à l’appelant : une méthode de service peut déclarer la même exception contrôlée plutôt que l’intercepter et masquer l’échec. Main reçoit le refus et choisit le message à afficher.',
'Delegar el tratamiento al llamador: un servicio puede declarar la misma excepción comprobada en vez de capturarla y ocultar el fallo. Main recibe el rechazo y decide qué mensaje mostrar.',
'Delega la gestione al chiamante: un servizio può dichiarare la stessa eccezione controllata invece di intercettarla e nascondere l’errore. Main riceve il rifiuto e decide il messaggio.',
'Behandlung an den Aufrufer delegieren: Eine Service-Methode kann dieselbe geprüfte Ausnahme deklarieren, statt sie abzufangen und den Fehler zu verschweigen. Main erhält die Ablehnung und wählt die Meldung.',
'Delegue o tratamento ao chamador: um serviço pode declarar a mesma exceção verificada em vez de capturá-la e ocultar a falha. Main recebe a rejeição e decide qual mensagem exibir.'
],main('try {\n    withdrawAtCounter(new Account(), 700);\n} catch (InsufficientBalanceException e) {\n    System.out.println("Counter: rejected");\n}','Counter: rejected',account+'\nstatic void withdrawAtCounter(Account account, int amount) throws InsufficientBalanceException {\n    account.withdraw(amount);\n}')),
card([
'Separate business failures: use one exception for an invalid amount and another for insufficient funds so each failure can get a distinct response. A positive amount that exceeds the balance triggers only the insufficient-funds handler.',
'Distinguer les échecs métier : utilisez une exception pour un montant invalide et une autre pour le manque de fonds. Un montant positif supérieur au solde déclenche uniquement le gestionnaire de solde insuffisant.',
'Separar fallos de negocio: usa una excepción para un importe inválido y otra para fondos insuficientes. Un importe positivo superior al saldo activa solo el gestor de fondos insuficientes.',
'Separa gli errori applicativi: usa un’eccezione per l’importo non valido e un’altra per fondi insufficienti. Un importo positivo superiore al saldo attiva soltanto il gestore dei fondi insufficienti.',
'Geschäftsfehler unterscheiden: Verwende eine Ausnahme für ungültige Beträge und eine andere für unzureichende Mittel. Ein positiver Betrag über dem Kontostand aktiviert nur den Handler für fehlende Mittel.',
'Separe falhas de negócio: use uma exceção para valor inválido e outra para saldo insuficiente. Um valor positivo superior ao saldo aciona apenas o tratador de fundos insuficientes.'
],main('for (int amount : new int[]{0, 600}) {\n    try { validate(amount); }\n    catch (InvalidAmountException e) { System.out.println("Invalid amount"); }\n    catch (InsufficientBalanceException e) { System.out.println("Insufficient funds"); }\n}','Invalid amount\nInsufficient funds','static class InvalidAmountException extends Exception {}\nstatic class InsufficientBalanceException extends Exception {}\nstatic void validate(int amount) throws InvalidAmountException, InsufficientBalanceException {\n    if (amount <= 0) throw new InvalidAmountException();\n    if (amount > 500) throw new InsufficientBalanceException();\n}')),
card([
'Checked versus unchecked: a custom exception extending RuntimeException is unchecked, so callers are not forced by the compiler to catch or declare it. The example still catches the error deliberately to recover; unchecked does not mean harmless.',
'Contrôlée ou non contrôlée : une exception personnalisée qui étend RuntimeException est non contrôlée ; le compilateur n’oblige pas l’appelant à la traiter ou à la déclarer. L’exemple la traite volontairement ; non contrôlée ne signifie pas inoffensive.',
'Comprobada o no comprobada: una excepción propia que extiende RuntimeException no es comprobada, así que el compilador no obliga a capturarla ni declararla. El ejemplo la captura deliberadamente; no comprobada no significa inofensiva.',
'Controllata o non controllata: un’eccezione che estende RuntimeException non è controllata, quindi il compilatore non impone di gestirla o dichiararla. Qui viene intercettata apposta; non controllata non significa innocua.',
'Geprüft oder ungeprüft: Eine Ausnahme, die RuntimeException erweitert, ist ungeprüft; der Compiler erzwingt weder catch noch throws. Hier wird sie absichtlich abgefangen; ungeprüft bedeutet nicht harmlos.',
'Verificada ou não verificada: uma exceção personalizada que estende RuntimeException não é verificada; o compilador não obriga a capturar ou declarar. O exemplo a captura deliberadamente; não verificada não significa inofensiva.'
],main('try {\n    validate(0);\n} catch (InvalidAmountException e) {\n    System.out.println("Rejected");\n}','Rejected','static class InvalidAmountException extends RuntimeException {}\nstatic void validate(int amount) {\n    if (amount <= 0) throw new InvalidAmountException();\n}')),
card([
'Keep processing later requests: with the try/catch inside the withdrawal loop, a rejected request does not block the next one. Here the first and third requests succeed, while the second leaves the account unchanged.',
'Continuer les demandes suivantes : avec try/catch dans la boucle de retrait, une demande refusée ne bloque pas la suivante. Les première et troisième demandes réussissent ; la deuxième laisse le compte inchangé.',
'Continuar solicitudes posteriores: con try/catch dentro del bucle de retiros, una solicitud rechazada no bloquea la siguiente. La primera y la tercera tienen éxito; la segunda deja intacta la cuenta.',
'Continua le richieste successive: con try/catch nel ciclo dei prelievi, una richiesta rifiutata non blocca la successiva. La prima e la terza riescono, mentre la seconda lascia invariato il conto.',
'Weitere Anfragen verarbeiten: Steht try/catch in der Abhebungsschleife, blockiert eine Ablehnung nicht die nächste Anfrage. Die erste und dritte sind erfolgreich; die zweite ändert den Kontostand nicht.',
'Continue processando as próximas solicitações: com try/catch dentro do loop de saques, uma rejeição não bloqueia a próxima. A primeira e a terceira são aprovadas; a segunda deixa a conta intacta.'
],main('Account account = new Account();\nfor (int amount : new int[]{200, 400, 100}) {\n    try {\n        account.withdraw(amount);\n        System.out.println("Approved " + amount);\n    } catch (InsufficientBalanceException e) {\n        System.out.println("Rejected " + amount);\n    }\n}\nSystem.out.println("Balance: " + account.getBalance());','Approved 200\nRejected 400\nApproved 100\nBalance: 200',account)),
],
'jp-resources': [
card([
'Try-with-resources: declare a resource such as Scanner in parentheses after try. Because Scanner implements AutoCloseable, Java automatically calls close when the block ends, even if an exception occurs inside.',
'Try-with-resources : déclarez une ressource telle que Scanner entre parenthèses après try. Comme Scanner implémente AutoCloseable, Java appelle automatiquement close à la fin du bloc, même si une exception survient.',
'Try-with-resources: declara un recurso como Scanner entre paréntesis después de try. Como Scanner implementa AutoCloseable, Java llama automáticamente a close al finalizar el bloque, incluso si ocurre una excepción.',
'Try-with-resources: dichiara una risorsa come Scanner tra parentesi dopo try. Poiché Scanner implementa AutoCloseable, Java richiama automaticamente close al termine del blocco, anche con un’eccezione.',
'Try-with-resources: Deklariere eine Ressource wie Scanner in Klammern nach try. Weil Scanner AutoCloseable implementiert, ruft Java beim Verlassen des Blocks automatisch close auf, auch bei einer Ausnahme.',
'Try-with-resources: declare um recurso como Scanner entre parênteses após try. Como Scanner implementa AutoCloseable, Java chama close automaticamente ao terminar o bloco, mesmo se ocorrer uma exceção.'
],0),
card([
'Always attempt cleanup: finally runs after a normal try completion and during exception handling. It is useful for cleanup or a final message, but normally does not replace try-with-resources for closeable objects.',
'Toujours tenter le nettoyage : finally s’exécute après une fin normale du try et pendant la gestion d’une exception. Il sert au nettoyage ou à un message final, mais ne remplace généralement pas try-with-resources pour les objets à fermer.',
'Intentar siempre la limpieza: finally se ejecuta tras la finalización normal del try y durante el manejo de una excepción. Sirve para limpieza o un mensaje final, pero no suele reemplazar try-with-resources en recursos cerrables.',
'Tenta sempre la pulizia: finally viene eseguito dopo un try normale e durante la gestione delle eccezioni. Serve a pulire o stampare un messaggio finale, ma di norma non sostituisce try-with-resources per oggetti chiudibili.',
'Bereinigung versuchen: finally läuft nach regulärem try-Abschluss und auch bei der Ausnahmebehandlung. Es eignet sich für Aufräumarbeiten oder eine Abschlussmeldung, ersetzt aber üblicherweise nicht try-with-resources für schließbare Objekte.',
'Sempre tente a limpeza: finally executa após o término normal do try e durante o tratamento de exceções. Serve para limpeza ou mensagem final, mas normalmente não substitui try-with-resources para recursos fecháveis.'
],1),
card([
'Manual cleanup needs a null guard: the Scanner reference starts as null because creation happens inside try. Checking it before calling close prevents a second NullPointerException if resource creation failed; try-with-resources reduces this boilerplate.',
'Le nettoyage manuel nécessite un contrôle de null : la référence Scanner commence à null car sa création est dans try. Vérifiez-la avant close pour éviter une seconde NullPointerException si la création échoue ; try-with-resources réduit ce code répétitif.',
'La limpieza manual necesita comprobar null: la referencia Scanner comienza como null porque se crea dentro de try. Comprobarla antes de close evita otra NullPointerException si falla la creación; try-with-resources reduce este código repetitivo.',
'La pulizia manuale richiede un controllo null: il riferimento Scanner parte da null perché viene creato nel try. Controllarlo prima di close evita una seconda NullPointerException se la creazione fallisce; try-with-resources riduce il codice ripetitivo.',
'Manuelle Bereinigung braucht eine null-Prüfung: Die Scanner-Referenz beginnt mit null, weil sie im try erzeugt wird. Vor close zu prüfen verhindert eine zweite NullPointerException, falls das Erzeugen scheitert; try-with-resources reduziert diesen Code.',
'A limpeza manual exige verificar null: a referência Scanner começa null porque a criação ocorre no try. Verificar antes de close evita uma segunda NullPointerException se a criação falhar; try-with-resources reduz esse código repetitivo.'
],2),
card([
'See the close operation: an AutoCloseable class implements the close method that Java invokes automatically. The demonstration prints Work before Close A, showing the order on a normal completion.',
'Observer la fermeture : une classe AutoCloseable implémente la méthode close appelée automatiquement par Java. La démonstration affiche Work puis Close A, montrant l’ordre en cas de fin normale.',
'Observar el cierre: una clase AutoCloseable implementa close, que Java invoca automáticamente. La demostración muestra Work antes de Close A, indicando el orden al terminar normalmente.',
'Osserva la chiusura: una classe AutoCloseable implementa close, che Java invoca automaticamente. La dimostrazione stampa Work prima di Close A, mostrando l’ordine al termine normale.',
'Schließen beobachten: Eine AutoCloseable-Klasse implementiert close, das Java automatisch aufruft. Die Demo zeigt Work vor Close A und damit die Reihenfolge bei normalem Abschluss.',
'Observe o fechamento: uma classe AutoCloseable implementa close, método chamado automaticamente pelo Java. A demonstração mostra Work antes de Close A, revelando a ordem no término normal.'
],main('try (DemoResource resource = new DemoResource("A")) {\n    System.out.println("Work");\n}', 'Work\nClose A', tracked)),
card([
'Resources close when work fails: throw an exception inside the managed block and notice that close runs before catch. This is important for resources that hold memory, streams, or other finite capacity.',
'Les ressources se ferment si le travail échoue : lancez une exception dans le bloc géré et observez que close précède catch. C’est important pour les ressources qui occupent mémoire, flux ou capacité limitée.',
'Los recursos se cierran cuando falla el trabajo: lanza una excepción dentro del bloque administrado y observa que close ocurre antes de catch. Es importante para recursos que ocupan memoria, flujos o capacidad limitada.',
'Le risorse si chiudono quando il lavoro fallisce: lancia un’eccezione nel blocco gestito e osserva che close precede catch. È importante per risorse che occupano memoria, stream o capacità limitata.',
'Ressourcen werden auch bei Fehlern geschlossen: Wirf eine Ausnahme im verwalteten Block und beobachte, dass close vor catch läuft. Dies ist wichtig für belegten Speicher, Streams oder andere begrenzte Kapazität.',
'Os recursos fecham quando o trabalho falha: lance uma exceção no bloco gerenciado e observe que close ocorre antes de catch. Isso é importante para recursos que ocupam memória, fluxos ou capacidade limitada.'
],main('try (DemoResource resource = new DemoResource("A")) {\n    System.out.println("Work");\n    throw new IllegalStateException();\n} catch (IllegalStateException e) {\n    System.out.println("Handled");\n}','Work\nClose A\nHandled',tracked)),
card([
'Multiple resources: separate declarations with semicolons inside the try parentheses. Java closes them in reverse declaration order, useful when the newer resource depends on the earlier one.',
'Ressources multiples : séparez les déclarations par des points-virgules dans les parenthèses du try. Java les ferme dans l’ordre inverse des déclarations, ce qui est utile si une ressource dépend d’une précédente.',
'Varios recursos: separa las declaraciones con punto y coma dentro del try. Java los cierra en orden inverso de declaración, útil cuando un recurso posterior depende del anterior.',
'Risorse multiple: separa le dichiarazioni con punto e virgola nelle parentesi di try. Java le chiude in ordine inverso alla dichiarazione, utile se una risorsa successiva dipende dalla precedente.',
'Mehrere Ressourcen: Trenne die Deklarationen innerhalb der try-Klammern mit Semikolons. Java schließt sie in umgekehrter Deklarationsreihenfolge; dies hilft bei abhängigen Ressourcen.',
'Vários recursos: separe as declarações com ponto e vírgula dentro dos parênteses de try. Java fecha em ordem inversa à declaração, útil quando um recurso posterior depende do anterior.'
],main('try (DemoResource first = new DemoResource("A");\n     DemoResource second = new DemoResource("B")) {\n    System.out.println("Work");\n}','Work\nClose B\nClose A',tracked)),
card([
'Finally also runs on a return: a method can compute a return value inside try, yet Java executes finally before the caller receives it. Avoid returning from finally itself, because that can conceal the original result or exception.',
'Finally s’exécute même lors d’un return : une méthode peut calculer une valeur dans try, mais Java exécute finally avant de la transmettre à l’appelant. Évitez de retourner depuis finally, car cela peut masquer le résultat ou l’exception initiale.',
'Finally se ejecuta incluso con return: un método calcula un valor en try, pero Java ejecuta finally antes de que el llamador lo reciba. Evita retornar desde finally, ya que puede ocultar el resultado o la excepción original.',
'Finally viene eseguito anche con return: un metodo può calcolare un valore nel try, ma Java esegue finally prima che il chiamante lo riceva. Evita return in finally perché può nascondere il risultato o l’eccezione originale.',
'Finally läuft auch bei return: Eine Methode kann im try einen Rückgabewert bestimmen; Java führt finally vor der Rückgabe aus. Vermeide return in finally, da dies das eigentliche Ergebnis oder die Ausnahme verdecken kann.',
'Finally executa inclusive com return: um método pode calcular o valor no try, mas Java executa finally antes de o chamador recebê-lo. Evite return dentro de finally, pois pode ocultar o resultado ou a exceção original.'
],main('System.out.println(calculate());','Cleanup\n42','static int calculate() {\n    try { return 42; }\n    finally { System.out.println("Cleanup"); }\n}')),
card([
'Read text through BufferedReader: wrap a StringReader with BufferedReader to process lines from text in memory. readLine returns the next line without its terminator and null at the end; there is no external file dependency in the example.',
'Lire du texte avec BufferedReader : enveloppez StringReader dans BufferedReader pour lire des lignes en mémoire. readLine renvoie la prochaine ligne sans sa terminaison puis null à la fin ; l’exemple ne dépend d’aucun fichier externe.',
'Leer texto con BufferedReader: envuelve StringReader con BufferedReader para procesar líneas en memoria. readLine devuelve la siguiente línea sin su terminador y null al final; el ejemplo no necesita archivos externos.',
'Leggi testo con BufferedReader: racchiudi uno StringReader in BufferedReader per leggere righe di testo in memoria. readLine restituisce la riga senza terminatore e null alla fine; l’esempio non dipende da file esterni.',
'Text mit BufferedReader lesen: Umschließe StringReader mit BufferedReader, um Zeilen aus Text im Speicher zu verarbeiten. readLine liefert die nächste Zeile ohne Zeilenende und am Schluss null; keine externe Datei ist erforderlich.',
'Leia texto usando BufferedReader: envolva StringReader com BufferedReader para processar linhas em memória. readLine devolve a próxima linha sem o terminador e null ao final; o exemplo não depende de arquivo externo.'
],program('import java.io.*;\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        try (BufferedReader reader = new BufferedReader(new StringReader("Java\\nSQL"))) {\n            String line;\n            while ((line = reader.readLine()) != null) {\n                System.out.println(line);\n            }\n        }\n    }\n}','Java\nSQL')),
card([
'Handle reading errors: closeable reader operations may declare IOException even when the input comes from memory. Catch the specific checked type, and use try-with-resources to ensure the reader is still closed.',
'Traiter les erreurs de lecture : les opérations d’un reader peuvent déclarer IOException même si le texte provient de la mémoire. Interceptez ce type contrôlé précis et utilisez try-with-resources pour garantir la tentative de fermeture.',
'Gestionar errores de lectura: las operaciones de un reader pueden declarar IOException incluso si la entrada está en memoria. Captura ese tipo comprobado específico y usa try-with-resources para intentar cerrarlo.',
'Gestisci gli errori di lettura: le operazioni di un reader possono dichiarare IOException anche con input in memoria. Intercetta il tipo controllato specifico e usa try-with-resources per tentare la chiusura.',
'Lesefehler behandeln: Reader-Operationen können IOException deklarieren, auch wenn die Eingabe im Speicher liegt. Fange den spezifischen geprüften Typ ab und verwende try-with-resources zum Schließen.',
'Trate erros de leitura: operações de reader podem declarar IOException mesmo quando a entrada está em memória. Capture esse tipo verificado específico e use try-with-resources para tentar fechar o leitor.'
],main('try (StringReader reader = new StringReader("A")) {\n    System.out.println((char) reader.read());\n} catch (IOException e) {\n    System.out.println("Read failed");\n}','A','','import java.io.*;')),
card([
'Use an existing final or effectively final resource: modern Java permits try (scanner) if the variable cannot be reassigned. This is handy when an already-created resource has to be owned and closed by this block.',
'Utiliser une ressource existante final ou effectivement final : Java moderne accepte try (scanner) si la variable ne peut pas être réaffectée. Cela aide lorsqu’une ressource déjà créée doit appartenir à ce bloc et y être fermée.',
'Usar un recurso existente final o efectivamente final: Java moderno permite try (scanner) si la variable no se reasigna. Es útil cuando este bloque debe hacerse cargo de un recurso ya creado y cerrarlo.',
'Usa una risorsa esistente final o effettivamente final: Java moderno permette try (scanner) se la variabile non viene riassegnata. È utile quando il blocco deve possedere e chiudere una risorsa già creata.',
'Vorhandene finale oder effektiv finale Ressource: Modernes Java erlaubt try (scanner), sofern die Variable nicht neu zugewiesen wird. Dies hilft, wenn ein Block eine bereits erstellte Ressource übernehmen und schließen soll.',
'Use um recurso existente final ou efetivamente final: Java moderno permite try (scanner) se a variável não for reatribuída. É útil quando o bloco deve assumir e fechar um recurso já criado.'
],main('Scanner scanner = new Scanner("7 8");\ntry (scanner) {\n    System.out.println(scanner.nextInt() + scanner.nextInt());\n}','15','',util)),
card([
'Closing can also fail: when the work and close both throw, try-with-resources preserves the work exception and stores the close exception as suppressed. getSuppressed() lets you inspect those secondary failures without losing the original cause.',
'La fermeture peut aussi échouer : si le travail et close lancent une exception, try-with-resources préserve l’exception du travail et conserve celle de close comme supprimée. getSuppressed() permet de voir les échecs secondaires sans perdre la cause initiale.',
'El cierre también puede fallar: cuando el trabajo y close lanzan excepciones, try-with-resources conserva la del trabajo y guarda la del cierre como suprimida. getSuppressed() permite inspeccionar fallos secundarios sin perder la causa original.',
'Anche la chiusura può fallire: se lavoro e close lanciano eccezioni, try-with-resources conserva l’eccezione del lavoro e registra quella di close come soppressa. getSuppressed() mostra gli errori secondari senza perdere la causa iniziale.',
'Auch close kann fehlschlagen: Werfen Arbeit und close beide Ausnahmen, bewahrt try-with-resources den Arbeitsfehler und speichert den Schließfehler als unterdrückte Ausnahme. getSuppressed() zeigt Nebenfehler ohne Verlust der ursprünglichen Ursache.',
'Fechar também pode falhar: quando o trabalho e close lançam exceções, try-with-resources preserva a exceção do trabalho e guarda a do fechamento como suprimida. getSuppressed() permite inspecionar falhas secundárias sem perder a causa original.'
],main('try (DemoResource resource = new DemoResource()) {\n    throw new IllegalStateException("Work failed");\n} catch (Exception e) {\n    System.out.println(e.getMessage());\n    System.out.println(e.getSuppressed()[0].getMessage());\n}','Work failed\nClose failed','static class DemoResource implements AutoCloseable {\n    public void close() { throw new IllegalStateException("Close failed"); }\n}')),
card([
'Do not reuse closed resources: Scanner refuses further reading after close and throws IllegalStateException. Keep the lifetime of the resource aligned with the code that needs it, and create a new resource for subsequent independent work.',
'Ne réutilisez pas les ressources fermées : Scanner refuse toute nouvelle lecture après close et lance IllegalStateException. Alignez la durée de vie sur le code qui utilise la ressource et créez une nouvelle ressource pour un travail indépendant.',
'No reutilices recursos cerrados: Scanner rechaza las lecturas posteriores a close y lanza IllegalStateException. Ajusta la vida del recurso al código que lo necesita y crea otro para un trabajo independiente.',
'Non riutilizzare risorse chiuse: Scanner rifiuta ulteriori letture dopo close e lancia IllegalStateException. Allinea la durata della risorsa al codice che la usa e creane una nuova per lavori indipendenti.',
'Geschlossene Ressourcen nicht wiederverwenden: Scanner verweigert nach close weitere Lesezugriffe mit IllegalStateException. Passe die Lebensdauer an den benötigenden Code an und erstelle für unabhängige Arbeit eine neue Ressource.',
'Não reutilize recursos fechados: Scanner recusa novas leituras após close e lança IllegalStateException. Alinhe a vida do recurso ao código que precisa dele e crie outro para trabalho independente.'
],main('Scanner scanner = new Scanner("Java");\ntry (scanner) {\n    System.out.println(scanner.nextLine());\n}\ntry {\n    scanner.nextLine();\n} catch (IllegalStateException e) {\n    System.out.println("Scanner closed");\n}','Java\nScanner closed','',util)),
],
'jp-reflection': [
card([
'Class metadata: String.class provides a Class object representing the String type; it is not a String instance. Class<?> means the metadata can represent any type, and getSimpleName returns its short name.',
'Métadonnées de classe : String.class fournit un objet Class représentant le type String, pas une instance String. Class<?> accepte les métadonnées de tout type et getSimpleName renvoie son nom court.',
'Metadatos de clase: String.class proporciona un objeto Class que representa el tipo String, no una instancia String. Class<?> admite metadatos de cualquier tipo y getSimpleName devuelve su nombre corto.',
'Metadati di classe: String.class fornisce un oggetto Class che rappresenta il tipo String, non un’istanza String. Class<?> può descrivere ogni tipo e getSimpleName ne restituisce il nome breve.',
'Klassenmetadaten: String.class liefert ein Class-Objekt für den Typ String, keine String-Instanz. Class<?> kann jeden Typ beschreiben; getSimpleName liefert seinen kurzen Namen.',
'Metadados de classe: String.class fornece um objeto Class que representa o tipo String, não uma instância String. Class<?> pode representar qualquer tipo e getSimpleName devolve o nome curto.'
],0),
card([
'Declared fields: getDeclaredFields returns metadata for fields defined directly inside a class, including private fields. Counting the array gives two for User; reading metadata does not expose actual values stored inside instances.',
'Champs déclarés : getDeclaredFields renvoie les métadonnées des champs définis directement dans une classe, y compris les champs privés. Le tableau contient deux champs pour User ; lire les métadonnées ne révèle pas leurs valeurs dans les instances.',
'Campos declarados: getDeclaredFields devuelve metadatos de los campos definidos directamente dentro de una clase, incluso privados. El arreglo contiene dos campos para User; leer metadatos no revela sus valores en instancias.',
'Campi dichiarati: getDeclaredFields restituisce i metadati dei campi definiti direttamente nella classe, compresi i privati. L’array ne contiene due per User; leggere i metadati non rivela i valori delle istanze.',
'Deklarierte Felder: getDeclaredFields liefert Metadaten der direkt in einer Klasse definierten Felder einschließlich privater Felder. Das Array enthält zwei Felder für User; Metadaten verraten keine in Instanzen gespeicherten Werte.',
'Campos declarados: getDeclaredFields devolve metadados dos campos definidos diretamente na classe, inclusive privados. O array contém dois campos para User; ler metadados não revela seus valores nas instâncias.'
],1),
card([
'Deterministic field order: Java does not guarantee declaration order when returning reflected fields. Convert the Field objects to names, sort them, and print each one so the output stays predictable across executions.',
'Ordre déterministe des champs : Java ne garantit pas l’ordre de déclaration pour les champs réfléchis. Transformez les objets Field en noms, triez-les et affichez-les afin de rendre le résultat prévisible.',
'Orden determinista de campos: Java no garantiza orden de declaración al devolver campos reflejados. Convierte los objetos Field en nombres, ordénalos e imprímelos para obtener una salida predecible.',
'Ordine deterministico dei campi: Java non garantisce l’ordine di dichiarazione nel restituire i campi riflessi. Converti gli oggetti Field in nomi, ordinali e stampali per un output prevedibile.',
'Deterministische Feldreihenfolge: Java garantiert bei reflektierten Feldern nicht die Deklarationsreihenfolge. Wandle Field-Objekte in Namen um, sortiere sie und gib sie aus, damit die Ausgabe vorhersehbar bleibt.',
'Ordem determinística de campos: Java não garante a ordem de declaração ao retornar campos refletidos. Converta os objetos Field em nomes, ordene e imprima para uma saída previsível.'
],2),
card([
'Runtime type versus declared type: a variable declared as Object can still hold a specific Product instance. Calling getClass() on that object reveals the actual runtime type, while Object.class describes the declared parent type.',
'Type réel et type déclaré : une variable déclarée Object peut contenir une instance Product. getClass() révèle son type réel à l’exécution, tandis que Object.class décrit le type parent déclaré.',
'Tipo real frente al declarado: una variable declarada Object puede contener una instancia Product. getClass() revela su tipo real en ejecución, mientras Object.class describe el tipo padre declarado.',
'Tipo effettivo e dichiarato: una variabile dichiarata Object può contenere un’istanza Product. getClass() rivela il tipo effettivo a runtime, mentre Object.class descrive il tipo padre dichiarato.',
'Laufzeittyp und deklarierter Typ: Eine als Object deklarierte Variable kann eine Product-Instanz enthalten. getClass() verrät deren tatsächlichen Laufzeittyp, während Object.class den deklarierten Obertyp beschreibt.',
'Tipo real e declarado: uma variável declarada Object pode conter uma instância Product. getClass() revela o tipo real em execução, enquanto Object.class descreve o tipo pai declarado.'
],main('Object item = new Product();\nSystem.out.println(item.getClass().getSimpleName());\nSystem.out.println(Object.class.getSimpleName());','Product\nObject','static class Product {}')),
card([
'Public versus declared fields: getFields includes accessible public field metadata inherited from public superclasses as well as public fields on the class. getDeclaredFields instead describes only this class’s own fields, regardless of visibility.',
'Champs publics et déclarés : getFields inclut les métadonnées des champs publics hérités ainsi que celles des champs publics de la classe. getDeclaredFields décrit seulement les champs propres à cette classe, quelle que soit leur visibilité.',
'Campos públicos y declarados: getFields incluye metadatos de campos públicos heredados y los públicos de la clase. getDeclaredFields describe solo los campos propios de esta clase, independientemente de la visibilidad.',
'Campi pubblici e dichiarati: getFields include i metadati dei campi pubblici ereditati e quelli pubblici della classe. getDeclaredFields descrive soltanto i campi propri, indipendentemente dalla visibilità.',
'Öffentliche versus deklarierte Felder: getFields enthält Metadaten geerbter öffentlicher Felder sowie öffentlicher Felder der Klasse. getDeclaredFields beschreibt nur die eigenen Felder unabhängig von ihrer Sichtbarkeit.',
'Campos públicos e declarados: getFields inclui metadados de campos públicos herdados e dos campos públicos da classe. getDeclaredFields descreve apenas os campos próprios, independentemente da visibilidade.'
],main('Arrays.stream(Child.class.getFields())\n    .map(Field::getName).sorted().forEach(System.out::println);\nSystem.out.println("Declared: " + Child.class.getDeclaredFields().length);','code\nname\nDeclared: 2','public static class Parent { public int code; }\npublic static class Child extends Parent { public String name; private int stock; }',reflect)),
card([
'Field types: a Field descriptor can reveal its declared type with getType(), even for a private field. Sorting the descriptors by name allows a framework or learning tool to display a stable schema without obtaining actual field values.',
'Types des champs : un descripteur Field révèle son type déclaré grâce à getType(), même pour un champ privé. Le tri par nom permet d’afficher un schéma stable sans obtenir les valeurs réelles.',
'Tipos de campos: un descriptor Field revela su tipo declarado con getType(), incluso si es privado. Ordenar por nombre permite mostrar un esquema estable sin obtener valores reales.',
'Tipi dei campi: un descrittore Field rivela il tipo dichiarato tramite getType(), anche per un campo privato. Ordinando per nome si mostra uno schema stabile senza leggere i valori effettivi.',
'Feldtypen: Ein Field-Deskriptor offenbart mit getType() den deklarierten Typ, auch bei privaten Feldern. Sortierung nach Namen ermöglicht eine stabile Schemaanzeige ohne tatsächliche Feldwerte abzurufen.',
'Tipos de campos: um descritor Field revela seu tipo declarado com getType(), mesmo para campo privado. Ordenar por nome permite exibir um esquema estável sem obter os valores reais.'
],main('Arrays.stream(Product.class.getDeclaredFields())\n    .sorted(Comparator.comparing(Field::getName))\n    .forEach(f -> System.out.println(f.getName() + ": " + f.getType().getSimpleName()));','name: String\nstock: int','static class Product { private int stock; private String name; }',reflect)),
card([
'Check field modifiers: Modifier.isPrivate interprets the flags returned by Field.getModifiers(). This lets a tool report visibility without changing it; inspecting metadata is not a reason to bypass access restrictions.',
'Vérifier les modificateurs : Modifier.isPrivate interprète les indicateurs renvoyés par Field.getModifiers(). Cela permet de rapporter la visibilité sans la modifier ; inspecter des métadonnées ne justifie pas de contourner les restrictions d’accès.',
'Comprobar modificadores: Modifier.isPrivate interpreta los indicadores devueltos por Field.getModifiers(). Una herramienta puede informar de la visibilidad sin cambiarla; inspeccionar metadatos no justifica eludir restricciones de acceso.',
'Controlla i modificatori: Modifier.isPrivate interpreta i flag restituiti da Field.getModifiers(). Uno strumento può segnalare la visibilità senza modificarla; ispezionare metadati non giustifica aggirare le restrizioni.',
'Modifikatoren prüfen: Modifier.isPrivate interpretiert die Flags von Field.getModifiers(). Ein Tool kann Sichtbarkeit melden, ohne sie zu ändern; Metadateninspektion rechtfertigt keine Umgehung von Zugriffsbeschränkungen.',
'Verifique modificadores: Modifier.isPrivate interpreta os indicadores devolvidos por Field.getModifiers(). Uma ferramenta informa a visibilidade sem alterá-la; inspecionar metadados não justifica contornar restrições de acesso.'
],program('import java.lang.reflect.*;\npublic class Main {\n    static class Product { private int stock; }\n    public static void main(String[] args) throws ReflectiveOperationException {\n        Field field = Product.class.getDeclaredField("stock");\n        System.out.println(Modifier.isPrivate(field.getModifiers()));\n    }\n}','true')),
card([
'Create a known type using a public constructor: getConstructor specifies the constructor’s parameter types and newInstance supplies its arguments. Unlike new Product(...), reflection checks the match at runtime, so handle potential reflective failures.',
'Créer un type connu via un constructeur public : getConstructor indique les types des paramètres, puis newInstance fournit les arguments. Contrairement à new Product(...), la correspondance est vérifiée à l’exécution ; gérez les erreurs de réflexion.',
'Crear un tipo conocido con constructor público: getConstructor especifica los tipos de parámetros y newInstance suministra los argumentos. A diferencia de new Product(...), reflexión comprueba la coincidencia en ejecución; gestiona fallos reflectivos.',
'Crea un tipo noto con un costruttore pubblico: getConstructor indica i tipi dei parametri, newInstance fornisce gli argomenti. A differenza di new Product(...), la corrispondenza viene verificata a runtime; gestisci eventuali errori riflessivi.',
'Einen bekannten Typ über einen öffentlichen Konstruktor erzeugen: getConstructor gibt die Parametertypen an, newInstance liefert die Argumente. Anders als bei new Product(...) wird die Übereinstimmung zur Laufzeit geprüft; behandle Reflexionsfehler.',
'Crie um tipo conhecido com construtor público: getConstructor especifica os tipos dos parâmetros e newInstance fornece os argumentos. Diferente de new Product(...), reflexão valida a correspondência em execução; trate possíveis falhas.'
],program('public class Main {\n    public static class Product {\n        public final String name;\n        public Product(String name) { this.name = name; }\n    }\n    public static void main(String[] args) throws ReflectiveOperationException {\n        Product product = Product.class.getConstructor(String.class).newInstance("Book");\n        System.out.println(product.name);\n    }\n}','Book')),
card([
'Inspect method signatures: getDeclaredMethod can retrieve one specifically named method with its parameter types. getReturnType reports the declared result type; getParameterTypes describes the parameters without invoking the method.',
'Inspecter les signatures : getDeclaredMethod récupère une méthode précisément nommée avec ses types de paramètres. getReturnType décrit le type de retour et getParameterTypes les paramètres, sans appeler la méthode.',
'Inspeccionar firmas: getDeclaredMethod recupera un método con nombre y tipos de parámetros específicos. getReturnType informa del tipo de retorno y getParameterTypes describe los parámetros sin invocarlo.',
'Ispeziona le firme: getDeclaredMethod recupera un metodo specifico con nome e tipi dei parametri. getReturnType descrive il tipo restituito e getParameterTypes i parametri senza invocare il metodo.',
'Methodensignaturen ansehen: getDeclaredMethod findet eine spezifisch benannte Methode anhand der Parametertypen. getReturnType liefert den Rückgabetyp, getParameterTypes die Parameter, ohne die Methode aufzurufen.',
'Inspecione assinaturas: getDeclaredMethod encontra um método específico pelo nome e tipos dos parâmetros. getReturnType informa o tipo de retorno e getParameterTypes descreve os parâmetros sem invocá-lo.'
],program('import java.lang.reflect.*;\npublic class Main {\n    static class Price { int total(int quantity) { return quantity * 2; } }\n    public static void main(String[] args) throws ReflectiveOperationException {\n        Method method = Price.class.getDeclaredMethod("total", int.class);\n        System.out.println(method.getName());\n        System.out.println(method.getReturnType().getSimpleName());\n        System.out.println(method.getParameterTypes()[0].getSimpleName());\n    }\n}','total\nint\nint')),
card([
'Invoke one explicitly allowed method: getMethod selects a public method on a known local class and invoke calls it with the given instance and arguments. Use normal method calls when possible; never execute methods selected from arbitrary external input.',
'Appeler une seule méthode explicitement autorisée : getMethod choisit une méthode publique d’une classe locale connue et invoke l’appelle avec l’instance et les arguments. Utilisez les appels ordinaires si possible ; n’exécutez jamais des méthodes choisies par une entrée externe arbitraire.',
'Invocar un método explícitamente permitido: getMethod selecciona un método público de una clase local conocida e invoke lo llama con instancia y argumentos. Usa llamadas normales cuando sea posible; nunca ejecutes métodos elegidos desde entrada externa arbitraria.',
'Invoca un solo metodo consentito: getMethod seleziona un metodo pubblico su una classe locale nota e invoke lo richiama con istanza e argomenti. Usa chiamate normali se possibile; non eseguire metodi scelti da input esterno arbitrario.',
'Eine ausdrücklich erlaubte Methode aufrufen: getMethod wählt eine öffentliche Methode einer bekannten lokalen Klasse, invoke ruft sie mit Instanz und Argumenten auf. Bevorzuge gewöhnliche Aufrufe; führe nie beliebig extern ausgewählte Methoden aus.',
'Invoque um método explicitamente permitido: getMethod seleciona um método público de classe local conhecida e invoke o chama com a instância e os argumentos. Prefira chamadas normais; nunca execute métodos escolhidos por entrada externa arbitrária.'
],program('import java.lang.reflect.*;\npublic class Main {\n    public static class Price { public int total(int quantity) { return quantity * 2; } }\n    public static void main(String[] args) throws ReflectiveOperationException {\n        Method method = Price.class.getMethod("total", int.class);\n        System.out.println(method.invoke(new Price(), 3));\n    }\n}','6')),
card([
'Inspect relationships: getSuperclass() reports a direct parent, and isAssignableFrom checks whether an instance of one type can be assigned to another type. These queries help frameworks match known types without changing object state.',
'Inspecter les relations : getSuperclass() indique le parent direct et isAssignableFrom vérifie si une instance d’un type peut être affectée à un autre. Ces requêtes aident les frameworks à faire correspondre des types connus sans modifier l’état des objets.',
'Inspeccionar relaciones: getSuperclass() devuelve el padre directo e isAssignableFrom comprueba si una instancia de un tipo se puede asignar a otro. Estas consultas ayudan a frameworks a relacionar tipos conocidos sin modificar estados.',
'Ispeziona le relazioni: getSuperclass() indica il padre diretto e isAssignableFrom verifica se un’istanza di un tipo è assegnabile a un altro. Aiutano i framework a confrontare tipi noti senza alterare lo stato degli oggetti.',
'Beziehungen prüfen: getSuperclass() zeigt den direkten Obertyp, isAssignableFrom prüft die Zuweisungskompatibilität eines anderen Typs. Frameworks können damit bekannte Typen vergleichen, ohne Objektzustände zu verändern.',
'Inspecione relações: getSuperclass() informa o pai direto e isAssignableFrom verifica se uma instância de um tipo pode ser atribuída a outro. Essas consultas ajudam frameworks a relacionar tipos conhecidos sem alterar o estado dos objetos.'
],main('System.out.println(Card.class.getSuperclass().getSimpleName());\nSystem.out.println(Payment.class.isAssignableFrom(Card.class));\nSystem.out.println(Card.class.isAssignableFrom(Payment.class));','Payment\ntrue\nfalse','static class Payment {}\nstatic class Card extends Payment {}')),
card([
'Handle absent metadata: looking for a nonexistent method on a known class throws NoSuchMethodException. Catching this expected failure allows a tool to report that the method is unavailable rather than crash or execute a different method.',
'Traiter les métadonnées absentes : chercher une méthode inexistante d’une classe connue lance NoSuchMethodException. Intercepter cet échec attendu permet de signaler l’absence au lieu de s’arrêter ou d’appeler une autre méthode.',
'Gestionar metadatos ausentes: buscar un método inexistente en una clase conocida lanza NoSuchMethodException. Capturar este fallo esperado permite informar de su ausencia sin detenerse ni ejecutar otro método.',
'Gestisci metadati assenti: cercare un metodo inesistente su una classe nota lancia NoSuchMethodException. Intercettare questo fallimento atteso permette di segnalare l’assenza senza arrestare o chiamare un altro metodo.',
'Fehlende Metadaten behandeln: Nach einer nicht existierenden Methode einer bekannten Klasse zu suchen wirft NoSuchMethodException. Durch gezieltes Abfangen meldet das Tool die fehlende Methode, statt abzustürzen oder eine andere aufzurufen.',
'Trate metadados ausentes: buscar um método inexistente de uma classe conhecida lança NoSuchMethodException. Capturar essa falha esperada permite informar sua ausência sem encerrar nem executar outro método.'
],main('try {\n    Product.class.getMethod("missing");\n} catch (NoSuchMethodException e) {\n    System.out.println("Method unavailable");\n}','Method unavailable','public static class Product { public String getName() { return "Book"; } }')),
],
'jp-annotation': [
card([
'Runtime retention: @Retention(RetentionPolicy.RUNTIME) makes an annotation visible through reflection while a program is running. isAnnotationPresent checks whether a known declaration contains that annotation, and the marked greet method returns true.',
'Rétention à l’exécution : @Retention(RetentionPolicy.RUNTIME) rend une annotation visible par réflexion pendant l’exécution du programme. isAnnotationPresent vérifie si une déclaration connue porte cette annotation ; la méthode greet marquée renvoie true.',
'Retención en ejecución: @Retention(RetentionPolicy.RUNTIME) hace que la anotación sea visible mediante reflexión durante la ejecución. isAnnotationPresent comprueba si una declaración conocida tiene la anotación y devuelve true para greet.',
'Retention a runtime: @Retention(RetentionPolicy.RUNTIME) rende visibile l’annotazione tramite reflection durante l’esecuzione. isAnnotationPresent verifica se una dichiarazione nota possiede l’annotazione e per greet restituisce true.',
'Laufzeit-Retention: @Retention(RetentionPolicy.RUNTIME) macht die Annotation während der Programmausführung per Reflection sichtbar. isAnnotationPresent prüft eine bekannte Deklaration; bei der markierten Methode greet ergibt sich true.',
'Retenção em execução: @Retention(RetentionPolicy.RUNTIME) torna uma anotação visível por reflexão durante a execução. isAnnotationPresent verifica uma declaração conhecida; para greet anotado, retorna true.'
],0),
card([
'Restrict annotation placement: @Target(ElementType.METHOD) tells the compiler that Execute belongs on method declarations. Inspecting this metadata confirms METHOD; applying it to a field or class would be rejected at compile time.',
'Restreindre l’emplacement : @Target(ElementType.METHOD) indique au compilateur que Execute s’applique aux méthodes. L’inspection des métadonnées confirme METHOD ; l’application à un champ ou une classe serait refusée à la compilation.',
'Restringir ubicación: @Target(ElementType.METHOD) indica al compilador que Execute se aplica a declaraciones de métodos. Inspeccionar sus metadatos confirma METHOD; aplicarla a un campo o clase sería rechazado al compilar.',
'Limita il posizionamento: @Target(ElementType.METHOD) dice al compilatore che Execute si applica ai metodi. I metadati confermano METHOD; applicarla a un campo o a una classe verrebbe rifiutato in compilazione.',
'Platzierung beschränken: @Target(ElementType.METHOD) sagt dem Compiler, dass Execute auf Methodendeklarationen gehört. Die Metadaten bestätigen METHOD; auf einem Feld oder einer Klasse wäre die Annotation unzulässig.',
'Restrinja a aplicação: @Target(ElementType.METHOD) informa ao compilador que Execute pertence às declarações de métodos. Inspecionar os metadados confirma METHOD; aplicá-la a campo ou classe seria rejeitado na compilação.'
],1),
card([
'Invoke only an explicitly permitted method: reflection can execute code, so it is not a general-purpose user-controlled command interface. Here getMethod names the known local greet method directly and invoke runs it; no external string chooses what executes.',
'Appeler uniquement une méthode explicitement autorisée : la réflexion peut exécuter du code et ne doit donc pas servir d’interface de commande arbitraire. Ici getMethod nomme directement greet, une méthode locale connue, puis invoke l’exécute.',
'Invocar solo un método permitido: reflexión puede ejecutar código, así que no debe convertirse en una interfaz de comandos arbitrarios. Aquí getMethod nombra directamente el método local greet e invoke lo ejecuta.',
'Invoca solo un metodo consentito: reflection può eseguire codice, quindi non deve diventare un’interfaccia di comandi arbitrari. Qui getMethod indica direttamente il metodo locale greet e invoke lo esegue.',
'Nur ausdrücklich erlaubte Methoden ausführen: Reflection kann Code ausführen und ist deshalb keine frei steuerbare Befehlsschnittstelle. Hier benennt getMethod die bekannte lokale Methode greet direkt und invoke führt sie aus.',
'Invoque somente um método permitido: reflexão pode executar código, então não deve virar uma interface de comandos arbitrários. Aqui getMethod indica diretamente o método local greet e invoke o executa.'
],2),
card([
'Marked versus unmarked methods: annotations do not apply automatically to every declaration in a class. Compare two explicitly known methods, and observe that only the one carrying @Execute is reported as marked.',
'Méthodes marquées ou non : les annotations ne s’appliquent pas automatiquement à toutes les déclarations d’une classe. Comparez deux méthodes explicitement connues ; seule celle portant @Execute est signalée comme marquée.',
'Métodos marcados y no marcados: las anotaciones no se aplican automáticamente a todas las declaraciones de una clase. Compara dos métodos conocidos explícitamente; solo el que lleva @Execute aparece marcado.',
'Metodi marcati e non marcati: le annotazioni non si applicano automaticamente a tutte le dichiarazioni di una classe. Confronta due metodi noti; solo quello con @Execute risulta marcato.',
'Markierte und unmarkierte Methoden: Annotationen gelten nicht automatisch für alle Deklarationen einer Klasse. Vergleiche zwei ausdrücklich bekannte Methoden; nur die mit @Execute wird als markiert erkannt.',
'Métodos marcados e não marcados: anotações não são aplicadas automaticamente a todas as declarações de uma classe. Compare dois métodos explicitamente conhecidos; apenas aquele com @Execute aparece marcado.'
],program('import java.lang.annotation.*;\npublic class Main {\n    @Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD)\n    @interface Execute {}\n    public static class Job { @Execute public void run() {} public void stop() {} }\n    public static void main(String[] args) throws Exception {\n        System.out.println(Job.class.getMethod("run").isAnnotationPresent(Execute.class));\n        System.out.println(Job.class.getMethod("stop").isAnnotationPresent(Execute.class));\n    }\n}','true\nfalse')),
card([
'CLASS retention is different: a CLASS-retained annotation can be recorded in the compiled class file but is not required to be visible through runtime reflection. The same method is marked in source, yet isAnnotationPresent returns false.',
'La rétention CLASS est différente : une annotation CLASS peut être enregistrée dans le fichier compilé mais n’a pas à être visible par réflexion à l’exécution. La méthode est marquée dans la source, pourtant isAnnotationPresent renvoie false.',
'CLASS es distinto: una anotación con retención CLASS puede almacenarse en el archivo compilado, pero no tiene que ser visible mediante reflexión en ejecución. El método está marcado en fuente, pero isAnnotationPresent devuelve false.',
'CLASS è diverso: un’annotazione con retention CLASS può essere registrata nel file compilato, ma non deve essere visibile tramite reflection a runtime. Il metodo è marcato nel sorgente, eppure isAnnotationPresent restituisce false.',
'CLASS-Retention ist anders: Eine CLASS-Annotation kann in der kompilierten Klassendatei stehen, muss jedoch nicht per Laufzeit-Reflection sichtbar sein. Die Methode ist im Quelltext markiert; isAnnotationPresent ergibt dennoch false.',
'Retenção CLASS é diferente: uma anotação com CLASS pode ficar no arquivo compilado, mas não precisa estar visível por reflexão durante a execução. O método está marcado no código-fonte, porém isAnnotationPresent retorna false.'
],program('import java.lang.annotation.*;\npublic class Main {\n    @Retention(RetentionPolicy.CLASS) @Target(ElementType.METHOD)\n    @interface Execute {}\n    public static class Job { @Execute public void run() {} }\n    public static void main(String[] args) throws Exception {\n        System.out.println(Job.class.getMethod("run").isAnnotationPresent(Execute.class));\n    }\n}','false')),
card([
'Annotation elements and defaults: an annotation can declare a typed element and provide a default value. A Tag without arguments uses General, so reading Tag.value() returns that string without needing a separate configuration object.',
'Éléments et valeurs par défaut : une annotation peut déclarer un élément typé avec une valeur par défaut. Tag sans arguments utilise General ; Tag.value() renvoie donc cette chaîne sans objet de configuration séparé.',
'Elementos y valores predeterminados: una anotación declara un elemento tipado con valor por defecto. Tag sin argumentos usa General; Tag.value() devuelve ese texto sin un objeto de configuración separado.',
'Elementi e default: un’annotazione può dichiarare un elemento tipizzato con un valore predefinito. Tag senza argomenti usa General; Tag.value() restituisce la stringa senza un oggetto di configurazione separato.',
'Annotationselemente und Standardwerte: Eine Annotation kann ein typisiertes Element mit Standardwert deklarieren. Tag ohne Argumente verwendet General; Tag.value() liefert den Text ohne separates Konfigurationsobjekt.',
'Elementos e valores padrão: uma anotação pode declarar um elemento tipado com valor padrão. Tag sem argumentos usa General; Tag.value() devolve esse texto sem objeto de configuração separado.'
],program('import java.lang.annotation.*;\npublic class Main {\n    @Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD)\n    @interface Tag { String value() default "General"; }\n    public static class Job { @Tag public void run() {} }\n    public static void main(String[] args) throws Exception {\n        Tag tag = Job.class.getMethod("run").getAnnotation(Tag.class);\n        System.out.println(tag.value());\n    }\n}','General')),
card([
'Required annotation elements: an element without a default must be supplied when applying the annotation. The method below provides both a label and a priority, and reflection reads these typed values as metadata rather than executing code.',
'Éléments obligatoires : un élément sans valeur par défaut doit être fourni lors de l’application de l’annotation. La méthode donne un libellé et une priorité ; la réflexion lit ces valeurs typées comme métadonnées sans exécuter de code.',
'Elementos obligatorios: un elemento sin valor por defecto debe proporcionarse al aplicar la anotación. El método define etiqueta y prioridad; reflexión lee esos valores tipados como metadatos sin ejecutar código.',
'Elementi obbligatori: un elemento senza default va fornito quando si applica l’annotazione. Il metodo specifica etichetta e priorità; reflection legge i valori tipizzati come metadati senza eseguire codice.',
'Pflichtelemente: Ein Element ohne Standardwert muss bei Verwendung angegeben werden. Die Methode setzt Bezeichnung und Priorität; Reflection liest diese typisierten Metadaten, ohne Code auszuführen.',
'Elementos obrigatórios: um elemento sem padrão precisa ser informado ao aplicar a anotação. O método fornece rótulo e prioridade; reflexão lê esses valores tipados como metadados, sem executar código.'
],program('import java.lang.annotation.*;\npublic class Main {\n    @Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD)\n    @interface TaskInfo { String label(); int priority(); }\n    public static class Job { @TaskInfo(label="Report", priority=2) public void run() {} }\n    public static void main(String[] args) throws Exception {\n        TaskInfo info = Job.class.getMethod("run").getAnnotation(TaskInfo.class);\n        System.out.println(info.label() + ": " + info.priority());\n    }\n}','Report: 2')),
card([
'Annotations on types: ElementType.TYPE permits metadata on a class declaration, instead of a method. Here Product has a @Category annotation, so getAnnotation on the Class object reads its value without creating a Product instance.',
'Annotations sur les types : ElementType.TYPE autorise des métadonnées sur une déclaration de classe plutôt que sur une méthode. Product porte @Category ; getAnnotation sur l’objet Class lit sa valeur sans créer d’instance Product.',
'Anotaciones en tipos: ElementType.TYPE permite metadatos en la declaración de una clase, no en un método. Product lleva @Category; getAnnotation sobre Class lee su valor sin crear una instancia Product.',
'Annotazioni sui tipi: ElementType.TYPE permette metadati su una dichiarazione di classe invece di un metodo. Product ha @Category; getAnnotation sull’oggetto Class legge il valore senza creare un’istanza Product.',
'Annotationen an Typen: ElementType.TYPE erlaubt Metadaten an einer Klassendeklaration statt einer Methode. Product trägt @Category; getAnnotation am Class-Objekt liest den Wert ohne eine Product-Instanz zu erzeugen.',
'Anotações em tipos: ElementType.TYPE permite metadados na declaração de uma classe, em vez de método. Product tem @Category; getAnnotation em Class lê o valor sem criar uma instância Product.'
],main('Category category = Product.class.getAnnotation(Category.class);\nSystem.out.println(category.value());','Books','@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.TYPE)\n@interface Category { String value(); }\n@Category("Books") static class Product {}',annotations)),
card([
'Annotations on fields: ElementType.FIELD supports metadata attached to field declarations. Here a custom Label is read from a known local field, useful for schema descriptions while the private field itself remains inaccessible from ordinary external code.',
'Annotations sur les champs : ElementType.FIELD permet des métadonnées sur les champs. Ici un Label personnalisé est lu depuis un champ local connu, utile pour décrire un schéma ; le champ privé reste inaccessible au code externe ordinaire.',
'Anotaciones en campos: ElementType.FIELD permite metadatos asociados a campos. Aquí se lee Label de un campo local conocido, útil para describir esquemas; el campo privado permanece inaccesible al código externo ordinario.',
'Annotazioni sui campi: ElementType.FIELD consente metadati sulle dichiarazioni dei campi. Si legge Label da un campo locale noto, utile per descrivere schemi; il campo privato resta inaccessibile al normale codice esterno.',
'Annotationen an Feldern: ElementType.FIELD ermöglicht Metadaten an Felddeklarationen. Hier wird Label von einem bekannten lokalen Feld gelesen, nützlich für Schemabeschreibungen; das private Feld bleibt für gewöhnlichen externen Code unzugänglich.',
'Anotações em campos: ElementType.FIELD permite metadados nas declarações de campos. Aqui Label é lida de um campo local conhecido, útil para descrever esquemas; o campo privado continua inacessível a código externo comum.'
],program('import java.lang.annotation.*;\npublic class Main {\n    @Retention(RetentionPolicy.RUNTIME) @Target(ElementType.FIELD)\n    @interface Label { String value(); }\n    static class Product { @Label("Product name") private String name; }\n    public static void main(String[] args) throws Exception {\n        Label label = Product.class.getDeclaredField("name").getAnnotation(Label.class);\n        System.out.println(label.value());\n    }\n}','Product name')),
card([
'Metadata does not execute methods by itself: @Execute is just information unless a framework or your program reads it and deliberately runs the allowed action. This demo inspects the annotation and prints a message without invoking the method.',
'Les métadonnées n’exécutent pas les méthodes seules : @Execute est une information tant qu’un framework ou votre programme ne la lit et n’exécute volontairement une action permise. Cette démo inspecte l’annotation sans appeler la méthode.',
'Los metadatos no ejecutan métodos por sí solos: @Execute es solo información hasta que un framework o tu programa la lea y ejecute deliberadamente una acción permitida. Esta demo inspecciona la anotación sin invocar el método.',
'I metadati non eseguono metodi da soli: @Execute è soltanto informazione finché un framework o il programma non la legge ed esegue volontariamente un’azione consentita. La demo ispeziona l’annotazione senza invocare il metodo.',
'Metadaten führen Methoden nicht selbst aus: @Execute ist nur Information, bis ein Framework oder Programm sie liest und bewusst eine erlaubte Aktion ausführt. Die Demo prüft die Annotation ohne Methodenaufruf.',
'Metadados não executam métodos sozinhos: @Execute é apenas informação até um framework ou programa lê-la e executar deliberadamente a ação permitida. Esta demo inspeciona a anotação sem invocar o método.'
],program('import java.lang.annotation.*;\npublic class Main {\n    @Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD)\n    @interface Execute {}\n    public static class Job { @Execute public void run() { System.out.println("Running"); } }\n    public static void main(String[] args) throws Exception {\n        if (Job.class.getMethod("run").isAnnotationPresent(Execute.class)) {\n            System.out.println("Metadata found");\n        }\n    }\n}','Metadata found')),
card([
'List selected method metadata in stable order: inspect a controlled local class, filter by annotation, and sort names before printing. This shows which methods are marked without executing any of them, independent of reflection’s unspecified ordering.',
'Lister les métadonnées sélectionnées dans un ordre stable : inspectez une classe locale contrôlée, filtrez par annotation et triez les noms avant affichage. Cela indique les méthodes marquées sans les exécuter, indépendamment de l’ordre non spécifié de la réflexion.',
'Listar metadatos seleccionados en orden estable: inspecciona una clase local controlada, filtra por anotación y ordena los nombres antes de imprimir. Muestra métodos marcados sin ejecutarlos, independientemente del orden de reflexión.',
'Elenca metadati selezionati in ordine stabile: ispeziona una classe locale controllata, filtra per annotazione e ordina i nomi prima di stamparli. Mostra i metodi marcati senza eseguirli, indipendentemente dall’ordine della reflection.',
'Ausgewählte Methodenmetadaten stabil auflisten: Untersuche eine kontrollierte lokale Klasse, filtere nach Annotation und sortiere die Namen. Das zeigt markierte Methoden ohne Ausführung und unabhängig von der nicht garantierten Reflection-Reihenfolge.',
'Liste metadados selecionados em ordem estável: inspecione uma classe local controlada, filtre por anotação e ordene os nomes antes de exibir. Isso mostra métodos marcados sem executá-los, independentemente da ordem da reflexão.'
],main('Arrays.stream(Job.class.getDeclaredMethods())\n    .filter(m -> m.isAnnotationPresent(Execute.class))\n    .map(Method::getName).sorted().forEach(System.out::println);','alpha\nzeta','@Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD)\n@interface Execute {}\nstatic class Job {\n    @Execute public void zeta() {}\n    public void hidden() {}\n    @Execute public void alpha() {}\n}',annotations)),
card([
'Combine annotation and a strict allowlist: only a hard-coded known method is eligible, and its annotation and signature are verified before invocation. The other annotated method never executes; annotations alone should not grant permission to run arbitrary code.',
'Combiner annotation et liste d’autorisation stricte : seule une méthode connue et fixée dans le code est éligible ; son annotation et sa signature sont vérifiées avant l’appel. L’autre méthode annotée ne s’exécute jamais ; l’annotation seule ne doit pas autoriser du code arbitraire.',
'Combinar anotación y lista de permisos estricta: solo un método conocido y fijo es elegible; se verifican su anotación y firma antes de invocarlo. El otro método anotado nunca se ejecuta; una anotación por sí sola no debe permitir código arbitrario.',
'Combina annotazione e lista di permessi stretta: solo un metodo noto e fissato nel codice è idoneo; annotazione e firma vengono verificate prima dell’invocazione. L’altro metodo annotato non viene eseguito; l’annotazione sola non autorizza codice arbitrario.',
'Annotation und strikte Erlaubnisliste verbinden: Nur eine fest benannte bekannte Methode ist zulässig, und Annotation sowie Signatur werden vor dem Aufruf geprüft. Die andere annotierte Methode läuft nicht; eine Annotation allein erlaubt keinen beliebigen Code.',
'Combine anotação e lista de permissões restrita: apenas um método conhecido e fixo é elegível, e sua anotação e assinatura são verificadas antes da invocação. O outro método anotado nunca executa; uma anotação sozinha não deve autorizar código arbitrário.'
],program('import java.lang.annotation.*;\nimport java.lang.reflect.*;\npublic class Main {\n    @Retention(RetentionPolicy.RUNTIME) @Target(ElementType.METHOD)\n    @interface Execute {}\n    public static class Job {\n        @Execute public void run() { System.out.println("Running job"); }\n        @Execute public void other() { System.out.println("Not selected"); }\n    }\n    public static void main(String[] args) throws Exception {\n        Method allowed = Job.class.getMethod("run");\n        if (allowed.isAnnotationPresent(Execute.class) && allowed.getParameterCount() == 0\n                && allowed.getReturnType() == void.class) {\n            allowed.invoke(new Job());\n        }\n    }\n}','Running job')),
],
} satisfies ExpansionPack;

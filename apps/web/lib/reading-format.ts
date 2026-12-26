// Keep lesson text intact. Only split a clear short label or introductory
// sentence from its explanation, and style familiar Java constructs as code.
export function splitConcept(text:string):{heading:string;body:string}{
    const label=text.match(/^(.{1,64}?)(?:\s—\s|:\s)(.+)$/u);
    if(label)return {heading:label[1],body:label[2]};
    const sentence=text.match(/^(.{1,90}?[.!?])\s+(.+)$/u);
    if(sentence)return {heading:sentence[1],body:sentence[2]};
    return {heading:'',body:text};
}

export type ReadingPart={text:string;code:boolean};
// Match complete identifiers rather than substrings of natural language.
const javaTerms=/\b(?:Scanner scanner = new Scanner\(System\.in\);|import java\.util\.(?:Scanner|Locale);|scanner\.(?:nextLine|nextInt|nextDouble|next|hasNextInt|close)\(\)|scanner\.useLocale\(Locale\.US\)|new Scanner\(System\.in\)|System\.in|Locale\.US|(?:nextLine|nextInt|nextDouble|next|hasNextInt)\(\)|(?:Scanner|BigDecimal|InputMismatchException|java\.util)|System\.out\.println(?:\([^;\n]*?\);)?|Integer\.valueOf\((?:age|38)\)|boxed\.intValue\(\)|List<Integer>|String\[\]|int (?:age|value|unboxed|stockQuantity|addedQuantity|totalStock)\s*=\s*[^;\n]+;|Integer boxed = age;|var [A-Za-z_$][A-Za-z0-9_$]*\s*=\s*[^;\n]+;|boolean active = true;|(?:public static void main\(String\[\] args\))|(?:public class Main)|(?:static final)|(?:EnumType\.STRING)|(?:String|Integer|Boolean|Character|Double|Float|Byte|Short|Long|NullPointerException|MAX_STOCK|camelCase|PascalCase|UPPER_SNAKE_CASE|autoboxing|unboxing|stockQuantity|addedQuantity|totalStock|unknownAge|boxed|unboxed|boolean|char|int|byte|short|long|float|double|void|static|var|true|false|null|args))(?=$|[^\p{L}\p{N}_])/gu;

export function readingParts(text:string):ReadingPart[]{
    const parts:ReadingPart[]=[];
    let pos=0;
    for(const match of text.matchAll(javaTerms)){
        const start=match.index;
        if(start>pos)parts.push({text:text.slice(pos,start),code:false});
        parts.push({text:match[0],code:true});
        pos=start+match[0].length;
    }
    if(pos<text.length)parts.push({text:text.slice(pos),code:false});
    return parts;
}

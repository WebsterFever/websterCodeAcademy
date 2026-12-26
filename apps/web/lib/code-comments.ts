import {javaLanguage} from '@codemirror/lang-java';
import type {Locale} from './i18n';
import {explain,type CommentKey} from './code-comment-text';

type Node=ReturnType<typeof javaLanguage.parser.parse>['topNode'];
type Note={line:number;text:string};

// These are teaching overlays, not edits to a student's Java source.
// Only recognized syntax is explained. Incomplete or unfamiliar code is
// deliberately left alone rather than inventing its behavior.
const methodNotes:Record<string,CommentKey>={
    nextLine:'readLine',nextInt:'readInt',nextDouble:'readDouble',next:'readToken',
    hasNextInt:'hasInt',append:'append',add:'add',put:'put',remove:'remove',get:'get',
    sort:'sort',stream:'stream',filter:'filter',map:'map',flatMap:'flatMap',
    mapToDouble:'mapToDouble',collect:'collect',groupingBy:'grouping',joining:'joining',
    sum:'sum',average:'average',orElse:'orElse',toList:'toList',forEach:'forEach',
    sorted:'sorted',parseInt:'parseInt',getDeclaredFields:'fields',getDeclaredMethods:'methods',invoke:'invoke',
};
function children(node:Node){
    const list:Node[]=[];
    for(let child=node.firstChild;child;child=child.nextSibling)list.push(child);
    return list;
}
export function explainCode(code:string,locale:Locale='en'):Note[]{
    const lines=code.split('\n');
    const starts=[0];
    for(let i=0;i<lines.length-1;i++)starts.push(starts[i]+lines[i].length+1);
    function lineOf(position:number){
        let lo=0,hi=starts.length;
        while(lo+1<hi){const mid=(lo+hi)>>1;if(starts[mid]<=position)lo=mid;else hi=mid;}
        return lo+1;
    }
    const raw=(n:Node|null|undefined)=>n?code.slice(n.from,n.to):'';
    const shorten=(s:string)=>{
        const compact=s.replace(/\s+/g,' ').trim();
        return compact.length>70?compact.slice(0,67)+'…':compact;
    };
    const notes=new Map<number,{from:number;text:string}[]>();
    const declaredTypes=new Map<string,string>();
    function add(node:Node,key:CommentKey,params:Record<string,string>={}){
        const line=lineOf(node.from);
        if(!lines[line-1]?.trim())return;
        const text=explain(locale,key,params);
        const current=notes.get(line)||[];
        if(!current.some(note=>note.text===text))notes.set(line,[...current,{from:node.from,text}]);
    }
    function condition(node:Node){
        return shorten(raw(node.getChild('ParenthesizedExpression')||node.getChild('ForSpec')))||'condition';
    }
    function declaration(node:Node,field:boolean){
        const modifiers=raw(node.getChild('Modifiers'));
        const declarators=node.getChildren('VariableDeclarator');
        for(const d of declarators){
            const name=raw(d.getChild('Definition'));
            if(!name)continue;
            const type=shorten(code.slice(node.getChild('Modifiers')?.to||node.from,d.from));
            const valueNode=children(d).find((n,i,arr)=>i>0&&arr[i-1].name==='AssignOp');
            const value=shorten(raw(valueNode));
            declaredTypes.set(name,type);
            const target=declarators.length===1?node:d;
            if(field&&modifiers.includes('private'))add(target,'privateField',{name});
            else if(field)add(target,'field',{name,type});
            if(modifiers.includes('final'))add(target,'constant',{name});
            if(type==='var'&&value){
                const guessed=({IntegerLiteral:/[lL]$/.test(value)?'long':'int',FloatingPointLiteral:/[fF]$/.test(value)?'float':'double',StringLiteral:'String',CharacterLiteral:'char',BooleanLiteral:'boolean'} as Record<string,string>)[valueNode?.name||'']||
                    value.match(/^(Integer|Float|Double|Long|Boolean|Byte|Short|Character)\.valueOf\(/)?.[1]||
                    (value==='true'||value==='false'?'boolean':'');
                add(target,guessed?'inferredType':'inferred',{name,value,type:guessed});
            }
            else if(valueNode?.name==='CastExpression'){
                const targetType=children(valueNode).find(n=>/Type/.test(n.name));
                const castType=raw(targetType);
                const castValue=shorten(raw(valueNode.lastChild));
                const floatingCast=castType==='int'&&(/^(?:double|float)$/.test(declaredTypes.get(castValue)||'')||/^-?\d+\.\d+[fFdD]?$/.test(castValue));
                add(target,floatingCast?'intCastAssign':'cast',{name,type:castType||type,value:castValue||value});
            }else if(valueNode?.name==='ObjectCreationExpression'){
                const actualType=shorten(raw(children(valueNode).find(n=>/Type/.test(n.name))));
                add(target,'newObject',{name,type:actualType||type});
            }else if(valueNode?.name==='ArrayCreationExpression'||valueNode?.name==='ArrayInitializer'){
                add(target,'array',{name});
            }else if(type==='long'&&value&&/^[\w$]+$/.test(value)&&!/^\d/.test(value)){
                add(target,'widen',{name,value});
            }else if(value)add(target,/^(Integer|Float|Double|Long|Boolean|Byte|Short|Character)$/.test(type)&&/^(?:-?\d|true|false|')/.test(value)?'boxed':'variable',{name,type,value});
            else if(!field)add(target,'declaration',{name,type});
        }
    }
    const tree=javaLanguage.parser.parse(code);
    tree.iterate({enter(ref){
        const n=ref.node;
        if(n.type.isError||n.name==='LineComment'||n.name==='BlockComment')return false;
        switch(n.name){
            case 'ImportDeclaration':add(n,'import',{name:shorten(raw(n).replace(/^import\s+/,'').replace(/;$/,''))});break;
            case 'ClassDeclaration':{
                const name=raw(n.getChild('Definition'));
                const head=code.slice(n.from,n.getChild('ClassBody')?.from||n.to);
                const modifiers=raw(n.getChild('Modifiers'));
                const parent=head.match(/\bextends\s+([\w$.]+)/)?.[1];
                const contract=head.match(/\bimplements\s+([\w$.]+)/)?.[1];
                if(name){
                    add(n,modifiers.includes('abstract')?'abstractClass':'class',{name});
                    if(parent)add(n,'inheritance',{name,parent});
                    if(contract)add(n,'implementation',{name,parent:contract});
                }
                break;
            }
            case 'InterfaceDeclaration':add(n,'interface',{name:raw(n.getChild('Definition'))});break;
            case 'EnumDeclaration':add(n,'enum',{name:raw(n.getChild('Definition'))});break;
            case 'EnumConstant':add(n,'enumValue',{name:shorten(raw(n))});break;
            case 'RecordDeclaration':add(n,'record');break;
            case 'AnnotationTypeDeclaration':add(n.getChild('Definition')||n,'annotation',{name:raw(n.getChild('Definition'))});break;
            case 'MarkerAnnotation':if(raw(n)==='@Override')add(n,'override');else add(n,'metadata',{name:shorten(raw(n))});break;
            case 'Annotation':{
                const value=raw(n);
                if(value.includes('@Retention')&&value.includes('RUNTIME'))add(n,'retention');
                else if(value.startsWith('@Target'))add(n,'target',{value:shorten(raw(n.getChild('AnnotationArgumentList')).replace(/^\(|\)$/g,''))});
                else add(n,'metadata',{name:shorten(value)});
                break;
            }
            case 'MethodDeclaration':{
                const name=raw(n.getChild('Definition'));
                if(!name)break;
                const mod=raw(n.getChild('Modifiers'));
                const key=name==='main'&&mod.includes('static')?'main':n.getChild('Block')?'method':mod.includes('abstract')?'returnAbstract':'abstractMethod';
                // A method declaration can start with an annotation on its own line.
                add(n.getChild('Definition')||n,key,{name});break;
            }
            case 'ConstructorDeclaration':add(n,'constructor',{name:raw(n.getChild('Definition'))});break;
            case 'LocalVariableDeclaration':if(n.parent?.name!=='ForSpec')declaration(n,false);break;
            case 'FieldDeclaration':declaration(n,true);break;
            case 'AssignmentExpression':{
                const name=shorten(raw(n.firstChild)),value=shorten(raw(n.lastChild));
                const op=raw(n.getChild('AssignOp'));
                if(name&&value)add(n,op&&op!=='='?'compound':'assign',{name,value,operator:op.slice(0,-1)});break;
            }
            case 'UpdateExpression':if(n.parent?.name!=='ForSpec')add(n,'update',{name:shorten(raw(n).replace(/\+\+|--/g,'')),value:shorten(raw(n))});break;
            case 'ReturnStatement':{
                const value=shorten(raw(n).replace(/^return\s*/,'').replace(/;$/,''));
                add(n,value?'returnValue':'returnVoid',{value});break;
            }
            case 'IfStatement':add(n,'condition',{value:condition(n)});break;
            case 'else':add(n,'else');break;
            case 'ForStatement':add(n,'for',{value:condition(n)});break;
            case 'EnhancedForStatement':add(n,'foreach',{value:condition(n)});break;
            case 'WhileStatement':add(n,'while',{value:condition(n)});break;
            case 'DoStatement':add(n,'do');break;
            case 'BreakStatement':add(n,'break');break;
            case 'ContinueStatement':add(n,'continue');break;
            case 'SwitchStatement':case 'SwitchExpression':add(n,'switch',{value:condition(n)});break;
            case 'SwitchLabel':add(n,raw(n).trim()==='default'?'defaultCase':'case',{value:shorten(raw(n))});break;
            case 'TryStatement':add(n,'try');break;
            case 'TryWithResourcesStatement':add(n,'resources');break;
            case 'CatchClause':add(n,'catch',{value:shorten(raw(n.getChild('CatchFormalParameter')))});break;
            case 'FinallyClause':add(n,'finally');break;
            case 'ThrowStatement':add(n,'throw',{value:shorten(raw(n).replace(/^throw\s+/,'').replace(/;$/,''))});break;
            case 'ExplicitConstructorInvocation':if(raw(n).startsWith('super'))add(n,'super');break;
            case 'InstanceofExpression':add(n,'instanceof');break;
            case 'ArrayInitializer':if(n.parent?.name==='ArrayInitializer')add(n,'row');break;
            case 'ObjectCreationExpression':
                if(raw(n).startsWith('new Scanner(System.in)'))add(n,'inputScanner');
                else if(n.parent?.name!=='VariableDeclarator'){
                    const type=shorten(raw(children(n).find(node=>/Type/.test(node.name))));
                    if(type)add(n,'createObject',{type});
                }
                break;
            case 'UnaryExpression':if(raw(n).startsWith('!'))add(n,'negate');break;
            case 'BinaryExpression':{
                const operands=children(n);
                const op=raw(operands[1]);
                const left=shorten(raw(operands[0])),right=shorten(raw(operands[2]));
                if(op==='&&')add(n,'and');
                else if(op==='||')add(n,'or');
                else if(['==','!=','<','>','<=','>='].includes(op))add(n,'compare',{left,right,operator:op});
                else if(op==='+'&&(left.startsWith('"')||right.startsWith('"')||declaredTypes.get(left)==='String'||declaredTypes.get(right)==='String'))add(n,'concat');
                else if(['+','-','*','/','%'].includes(op)&&left&&right)add(n,'arithmetic',{left,right,operator:op});
                break;
            }
            case 'MethodInvocation':{
                const methodNode=n.getChild('MethodName');
                const method=raw(methodNode);
                if(!method)break;
                const pos=methodNode||n;
                if(method==='println'&&raw(n).startsWith('System.out.')){
                    add(pos,'print',{value:shorten(raw(n.getChild('ArgumentList')).replace(/^\(|\)$/g,''))||'""'});
                }else if(method==='useLocale'&&raw(n).includes('Locale.US')){
                    add(pos,'scannerLocale');
                }else if(method==='close'&&raw(n).startsWith('scanner.')){
                    add(pos,'closeResource');
                }else if(method==='of'&&raw(n).startsWith('List.of(')){
                    add(pos,'listOf');
                }else if(/^comparing(?:Int|Long|Double)?$/.test(method)&&raw(n).startsWith('Comparator.')){
                    add(pos,'compareKey');
                }else if(/^thenComparing(?:Int|Long|Double)?$/.test(method)){
                    add(pos,'tieBreak');
                }else if(Object.hasOwn(methodNotes,method)&&!(method==='get'&&raw(n.getChild('ArgumentList'))==='()')){
                    add(pos,methodNotes[method]);
                }else if(n.parent?.name==='ExpressionStatement'){
                    add(pos,'call',{name:shorten(code.slice(n.from,n.getChild('ArgumentList')?.from||n.to)+'()')});
                }
                break;
            }
        }
    }});
    return Array.from(notes).sort(([a],[b])=>a-b).map(([line,texts])=>({line,text:texts.sort((a,b)=>a.from-b.from).map(note=>note.text).join(' ')}));
}

// Original comments are part of the project, including deliberate disabled code.
// The generated explanations are never included in a compile or saved draft.

import {StateField} from '@codemirror/state';
import {Decoration,EditorView,WidgetType,type DecorationSet} from '@codemirror/view';
import type {Locale} from './i18n';
import {explainCode} from './code-comments';

class ExplanationWidget extends WidgetType {
    constructor(readonly comment:string,readonly indent:number){super();}
    eq(other:ExplanationWidget){return this.comment===other.comment&&this.indent===other.indent;}
    toDOM(){
        const el=document.createElement('div');
        el.className='java-explanation-widget';
        el.style.paddingInlineStart=Math.min(this.indent,24)+'ch';
        el.textContent='// '+this.comment;
        return el;
    }
}

// Block decorations are computed from the current document, but do not alter
// the editor's actual source, selection positions, undo history or run payload.
export function commentDecoration(locale:Locale){
    function build(doc:import('@codemirror/state').Text):DecorationSet{
        const ranges=explainCode(doc.toString(),locale).map(note=>{
            const line=doc.line(note.line);
            const indent=line.text.match(/^\s*/)?.[0].length||0;
            return Decoration.widget({widget:new ExplanationWidget(note.text,indent),block:true,side:-1}).range(line.from);
        });
        return Decoration.set(ranges,true);
    }
    return StateField.define<DecorationSet>({
        create:state=>build(state.doc),
        update:(decorations,transaction)=>transaction.docChanged?build(transaction.state.doc):decorations,
        provide:field=>EditorView.decorations.from(field),
    });
}

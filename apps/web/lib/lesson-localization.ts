import 'server-only';
import type {Lesson,CourseNavigation,CourseTrack} from './course-types';
import type {Locale} from './i18n';
import {examplesFor} from './lesson-examples';
import {expandedExamplesFor,expandedBullets} from './expanded-course';
import fr from './locales/fr-lessons.json';
import es from './locales/es-lessons.json';
import it from './locales/it-lessons.json';
import de from './locales/de-lessons.json';
import pt from './locales/pt-lessons.json';

type LessonText=Pick<Lesson,'title'|'explanation'|'bullets'|'task'>;
type CourseTranslation={modules:string[];lessons:Record<string,LessonText>};
const courseTranslations:Record<Exclude<Locale,'en'>,CourseTranslation>={fr,es,it,de,pt};

function localizeModule(name:string,locale:Locale){
    if(locale==='en')return name;
    const number=name.slice(0,2);
    return number+' · '+courseTranslations[locale].modules[Number(number)-1];
}

export function localizeLesson(lesson:Lesson,locale:Locale):Lesson{
    const additionalExamples=examplesFor(lesson.id,locale);
    const conceptExamples=expandedExamplesFor(lesson.id);
    const minutes=Math.max(30,lesson.minutes);
    if(locale==='en')return {...lesson,minutes,bullets:expandedBullets(lesson,locale),additionalExamples,conceptExamples};
    const text=courseTranslations[locale].lessons[lesson.id];
    if(!text)throw Error('Missing lesson translation: '+lesson.id);
    // Never translate source code, file names, standard input or expected output.
    return {...lesson,...text,minutes,bullets:expandedBullets({id:lesson.id,bullets:text.bullets},locale),additionalExamples,conceptExamples,module:localizeModule(lesson.module,locale)};
}
export function localizeNavigation(navigation:CourseNavigation,locale:Locale):CourseNavigation{
    if(locale==='en')return navigation;
    return navigation.map(module=>({
        name:localizeModule(module.name,locale),
        lessons:module.lessons.map(lesson=>({
            id:lesson.id,title:courseTranslations[locale].lessons[lesson.id].title,
        })),
    }));
}

export function localizeTracks(tracks:CourseTrack[],locale:Locale):CourseTrack[]{
    return tracks.map(track=>({...track,modules:localizeNavigation(track.modules,locale)}));
}

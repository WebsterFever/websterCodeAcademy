export type JavaFile = { name: string; code: string };

export const MAX_FILES = 12;
export const MAX_FILE_BYTES = 16000;
export const MAX_PROJECT_BYTES = 32000;
const filenamePattern = /^[A-Za-z_$][A-Za-z0-9_$]{0,63}\.java$/;
const length = (s: string) => new TextEncoder().encode(s).length;

export function validJavaFilename(name: string) {
    return filenamePattern.test(name);
}

// Accept only flat Java source names; never accept directories, shell syntax,
// duplicate names (including case variants), or non-Java files.
export function validateProject(value: unknown): JavaFile[] {
    if (!Array.isArray(value) || value.length < 1 || value.length > MAX_FILES) {
        throw Error(`A project must contain between 1 and ${MAX_FILES} Java files.`);
    }
    const names = new Set<string>();
    let total = 0;
    const files: JavaFile[] = [];
    for (const item of value) {
        if (!item || typeof item !== 'object') throw Error('Invalid Java file.');
        const { name, code } = item as Record<string, unknown>;
        if (typeof name !== 'string' || !validJavaFilename(name)) {
            throw Error('Use a valid Java filename, such as Person.java. Folders are not supported.');
        }
        if (names.has(name.toLowerCase())) throw Error('Java filenames must be unique.');
        names.add(name.toLowerCase());
        if (typeof code !== 'string' || length(code) > MAX_FILE_BYTES) {
            throw Error('A Java file exceeds the allowed size.');
        }
        total += length(code);
        if (total > MAX_PROJECT_BYTES) throw Error('The project exceeds the allowed code size.');
        files.push({ name, code });
    }
    if (!files.some(file => file.name === 'Main.java')) throw Error('Main.java is required.');
    return files;
}

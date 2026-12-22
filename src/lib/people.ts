/**
 * Oficio y nacionalidad concordados: «Actriz cubana», «Director español».
 * El género sale de `nationality` («Cubana», «Española»...), que debe concordar con la persona.
 */
interface Person {
  nationality: string;
}

export const isFeminine = (person: Person): boolean => /^\S*a(\s|$)/.test(person.nationality);

export const withNationality = (role: string, person: Person): string =>
  `${role} ${person.nationality.charAt(0).toLowerCase()}${person.nationality.slice(1)}`;

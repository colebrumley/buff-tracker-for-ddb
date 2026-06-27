// Character identification. Character sheet URLs look like:
//   https://www.dndbeyond.com/characters/123456789
//   https://www.dndbeyond.com/characters/123456789/some-slug
const CHARACTER_PATH = /\/characters\/(\d+)/;

export function getCharacterId(pathname: string = location.pathname): string | null {
  const match = pathname.match(CHARACTER_PATH);
  return match ? match[1]! : null;
}

export function isCharacterSheet(pathname: string = location.pathname): boolean {
  return getCharacterId(pathname) !== null;
}

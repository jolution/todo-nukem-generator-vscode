import { Meta } from './constants';

export interface BadgeMatch {
    offset: number;
    length: number;
    metaName: string;
    value: string;
}

export interface LineSpan {
    startLine: number;
    endLine: number;
}

const nonBadgeMetaNames = new Set(['tbd', 'block-commit']);

export const badgeMetaNames: ReadonlySet<string> = new Set(
    Object.values(Meta)
        .map(meta => meta.key.replace(/[\[\]]/g, ''))
        .filter(name => !nonBadgeMetaNames.has(name))
);

export function findBadges(lineContent: string): BadgeMatch[] {
    const badgeRegex = /\[([a-z-]+):\s*([^\]]+)\]/gi;
    const badges: BadgeMatch[] = [];
    let match;

    while ((match = badgeRegex.exec(lineContent)) !== null) {
        const metaName = match[1].toLowerCase();
        if (!badgeMetaNames.has(metaName)) {
            continue;
        }
        badges.push({
            offset: match.index,
            length: match[0].length,
            metaName,
            value: match[2].trim()
        });
    }
    return badges;
}

export function overlapsAnyLine(span: LineSpan, selections: readonly LineSpan[]): boolean {
    return selections.some(selection => selection.startLine <= span.endLine && selection.endLine >= span.startLine);
}

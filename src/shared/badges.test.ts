import { describe, it, expect } from 'vitest';
import { findBadges, overlapsAnyLine } from './badges';

describe('findBadges', () => {
    it('should create badges for author and ticket with offset and trimmed value', () => {
        const line = 'Add Images [ticket: DUKE-123] [author:  DUKE NUKEM ]';

        expect(findBadges(line)).toEqual([
            { offset: 11, length: 18, metaName: 'ticket', value: 'DUKE-123' },
            { offset: 30, length: 22, metaName: 'author', value: 'DUKE NUKEM' }
        ]);
    });

    it('should normalize meta key case', () => {
        expect(findBadges('[Author: Duke]')[0].metaName).toBe('author');
    });

    it('should skip tbd and block-commit', () => {
        expect(findBadges('[tbd: x] [block-commit: y]')).toEqual([]);
    });

    it('should ignore unknown meta keys and plain classification blocks', () => {
        expect(findBadges('[high] [fix] [foo: bar]')).toEqual([]);
    });
});

describe('overlapsAnyLine', () => {
    it('should return true when a selection is on the badge line', () => {
        expect(overlapsAnyLine({ startLine: 3, endLine: 3 }, [{ startLine: 3, endLine: 3 }])).toBe(true);
    });

    it('should return true when a multi-line selection spans the badge line', () => {
        expect(overlapsAnyLine({ startLine: 3, endLine: 3 }, [{ startLine: 1, endLine: 5 }])).toBe(true);
    });

    it('should return false when no selection touches the badge line', () => {
        expect(overlapsAnyLine({ startLine: 3, endLine: 3 }, [{ startLine: 0, endLine: 2 }, { startLine: 4, endLine: 4 }])).toBe(false);
    });
});

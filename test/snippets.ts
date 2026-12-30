import { describe, it } from 'node:test';
import { ok, strictEqual as equal } from 'node:assert';
import markup from '@emmetio/abbreviation';
import expand from '../src';
import html from '../src/snippets/html.json' assert { type: 'json' };
import xsl from '../src/snippets/xsl.json' assert { type: 'json' };

describe('Snippets', () => {
    it('HTML', () => {
        Object.keys(html).forEach(k => ok(markup(html[k]), k));
        equal(expand('fset>input:c'), '<fieldset><input type="checkbox" name="" id=""></fieldset>');
    });

    it('XSL', () => {
        Object.keys(xsl).forEach(k => ok(markup(xsl[k]), k));
    });

    it('leaves obsolete HTML snippets and their aliases out of completions', () => {
        for (const key of ['isindex', 'applet', 'keygen', 'kg']) {
            ok(!(key in html), key);
        }
        equal(expand('kg'), '<kg></kg>');
    });

    it('numbers custom snippets in the enclosing repeater', () => {
        const snippets = {
            test: '(div>div.aaa{$}+div.bbb{$})',
            row: 'i{$@^}'
        };

        equal(expand('test*2', { snippets }), expand(snippets.test + '*2'));
        equal(expand('section*2>row*2', { snippets }), expand('section*2>i{$@^}*2'));
    });

    it('Invalid snippets', () => {
        const snippets = {
            invalid: 'invalid snippet',
            valid: 'button'
        }

        const result = expand('invalid+valid', { snippets })
        equal(result, '<invalid></invalid>\n<button></button>')
    });
});

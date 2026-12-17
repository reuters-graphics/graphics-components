import { fileURLToPath } from 'node:url';
import * as sass from 'sass';
import { describe, expect, it } from 'vitest';

const mainScss = fileURLToPath(new URL('./main.scss', import.meta.url));

/** Selectors of top-level rules, plus rules nested one level in `@media`. */
const topLevelSelectors = (css: string) => {
  const selectors: string[] = [];
  let depth = 0;
  let buffer = '';
  for (const char of css.replace(/\/\*[\s\S]*?\*\//g, '')) {
    if (char === '{') {
      const selector = buffer.trim();
      const inMedia = depth === 1 && selectors.at(-1)?.startsWith('@media');
      if (depth === 0 || inMedia) selectors.push(selector);
      depth++;
      buffer = '';
    } else if (char === '}' || char === ';') {
      if (char === '}') depth--;
      buffer = '';
    } else {
      buffer += char;
    }
  }
  return selectors.flatMap((s) => s.split(',').map((part) => part.trim()));
};

describe('main.scss', () => {
  it('scopes element styles to Theme and leaves the host page alone', () => {
    const { css } = sass.compile(mainScss);

    const leaks = topLevelSelectors(css).filter(
      (selector) =>
        !/^(\.|:where\(\.reuters-graphics-theme\)|:root\b|@font-face|@media|html$|body$)/.test(
          selector
        )
    );

    expect(leaks).toEqual([]);
    expect(css).toMatch(/^body \{\n {2}margin: 0;/m);
    expect(css).toMatch(/^:where\(\.reuters-graphics-theme\) p \{/m);
  });

  it('sets base text styles below client overrides, not on .theme', () => {
    const { css } = sass.compile(mainScss);
    const selectors = topLevelSelectors(css);

    expect(selectors).not.toContain('.theme');
    expect(selectors).not.toContain(':where(.theme)');
    expect(css).toMatch(
      /^\.theme-client-override \{[^}]*color: var\(--theme-colour-text-primary\)/m
    );
  });
});

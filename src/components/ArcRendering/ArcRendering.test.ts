import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import ArcRendering from './ArcRendering.svelte';
import Article from '../Article/Article.svelte';

const ldJson = (head: string) =>
  JSON.parse(
    head.match(/<script type="application\/ld\+json">(.*?)<\/script>/)![1]
  );

describe('ArcRendering', () => {
  it('writes the Arc render config into the head', () => {
    const { head } = render(ArcRendering, {
      props: { paywall: true, leaderboardAd: false },
    });

    expect(ldJson(head)).toEqual({
      'arcxp:renderMode': 'reuters',
      isAccessibleForFree: false,
      'arcxp:noLeaderboardAd': true,
    });
  });

  it('leaves the render mode empty without the shell', () => {
    const { head } = render(ArcRendering, { props: { shell: false } });

    expect(ldJson(head)['arcxp:renderMode']).toBe('');
  });
});

describe('Article inside the Arc shell', () => {
  const renderArticle = (mode?: string) =>
    render(Article, {
      context:
        mode === undefined ? undefined : (
          new Map([['arcxp:renderMode', () => mode]])
        ),
    }).body;

  it('renders its own <main> without ArcRendering', () => {
    expect(renderArticle()).toContain('<main id="main-content">');
  });

  it('renders its own <main> when the shell is off', () => {
    expect(renderArticle('')).toContain('<main id="main-content">');
  });

  it('skips <main> in the shell, on the server too', () => {
    const body = renderArticle('reuters');

    expect(body).not.toContain('<main');
    expect(body).toContain('<article');
  });
});

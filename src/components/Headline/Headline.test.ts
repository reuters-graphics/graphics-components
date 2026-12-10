import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import Headline from './Headline.svelte';
import SiteHeadline from '../SiteHeadline/SiteHeadline.svelte';
import HeroHeadline from '../HeroHeadline/HeroHeadline.svelte';

const structure =
  /<div class="headline-wrapper[^"]*"[^>]*>\s*<div[^>]*class="article-block[^"]*headline-container[^"]*custom[^"]*"[^>]*>\s*<header class="headline[ "]/;

const cases = [
  ['Headline', Headline, { hed: 'Hed', class: 'custom' }],
  [
    'SiteHeadline',
    SiteHeadline,
    {
      hed: 'Hed',
      class: 'custom',
      authors: ['Jane Doe'],
      publishTime: '2024-01-01T00:00:00Z',
    },
  ],
  [
    'HeroHeadline',
    HeroHeadline,
    {
      hed: 'Hed',
      class: 'custom',
      img: 'hero.jpg',
      stacked: false,
      publishTime: '2024-01-01T00:00:00Z',
    },
  ],
] as const;

const renderBody = (Component: unknown, props: object) =>
  // @ts-expect-error props differ per component
  render(Component, { props }).body.replace(/<!--[^>]*-->/g, '');

const containerClass = (body: string) =>
  body.match(/class="([^"]*headline-container[^"]*)"/)?.[1].split(/\s+/);

describe('headline components share one HTML structure', () => {
  it.each(cases)('%s', (_, Component, props) => {
    expect(renderBody(Component, props)).toMatch(structure);
  });
});

describe('embedded adds a targetable class', () => {
  it.each(cases)('%s', (_, Component, props) => {
    expect(containerClass(renderBody(Component, props))).not.toContain(
      'embedded'
    );
    const embedded = containerClass(
      renderBody(Component, { ...props, embedded: true })
    );
    expect(embedded).toContain('embedded');
    expect(embedded).toContain('fmt-7');
  });
});

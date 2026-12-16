import React from 'react';
import { Unstyled } from '@storybook/addon-docs/blocks';
// @ts-ignore scss
import classes from './styles.module.scss';

export const paletteId = (title) =>
  `palette-${title
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')}`;

const jumpTo = (e, id) => {
  const target = document.getElementById(id);
  if (!target || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({
    behavior: reduce ? 'auto' : 'smooth',
    block: 'start',
  });
  target.focus({ preventScroll: true });
};

const PaletteIndex = ({ palettes }) => (
  <Unstyled>
    <nav aria-label="Palettes on this page" className={classes.index}>
      <ul>
        {palettes.map(({ title, body }) => {
          const id = paletteId(title);
          return (
            <li key={id}>
              <a href={`#${id}`} onClick={(e) => jumpTo(e, id)}>
                <span className={classes.indexName}>{title}</span>
                <span className={classes.strip} aria-hidden="true">
                  {body.map(([hex]) => (
                    <span key={hex} style={{ backgroundColor: hex }} />
                  ))}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  </Unstyled>
);

export default PaletteIndex;

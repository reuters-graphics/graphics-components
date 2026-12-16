import React, { useEffect, useState } from 'react';

import ImportSnippet from './ImportSnippet';
import { paletteId } from './PaletteIndex';
import { extractCssColourVariables } from '../../utils/parseCss';
import { Unstyled } from '@storybook/addon-docs/blocks';
// @ts-ignore scss
import classes from './styles.module.scss';

const Copyable = (props) => {
  const handleClick = async (props) => {
    const copyText = props.wrap ? `var(${props.children})` : props.children;
    await navigator.clipboard.writeText(copyText);
    props.setCopied(true);
  };

  return (
    <button className="copy-btn" onClick={() => handleClick(props)}>
      <span className="material-symbols-outlined">content_copy</span>
      {props.children}
      {props.copied && <div className="copy-tag">Copied</div>}
    </button>
  );
};

const Cell = (props) => {
  const [copied, setCopied] = useState(false);

  let timeout;

  useEffect(() => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => {
      setCopied(false);
    }, 1000);
  }, [copied]);

  const copyProps = { ...props, ...{ copied, setCopied } };

  return props.column === 0 ?
      <div className="swatch-container">
        <div
          className="swatch"
          style={{ backgroundColor: props.children }}
        ></div>
        <span>
          <Copyable {...copyProps}>{props.children}</Copyable>
        </span>
      </div>
    : [
        ...props.children.map((css) => (
          <div key={css}>
            <Copyable {...copyProps} wrap>
              {css}
            </Copyable>
          </div>
        )),
        props.note && (
          <div key="note" className={classes.note}>
            {props.note}
          </div>
        ),
      ];
};

const TD = (props) => (
  <td>
    <Cell {...props}>{props.children}</Cell>
  </td>
);
const TR = (props) => (
  <tr>
    {props.children.map((c, i) => (
      <TD {...props} column={i} key={i}>
        {c}
      </TD>
    ))}
  </tr>
);
const TH = (props) => <th>{props.children}</th>;

const CopyTable = ({
  title = null,
  body,
  copyable,
  mdnLink = null,
  included = false,
  partial,
  js,
  alsoIn,
  notes = {},
}) => {
  const header = ['Colour', 'CSS variable'];
  const aliases = Object.fromEntries(extractCssColourVariables(alsoIn));
  const rows = body.map(([hex, css]) => [
    hex,
    [...css, ...(aliases[hex] ?? [])],
  ]);
  return (
    <Unstyled>
      <div
        className={classes.title}
        id={title ? paletteId(title) : undefined}
        tabIndex={-1}
      >
        {title}
      </div>
      <ImportSnippet included={included} partial={partial} js={js} />
      <table className={classes.table}>
        <thead>
          <tr>
            {header.map((h) => (
              <TH key={h}>{h}</TH>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((b, i) => (
            <TR
              {...{ title, header, body: rows, copyable, mdnLink }}
              note={notes[b[0]]}
              key={i}
            >
              {b}
            </TR>
          ))}
        </tbody>
      </table>
    </Unstyled>
  );
};

export default CopyTable;

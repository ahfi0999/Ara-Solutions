import { Children, Fragment, cloneElement, isValidElement, type CSSProperties, type ReactNode } from 'react';

/*
 * The letter wave on headings' italic accents: each <em> in a title is split into one span per letter, and CSS
 * (`.accent-wave` in globals.css) lifts the letters one after another, like a wave passing through the words,
 * while the heading is on screen. Words stay whole when a line wraps. The heading keeps its full text as its
 * accessible name (`headingLabel`), and the letters are hidden from screen readers, so nothing is spelt out.
 */

type WithChildren = { children?: ReactNode };

/** A title's words as plain text. */
export function plainText(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(plainText).join('');
  if (isValidElement<WithChildren>(node)) return plainText(node.props.children);
  return '';
}

/** Whether a title has an italic accent (an <em>, directly or inside fragments and plain tags). */
function hasAccent(node: ReactNode): boolean {
  return Children.toArray(node).some(
    (child) =>
      isValidElement<WithChildren>(child) &&
      (child.type === 'em' ||
        ((child.type === Fragment || typeof child.type === 'string') && hasAccent(child.props.children))),
  );
}

/** The heading's accessible name when its accent is split into letters, otherwise nothing. */
export const headingLabel = (title: ReactNode) => (hasAccent(title) ? plainText(title) : undefined);

function letters(text: string) {
  let index = 0;
  return text.split(/(\s+)/).map((part, position) =>
    !part || /^\s+$/.test(part) ? (
      part
    ) : (
      <span key={position} className="whitespace-nowrap">
        {Array.from(part).map((letter) => (
          <span key={index} className="wave-letter" style={{ '--i': index++ } as CSSProperties}>
            {letter}
          </span>
        ))}
      </span>
    ),
  );
}

/** The title with each italic accent split into letters. */
export function waveAccents(node: ReactNode): ReactNode {
  return Children.map(node, (child) => {
    if (!isValidElement<WithChildren>(child)) return child;
    if (child.type === 'em') {
      return (
        <em>
          <span aria-hidden>{letters(plainText(child.props.children))}</span>
        </em>
      );
    }
    if (child.type === Fragment || typeof child.type === 'string') {
      return cloneElement(child, undefined, waveAccents(child.props.children));
    }
    return child;
  });
}

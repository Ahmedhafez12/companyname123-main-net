import {
  createElement,
  forwardRef,
  type ComponentPropsWithRef,
  type ElementType,
  type ForwardRefExoticComponent,
  type PropsWithoutRef,
  type RefAttributes,
} from 'react';

type Options = {
  /** Style-only props rendered as data attributes (`$isActive` -> `data-is-active`), not passed to the element. */
  data?: string[];
  /** Style-only props rendered as CSS custom properties (`{ $color: '--color' }`). */
  vars?: Record<string, string>;
  /** Props consumed for styling only and dropped. */
  drop?: string[];
};

const kebab = (s: string) => s.replace(/^\$/, '').replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/**
 * A tiny replacement for styled-components: renders `as` with a CSS Module
 * class (plus any className passed in), turning style-only props into data
 * attributes / CSS variables so they never reach the DOM element.
 */
export function withClass<T extends ElementType, Extra extends object = object>(
  as: T,
  className: string,
  options: Options = {},
) {
  const { data = [], vars = {}, drop = [] } = options;
  const Component = forwardRef<unknown, Record<string, unknown>>((props, ref) => {
    const out: Record<string, unknown> = { ref };
    let style = props.style as Record<string, unknown> | undefined;
    for (const [key, value] of Object.entries(props)) {
      if (data.includes(key)) {
        if (value !== undefined && value !== null && value !== false) {
          out[`data-${kebab(key)}`] = value === true ? '' : String(value);
        }
      } else if (key in vars) {
        if (value !== undefined && value !== null) style = { ...style, [vars[key]]: value };
      } else if (!drop.includes(key) && key !== 'style') {
        out[key] = value;
      }
    }
    out.className = props.className ? `${className} ${props.className}` : className;
    if (style) out.style = style;
    return createElement(as, out);
  });
  Component.displayName = `withClass(${typeof as === 'string' ? as : 'Component'})`;
  return Component as unknown as ForwardRefExoticComponent<
    PropsWithoutRef<ComponentPropsWithRef<T>> & Extra & RefAttributes<unknown>
  >;
}

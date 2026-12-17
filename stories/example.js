import { useEffect, useRef } from 'storybook/preview-api';
import { catalog, disposePreview, preview } from '../demo/catalog.js';
import { setTheme } from '../src/index.js';

export const option = (value, description, choices) => ({ value, description, choices });
export const disabled = option(false, 'Disable the native control.');

export function example(title, description, fields, configure, factory) {
  const render = factory ?? catalog.find(entry => entry[1] === title)?.[2];
  const args = {};
  const argTypes = {};
  for (const [name, { value, description: help, choices }] of Object.entries(fields)) {
    args[name] = value;
    const type = typeof value === 'string' ? 'text' : typeof value;
    argTypes[name] = {
      description: help,
      control: choices ? 'select' : type,
      ...(choices && { options: choices }),
      table: { defaultValue: { summary: JSON.stringify(value) } }
    };
  }
  return {
    args, argTypes,
    parameters: { docs: { description: { story: description } } },
    render(values, context) {
      const global = context.globals.theme || 'light';
      const last = useRef(null);
      const signature = JSON.stringify(values);
      if (last.current?.signature !== signature) {
        const theme = last.current?.global === global ? last.current.scope.dataset.theme : global;
        let cleanup;
        const scope = preview(title, () => {
          const root = render();
          cleanup = configure(root, values);
          return root;
        }, theme);
        last.current = { signature, global, scope, cleanup };
      }
      const { scope, cleanup } = last.current;
      if (last.current.global !== global) {
        setTheme(scope, global);
        scope.querySelector('.demo-preview__head input').checked = global === 'dark';
        last.current.global = global;
      }
      useEffect(() => () => {
        cleanup?.();
        disposePreview(scope);
      }, [scope]);
      return scope;
    }
  };
}

export function text(root, selector, value) {
  const el = root.querySelector(selector);
  if (value?.trim()) el.textContent = value;
}

export function options(value) {
  return String(value).split(',').map(item => item.trim()).filter(Boolean);
}

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { badges, categories, colorways, materials, productFields } from '@/data/products';

// public/admin/config.yml must describe the same fields and values as the
// schema in src/data/products.ts, or the CMS would write files the build rejects.
const config = readFileSync('public/admin/config.yml', 'utf8');
const fieldsBlock = config.slice(config.indexOf('    fields:\n'));

describe('CMS config (public/admin/config.yml)', () => {
  it('edits exactly the product file fields', () => {
    const topLevel = [...fieldsBlock.matchAll(/^ {6}- (?:\{\s*)?name: (\w+)/gm)].map((match) => match[1]);
    expect(topLevel.toSorted()).toEqual(productFields.toSorted());
  });

  it('offers exactly the values the schema accepts', () => {
    const values = new Set([...fieldsBlock.matchAll(/value: (\w+) \}/g)].map((match) => match[1]));
    expect(values).toEqual(new Set([...categories, ...materials, ...badges, ...colorways, 'left', 'right']));
  });

  it('writes the product folders in the single_file i18n shape', () => {
    expect(config).toContain('folder: /ultreia-astro/src/content/products');
    expect(config).toContain("path: '{{slug}}/index'");
    expect(config).toMatch(/structure: single_file\n\s+locales: \[en, es, gl, fr\]\n\s+default_locale: en/);
  });
});

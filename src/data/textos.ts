import type { MarkdownInstance } from 'astro';

interface Frontmatter {
  titulo: string;
  descricao: string;
}

const files = import.meta.glob<MarkdownInstance<Frontmatter>>('../textos/*.md', { eager: true });

/** Páginas de texto (src/textos/*.md): cada arquivo vira /nome/ e /nome.md. */
export const textos = Object.entries(files).map(([path, file]) => ({
  slug: path.split('/').pop()!.replace('.md', ''),
  ...file.frontmatter,
  Content: file.Content,
  markdown: file.rawContent().trim(),
}));

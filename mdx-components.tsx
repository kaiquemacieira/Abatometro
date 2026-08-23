import type { MDXComponents } from "mdx/types";

// Permite customizar globalmente os elementos usados nas páginas .mdx
// (ex: app/jornada/page.mdx). Ver /passo 10 da proposta.
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
  };
}

// Progressive enhancement: no API, no requests, and no changes to the visitor's UI.
export function registerAgentTools(nav = globalThis.navigator, fetchContent = globalThis.fetch) {
  const context = nav?.modelContext;
  if (typeof context?.registerTool !== 'function') return;

  const read = async (key, input) => {
    if (!input || typeof input !== 'object' || Array.isArray(input) || Object.keys(input).length) {
      throw new TypeError('Esta ferramenta não aceita parâmetros.');
    }
    const response = await fetchContent('/mcp-dados.json', {
      credentials: 'omit',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error('Conteúdo público temporariamente indisponível.');
    const data = await response.json();
    if (!data || !Object.hasOwn(data, key)) throw new Error('Conteúdo público inválido.');
    return { content: [{ type: 'text', text: JSON.stringify(data[key], null, 2) }] };
  };

  const tools = [
    {
      name: 'consultar_sistemas_publicos',
      description: 'Consulta os casos publicados de Pedro Paiva: público, problema, solução e links. Não opera os sistemas dos clientes.',
      key: 'sistemas',
    },
    {
      name: 'consultar_contratacao',
      description: 'Consulta as etapas de contratação, dúvidas e canais públicos de contato de Pedro Paiva. Não envia mensagens nem solicita orçamento.',
      key: 'contratacao',
    },
  ];
  for (const { key, ...tool } of tools) {
    try {
      const registered = context.registerTool({
        ...tool,
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        annotations: { readOnlyHint: true },
        execute: (input) => read(key, input),
      });
      // Experimental implementations may return a promise or throw synchronously.
      Promise.resolve(registered).catch(() => {});
    } catch {
      // A failed experimental registration must not affect forms or navigation.
    }
  }
}

registerAgentTools();

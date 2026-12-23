<?php
// Servidor MCP (Model Context Protocol) só de leitura: deixa um assistente de IA consultar os
// sistemas feitos, saber como contratar e montar a mensagem de WhatsApp. Não grava nem envia nada.
// Os dados vêm de mcp-dados.json, gerado no build a partir dos textos da página.

const VERSIONS = ['2025-11-25', '2025-06-18'];
const MAX_BODY = 16384;
const MAX_TEXT = 2000;

function reply(int $status, ?array $body = null): never
{
    http_response_code($status);
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    if ($body !== null) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    }
    exit;
}

function fail(int $status, int $code, string $message, string|int|null $id = null): never
{
    reply($status, ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]]);
}

function result(string|int $id, array|object $result): never
{
    reply(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result]);
}

function text(string $text, bool $isError = false): array
{
    return ['content' => [['type' => 'text', 'text' => $text]], 'isError' => $isError];
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    fail(405, -32000, 'Este servidor MCP aceita apenas POST.');
}

// O protocolo manda recusar chamadas feitas por páginas de outros sites.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && $origin !== 'https://pedropaivaf.dev') {
    fail(403, -32000, 'Origem não permitida.');
}

$version = $_SERVER['HTTP_MCP_PROTOCOL_VERSION'] ?? '';
if ($version !== '' && !in_array($version, VERSIONS, true)) {
    fail(400, -32000, 'Versão do protocolo não suportada. Use: ' . implode(', ', VERSIONS));
}

$raw = file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
if (strlen($raw) > MAX_BODY) {
    fail(413, -32600, 'Pedido grande demais.');
}
$request = json_decode($raw, true);
if (!is_array($request)) {
    fail(400, -32700, 'JSON inválido.');
}
if (($request['jsonrpc'] ?? null) !== '2.0' || !is_string($request['method'] ?? null)) {
    fail(400, -32600, 'Pedido inválido.');
}
if (!array_key_exists('id', $request)) {
    reply(202); // notificação: não tem resposta
}
$id = $request['id'];
if (!is_string($id) && !is_int($id)) {
    fail(400, -32600, 'Pedido inválido.');
}
$params = is_array($request['params'] ?? null) ? $request['params'] : [];

$data = json_decode((string) @file_get_contents(__DIR__ . '/mcp-dados.json'), true);
if (!is_array($data)) {
    fail(500, -32603, 'Dados indisponíveis.', $id);
}

$noInput = ['type' => 'object', 'properties' => new stdClass(), 'additionalProperties' => false];
$readOnly = ['readOnlyHint' => true, 'openWorldHint' => false];
$tools = [
    [
        'name' => 'listar_sistemas',
        'title' => 'Sistemas já feitos',
        'description' => 'Lista os sistemas que Pedro Paiva já fez: para quem, qual problema resolviam e o que fazem.',
        'inputSchema' => $noInput,
        'annotations' => $readOnly,
    ],
    [
        'name' => 'como_contratar',
        'title' => 'Como contratar',
        'description' => 'Explica as etapas, preço, prazo, suporte e os canais de contato.',
        'inputSchema' => $noInput,
        'annotations' => $readOnly,
    ],
    [
        'name' => 'montar_mensagem_whatsapp',
        'title' => 'Montar mensagem de WhatsApp',
        'description' => 'Monta um link do WhatsApp com o pedido de orçamento escrito. Não envia nada: a pessoa abre o link e decide se envia.',
        'inputSchema' => [
            'type' => 'object',
            'properties' => [
                'necessidade' => [
                    'type' => 'string',
                    'description' => 'O que a pessoa precisa. Exemplos: ' . implode('; ', $data['necessidades']) . '.',
                ],
                'como_faz_hoje' => ['type' => 'string', 'description' => 'Como a pessoa faz essa tarefa hoje (opcional).'],
            ],
            'required' => ['necessidade'],
            'additionalProperties' => false,
        ],
        'annotations' => $readOnly,
    ],
];

switch ($request['method']) {
    case 'initialize':
        $asked = $params['protocolVersion'] ?? '';
        result($id, [
            'protocolVersion' => in_array($asked, VERSIONS, true) ? $asked : VERSIONS[0],
            'capabilities' => ['tools' => new stdClass()],
            'serverInfo' => ['name' => 'pedropaivaf.dev', 'title' => 'Pedro Paiva: sistemas sob medida', 'version' => '1.0.0'],
            'instructions' => 'Informações sobre Pedro Paiva, desenvolvedor em Juiz de Fora que cria sistemas sob medida.',
        ]);

    case 'ping':
        result($id, new stdClass());

    case 'tools/list':
        result($id, ['tools' => $tools]);

    case 'tools/call':
        $pretty = JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT;
        $args = is_array($params['arguments'] ?? null) ? $params['arguments'] : [];
        switch ($params['name'] ?? null) {
            case 'listar_sistemas':
                result($id, text(json_encode($data['sistemas'], $pretty)));
            case 'como_contratar':
                result($id, text(json_encode($data['contratacao'], $pretty)));
            case 'montar_mensagem_whatsapp':
                $need = $args['necessidade'] ?? null;
                $today = $args['como_faz_hoje'] ?? '';
                if (!is_string($need) || trim($need) === '' || !is_string($today)) {
                    result($id, text('Informe "necessidade" em texto.', true));
                }
                if (strlen($need) + strlen($today) > MAX_TEXT) {
                    result($id, text('Texto longo demais. Resuma em poucas frases.', true));
                }
                $lines = ['Olá Pedro!', 'Preciso de: ' . rtrim(trim($need), '.') . '.'];
                if (trim($today) !== '') {
                    $lines[] = 'Hoje eu faço assim: ' . trim($today);
                }
                $url = 'https://wa.me/' . $data['whatsapp'] . '?text=' . rawurlencode(implode("\n", $lines));
                result($id, text("Mensagem pronta. A pessoa precisa abrir o link e tocar em enviar:\n" . $url));
            default:
                fail(200, -32602, 'Ferramenta desconhecida.', $id);
        }

    default:
        fail(200, -32601, 'Método não encontrado.', $id);
}

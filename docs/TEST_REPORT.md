# Relatório de testes

## Executado

- `node --check script.js`: passou.
- `git diff --check`: passou, com apenas avisos de conversão de final de linha do Git.
- Verificação de presença dos arquivos PT/EN, eventos, links e novas seções: passou.
- JSON-LD das duas páginas: válido.

## Ainda necessário no ambiente local/publicado

- Testar larguras de 360, 390, 430, 768, 1024 e 1440 px.
- Validar todos os links externos e a mensagem pré-preenchida do WhatsApp.
- Testar a simulação de erro com teclado, leitor de tela e redução de movimento.
- Rodar Lighthouse e registrar resultados de Performance, Acessibilidade, Boas práticas e SEO.
- Confirmar que a experiência inicial não aumenta abandono em uma rodada com usuários reais.

## Limitação

Não declarar aprovação de mobile, Lighthouse, analytics ou leitor de tela antes de executar esses testes.

# Analytics e mensuração

## Estado atual

Não há Google Analytics, Plausible ou outro provedor instalado. O site possui um helper que envia eventos somente quando `window.dataLayer` ou `window.gtag` já existir.

## Eventos preparados

- `hero_cta_click`
- `services_view`
- `diagnostic_view`
- `whatsapp_click`
- `linkedin_click`
- `email_click`

Os eventos incluem apenas localização do elemento e idioma. Não enviam conteúdo de formulário ou dados pessoais.

## Próxima configuração

1. Escolher o provedor e a conta responsável.
2. Definir consentimento e política de privacidade.
3. Configurar o script apenas após a decisão de privacidade.
4. Validar eventos em modo de teste.
5. Criar UTMs para Instagram, LinkedIn, outbound e parceiros.

Não confundir clique no WhatsApp com conversa iniciada, proposta ou contratação.

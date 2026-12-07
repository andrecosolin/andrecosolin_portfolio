# Analytics e mensuração

## Estado atual

Não há Google Analytics, Plausible ou outro provedor instalado. O site possui um helper que envia eventos somente quando `window.dataLayer` ou `window.gtag` já existir.

## Eventos preparados

- `hero_cta_click`
- `services_view`
- `service_click`
- `diagnostic_view`
- `whatsapp_click`
- `linkedin_click`
- `instagram_click`
- `email_click`
- `error_demo_start`

Os eventos incluem apenas localização do elemento e idioma. Não enviam conteúdo de formulário ou dados pessoais.

## Próxima configuração

1. Escolher o provedor e a conta responsável.
2. Definir consentimento e política de privacidade.
3. Configurar o script apenas após a decisão de privacidade.
4. Validar eventos em modo de teste.
5. Criar UTMs para Instagram, LinkedIn, outbound e parceiros.

URLs sugeridas:

- Instagram: `https://qabits.netlify.app/?utm_source=instagram&utm_medium=organic_social&utm_campaign=qa_bits`
- LinkedIn: `https://qabits.netlify.app/?utm_source=linkedin&utm_medium=organic_social&utm_campaign=qa_bits`
- Outbound: `https://qabits.netlify.app/?utm_source=outbound&utm_medium=direct_outreach&utm_campaign=qa_bits`
- Parceiros: `https://qabits.netlify.app/?utm_source=partner&utm_medium=referral&utm_campaign=qa_bits`

Não confundir clique no WhatsApp com conversa iniciada, proposta ou contratação.

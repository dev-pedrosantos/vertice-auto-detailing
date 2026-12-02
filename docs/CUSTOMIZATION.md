# Customização

## Dados comerciais

Arquivo principal: `src/config/business.ts`

Altere nome, slogan, contatos, serviços, textos, feature flags e `demoMode`.

## Tema

- `src/config/theme.ts`
- Variáveis em `src/index.css` (`@theme`)

## Seções

Flags em `business.features`:

- benefits
- services
- about
- portfolio
- process
- impactCta
- faq
- contactForm

## Imagens

Substitua arquivos em `public/images/` mantendo os caminhos do config, ou atualize os caminhos no config.

## Reuso para outros clientes

1. Clone o projeto
2. Atualize `business.ts`
3. Troque imagens
4. Ajuste textos e flags
5. Revise privacidade e `robots` ao sair do modo demo

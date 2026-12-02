# Vértice Auto Detailing

Website demonstrativo premium de estética automotiva — portfólio comercial da **ELIL AI**.

Versão 2: landing comercial sofisticada, rápida e mobile-first, sem Canvas, scrollytelling ou dependências audiovisuais.

## Stack

- React + TypeScript + Vite
- Tailwind CSS v4
- Lucide React

## Executar

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Personalização

Edite `src/config/business.ts`:

- Nome, slogan, contato, WhatsApp, Instagram
- Serviços, FAQ, processo e princípios
- Feature flags das seções
- Modo demonstrativo / SEO

Cores e tipografia: `src/config/theme.ts` e `src/index.css`.

Galeria: `src/config/portfolio.ts`.

### WhatsApp

```ts
contact: {
  whatsapp: '5511999999999', // somente dígitos, formato internacional
}
```

Se vazio, o formulário gera prévia copiável e o botão flutuante leva para `#contato`.

## Imagens

Fotos reais do Unsplash (licença comercial) em `public/images/`.

Atribuição: [`public/images/ATTRIBUTION.md`](public/images/ATTRIBUTION.md)

Para baixar novamente:

```bash
npm run images:download
```

A galeria é **ilustrativa** enquanto `demoMode: true`.

## Publicação

Veja [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).

Domínio previsto do demo: `demo-auto.elil.com.br`

## Estrutura

```text
src/
  components/navigation|sections|ui|layout
  config/business.ts|theme.ts|portfolio.ts
  hooks/
  utils/
public/images/
```

## Assinatura

Design e desenvolvimento por [ELIL AI](https://elil.com.br/)

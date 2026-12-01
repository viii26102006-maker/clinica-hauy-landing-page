# Clínica Hauy Odontologia — Landing Page

Landing page em React + Vite + Tailwind CSS para a Clínica Hauy Odontologia
(Matão/SP), com base no briefing e nas fotos fornecidas.

## Como rodar no VS Code

1. Abra a pasta `clinica-hauy` no VS Code.
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Rode em modo de desenvolvimento:
   ```bash
   npm run dev
   ```
   O terminal mostrará um endereço local (algo como `http://localhost:5173`).
4. Para gerar a versão de produção (arquivos otimizados prontos para publicar):
   ```bash
   npm run build
   ```
   Os arquivos finais ficam na pasta `dist/`.

## O que ainda precisa ser ajustado antes de publicar

- **WhatsApp**: número de contato em `src/components/WhatsAppButton.jsx`
  (constante `WHATSAPP_NUMBER`).
- **Google Maps / avaliações**: links em `src/components/Contact.jsx`
  (constantes `MAPS_LINK` e `REVIEWS_LINK`) e o endereço embutido no mapa.
- **Depoimentos**: os textos em `src/data/content.js` (`testimonials`) são
  exemplos — troque pelos depoimentos reais dos pacientes.
- **Blog**: os posts em `src/data/content.js` (`blogPosts`) são sugestões de
  pauta — troque pelo conteúdo real quando o blog for publicado.

## Estrutura do projeto

```
clinica-hauy/
├── public/images/       fotos da clínica e logotipo
├── src/
│   ├── components/      cada seção da página (Hero, Serviços, FAQ, etc.)
│   ├── data/             conteúdo de texto (serviços, FAQ, depoimentos...)
│   ├── App.jsx           monta as seções na ordem final
│   ├── index.css         paleta de cores, tipografia e estilos globais
│   └── main.jsx          ponto de entrada do React
├── index.html
├── tailwind.config.js
└── package.json
```

## Paleta e tipografia

- Cores: azul-marinho (`#1B4A73`), azul mais claro (`#2D74AC`), tom amadeirado
  (`#B08A5C`) e fundos claros em branco/pergaminho — conforme pedido no
  briefing (azul, branco e tons amadeirados).
- Tipografia: **Fraunces** (serifada, para títulos) + **Inter** (para textos),
  carregadas via Google Fonts em `index.html`.

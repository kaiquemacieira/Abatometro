# Abatômetro

Contador em tempo real de animais abatidos no mundo desde **1º de janeiro de 2026**.

Dados baseados em **FAOSTAT 2024** e **SOFIA 2026**.

## Tecnologias

- Next.js 14
- React 18
- Framer Motion (useScroll + useVelocity + useSpring)
- Tailwind CSS
- TypeScript

## Como rodar

```bash
# Instalar dependências
npm install

# Desenvolvimento
npm run dev

# Build de produção
npm run build
npm start
```

Abra [http://localhost:3000](http://localhost:3000).

## Efeitos implementados

### useScroll
- Parallax no fundo
- Header que “afunda” e desaparece
- Cards com movimento individual de profundidade

### useVelocity
- Inclinação dinâmica (skew) baseada na velocidade do scroll
- Blur sutil quando o usuário rola muito rápido
- Escala dos cards reagindo à velocidade
- Glow do fundo intensifica com scroll rápido
- Barra indicadora de velocidade no header

### useSpring
- Contagem suave e natural dos números

## Estrutura

```
abatometro/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx          ← Componente principal
├── package.json
├── tailwind.config.js
└── README.md
```

## Fonte dos dados

- Frangos: 78,5 bilhões/ano
- Patos: 4,2 bilhões/ano
- Porcos: 1,5 bilhão/ano
- Ovelhas: 704 milhões/ano
- Bois/Vacas: 305 milhões/ano
- Peixes: 195 bilhões de kg/ano

Fonte: FAOSTAT (Producing Animals/Slaughtered) + SOFIA 2026.

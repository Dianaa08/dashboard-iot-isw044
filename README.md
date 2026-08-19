# Dashboard IoT — Central de Sensores (mock)

Projeto React + TypeScript + Vite que simula uma central de sensores IoT.

## O que faz
- Exibe 4 sensores simulados: Temperatura, Umidade, Luminosidade e Nível de CO₂
- Os valores são atualizados automaticamente a cada 2,5 segundos via `setInterval`
- Componente `SensorCard` reutilizável, recebendo `nome`, `valor` e `unidade` via props
- Layout responsivo com `flexbox`

## Tecnologias
- React
- TypeScript
- Vite
- Vitest + Testing Library (testes)

## Rodando localmente
\`\`\`bash
npm install
npm run dev
\`\`\`

## Rodando os testes
\`\`\`bash
npx vitest run
\`\`\`
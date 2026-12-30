# Rumo ao Estrelato 2027

## 1. Supabase
1. Crie um projeto em supabase.com.
2. Abra o SQL Editor, cole o conteúdo de `supabase.sql` e execute.
3. Nas configurações de API do projeto, copie a Project URL e a chave `anon` (ou "publishable"). Nunca use a chave `service_role`.

## 2. GitHub
Crie um repositório e envie o conteúdo desta pasta (o `package.json` fica na raiz).

## 3. Render
1. New > Web Service e escolha o repositório.
2. Runtime: Node. Build Command: `npm install`. Start Command: `npm start`.
3. Em Environment, crie `SUPABASE_URL` e `SUPABASE_ANON_KEY`.
4. Faça o deploy e abra o endereço gerado.

## Testar no computador
`SUPABASE_URL=... SUPABASE_ANON_KEY=... npm start` e abra http://localhost:3000 (Node 20 ou mais novo).

## Observações
- No plano gratuito o Render "dorme" sem uso; o primeiro acesso demora.
- As notícias vêm do Google Notícias (RSS) e não alteram os elencos.
- A carreira fica salva no navegador de cada jogador; o Supabase guarda só o placar da sala.


## Multiplayer da sala
- Presença online com heartbeat (participante é considerado online por até 40 segundos após a última atualização).
- Lista de participantes com destaque visual para os outros jogadores.
- Transmissão de acompanhamento da partida: placar, minuto, posição aproximada da bola e último evento, atualizados pela sala.
- Rankings da sala: gols, assistências e média das notas.
- As estatísticas acumuladas são publicadas no JSONB `dados` da tabela `jogadores`; não é necessário alterar o SQL existente.
- Cada carreira continua sendo simulada no dispositivo do respectivo participante. A transmissão é de acompanhamento e não sincroniza comandos/controle da partida entre dispositivos.

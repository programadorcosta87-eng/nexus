# NEXUS — Central de Operações

Dashboard web responsivo em HTML, CSS e JavaScript puro. Não utiliza framework, processo de build ou dependências externas.

## Funcionalidades disponíveis

- Visão geral com indicadores e gráficos demonstrativos.
- Páginas de monitoramento, servidores, rede, análises e atividades.
- Navegação por menu e endereço (hash).
- Pesquisa/filtro na página atual.
- Atualização automática configurável.
- Preferências validadas e salvas no armazenamento local do navegador.
- Exportação de inventário e métricas em CSV.
- Layout adaptável a celulares, tablets e computadores.
- Validação automática de sintaxe, recursos locais e páginas do menu pelo GitHub Actions.

## Executar

Abra `index.html` em um navegador moderno ou publique os arquivos estáticos em qualquer hospedagem. Na Vercel, selecione **Other** e deixe o comando de build vazio.

## Testes

Com Node.js 22 ou superior, execute:

```bash
node scripts/validate.mjs && node scripts/runtime-tests.mjs
```

As duas verificações são executadas automaticamente no GitHub Actions a cada envio para a branch principal e em pull requests.

## Importante: dados demonstrativos

Esta versão não está conectada a servidores, agentes, SNMP, APIs de nuvem ou serviços externos. CPU, memória, rede e inventário são dados gerados localmente para demonstrar a interface. Não use esses números para decisões operacionais.

Para monitoramento real, será necessário configurar um backend seguro e agentes/fontes de telemetria. Credenciais não devem ser colocadas no JavaScript público nem versionadas no Git.

## Segurança e privacidade

- Nenhuma chave, senha ou token é necessário para executar esta versão.
- Preferências são armazenadas somente no navegador, via localStorage.
- Não há envio de dados a serviços externos.

## Publicação

Repositório estático compatível com Vercel, GitHub Pages e hospedagens de arquivos estáticos.

## Licença

MIT

# Livraria em Casa

Aplicação estática em HTML, CSS e JavaScript, com duas Netlify Functions. Os exemplos incluem capas e dados ilustrativos. O acervo fica no navegador do dispositivo e os registros de endereços diferentes ficam separados.

## Publicar no Netlify

1. Extraia o ZIP.
2. Suba o conteúdo da pasta extraída para um repositório Git.
3. No Netlify, use **Add new project → Import an existing project**, selecione o repositório e publique. O arquivo netlify.toml informa a pasta pública e a pasta das funções. O projeto não precisa de comando de build.

Alternativa pela linha de comando, a partir da pasta que contém netlify.toml:

```sh
npx netlify-cli deploy --prod
```

A CLI solicita autenticação e a escolha ou criação do projeto quando necessário. Para testar localmente com as funções, use `npx netlify-cli dev`. Abrir public/index.html diretamente permite testar os fluxos locais. Use Git ou CLI para publicar com as funções.

## Identificação por foto

A busca de capas usa Open Library e funciona sem chave. A disponibilidade de títulos, idiomas e capas depende do catálogo.

Para ativar a identificação por foto, cadastre estas variáveis nas configurações do projeto no Netlify, disponíveis para Functions:

| Variável | Valor |
|---|---|
| OPENAI_API_KEY | Chave de API da OpenAI com acesso a gpt-4.1-mini |
| PHOTO_ACCESS_CODE | Código privado forte escolhido por ti |

Faça um novo deploy após configurar as variáveis. Digite o código no formulário antes de identificar a foto. A imagem selecionada é enviada à API somente ao clicar em **Identificar pela foto**. A API é cobrada separadamente. Guarde a chave no Netlify e compartilhe o código apenas com quem pode usar tua API. Sem as variáveis, continua possível fazer cadastro manual e buscar capas.

## Roteiro de teste

1. Abra uma capa e salve uma alteração de status.
2. Use **Adicionar outra edição**, altere idioma e título se necessário e salve. Confira as duas entradas em **Ver em lista**.
3. Busque um título em inglês e selecione uma edição nos resultados. Quando livres de ambiguidade, os resultados também incluem edições em português disponíveis no catálogo.
4. Marque uma edição como **Lido**, confirme a data e dê 5 estrelas.
5. Abra **Retrospectiva**, escolha o ano e baixe um story em PNG.
6. Aplique um filtro em **Ver em lista** e exporte. O CSV inclui todo o acervo, com uma linha por edição.
7. O OnBookshelf usa Supabase para login e biblioteca online.

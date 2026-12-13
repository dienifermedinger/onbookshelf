# OnBookshelf | Livraria em Casa

O OnBookshelf é uma aplicação web para catalogar os livros que tu tem em casa e acompanhar tuas leituras. O projeto foi desenvolvido como MVP para o curso Vibe Coding.

**App online:** [Abrir o OnBookshelf](https://onbookshelf.netlify.app/)

## O problema

Quando os livros estão espalhados pelas prateleiras e as leituras ficam registradas em outro lugar, é difícil saber quais exemplares tu já tem e quais ainda quer ler. Cadastrar cada livro do zero também toma tempo. O OnBookshelf reúne acervo físico e histórico de leitura, com a opção de começar o cadastro pela foto da capa.

## Como usar

1. Abre **Minha estante** e seleciona **Adicionar livro**. Em **Meu acervo**, também dá para começar por **Adicionar exemplar físico**.
2. Para testar sem login, escolhe **Preencher manualmente** e informa título e autor. Na versão online com a integração ativa, entra na tua conta e escolhe **Usar foto da capa**. Seleciona uma foto nítida, inicia a identificação e revisa o título e o autor sugeridos.
3. Em **Exemplar físico**, marca **Tenho** se o livro faz parte do teu acervo. Define o status de leitura e, se quiser, o gênero, o idioma e o país de origem do autor. O catálogo pode sugerir gênero quando encontra uma correspondência. O campo continua editável.
4. Seleciona **Salvar edição**. O exemplar marcado como **Tenho** aparece em **Meu acervo**, independentemente do status de leitura.
5. Em **Meu acervo**, busca por título ou autor e filtra por leitura, gênero ou país. Em **Ver em lista**, tu também pode filtrar por status e país e exportar a biblioteca em CSV.

## Outros recursos

- Estante visual com capas e visualização em lista.
- Cadastro de edições em idiomas diferentes, com busca de capas e edições.
- Registro da data de conclusão e da avaliação de livros lidos.
- Retrospectiva anual em formato de stories, com download dos cartões em PNG.
- Importação de CSV do Goodreads no modo com conta configurada.

## Rodar localmente

Clona ou baixa o repositório e abre `public/index.html` em um navegador moderno. Se preferir servir o frontend por HTTP, executa este comando a partir da raiz do projeto e abre `http://localhost:8000`.

```bash
python3 -m http.server 8000 --directory public
```

No modo local, o app começa com livros de exemplo e salva alterações no navegador. Os registros ficam vinculados ao navegador e ao endereço usado para acessar o app. A exportação oferece uma cópia dos registros em CSV. Buscas externas de metadados dependem de conexão e da disponibilidade dos catálogos.

## Estrutura e integrações

- `public/index.html` contém o frontend em HTML, CSS e JavaScript, sem etapa de build.
- `acervo.sql` adiciona as colunas de exemplar físico e gênero a uma tabela `public.books` já existente no Supabase. É uma migração incremental.
- O app consulta Open Library e Google Books para localizar edições e metadados. O frontend também referencia funções do Netlify para catálogo, configuração da conta e identificação da capa.
- O modo online usa Supabase para autenticação e biblioteca sincronizada, quando configurado. A identificação de capa usa Gemini por uma função do Netlify e exige sessão autenticada. O ZIP de referência contém o frontend e a migração. Para reproduzir o modo online, são necessários os arquivos das funções do deploy e a configuração correspondente do Supabase e do Gemini.

## Apresentação

O arquivo `motion-design.html` apresenta em três cenas o fluxo de cadastro e consulta do acervo. Abre o arquivo em um navegador para ver a animação.

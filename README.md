# Capa
<img width="1058" height="883" alt="Captura de tela 2025-09-04 212426" src="https://github.com/user-attachments/assets/f5a29746-815d-452a-b34a-f06684568369" />

# Filmes Pimenta 🌶️

Uma aplicação web moderna, construída com React, para buscar, explorar e salvar seus filmes favoritos.

## 📝 Descrição

**Filmes Pimenta** é uma interface web responsiva que consome a [OMDb API](https://www.omdbapi.com/) para apresentar um vasto catálogo de filmes. O projeto permite que os usuários pesquisem títulos dinamicamente, visualizem detalhes completos em um modal interativo e mantenham uma lista pessoal de filmes favoritos salva diretamente no navegador.

## ✨ Funcionalidades Principais

-   **Busca Dinâmica:** Pesquise filmes em tempo real com sugestões que aparecem na página inicial.
-   **Paginação:** Navegue facilmente por múltiplas páginas de resultados.
-   **Detalhes do Filme:** Clique em um card para abrir um modal com informações completas, incluindo sinopse, elenco, diretor e avaliação do IMDb.
-   **Favoritos:** Adicione ou remova filmes de uma lista de favoritos, que fica salva localmente no seu navegador (`localStorage`).
-   **Roteamento:** Navegação fluida entre a página de Busca e a de Favoritos com o uso do React Router.

## 🛠️ Tecnologias Utilizadas

-   **React:** Biblioteca principal para a construção da interface e gerenciamento de estado.
-   **React Router (`react-router-dom`):** Para criar a navegação entre as páginas de Busca e Favoritos.
-   **Axios:** Para realizar as requisições HTTP à OMDb API.
-   **CSS Modules:** Para estilização escopada e organizada dos componentes.
-   **Create React App:** Como base para a estrutura e scripts do projeto.

---

## 🚀 Configuração do Projeto

Para executar o **Filmes Pimenta** em sua máquina local, siga os passos abaixo.

### ✅ Pré-requisitos

-   [Node.js](https://nodejs.org/) (versão 18.x ou superior)
-   [npm](https://www.npmjs.com/) ou [Yarn](https://yarnpkg.com/)
-   Uma chave de API da **OMDb API**. Se você não tem uma, siga o guia abaixo.

### 🔑 Guia: Obtendo sua Chave da OMDb API

A chave é **obrigatória** para que o aplicativo possa buscar os dados dos filmes. O processo é gratuito.

1.  **Acesse o Site:** Vá para a página da [OMDb API](https://www.omdbapi.com/apikey.aspx).
2.  **Preencha o Formulário:** Selecione o plano **"Free"**. Preencha seu e-mail, nome e sobrenome.
3.  **Receba sua Chave por E-mail:** Após submeter o formulário, você receberá um e-mail com um link de ativação. Clique no link para verificar sua conta. Em seguida, outro e-mail será enviado contendo sua chave de API pessoal.
4.  **Copie sua Chave:** Guarde esta chave para o próximo passo.

### ⚙️ Instalação e Execução

1.  **Clone o repositório:**
    ```bash
    git clone github.com:Tipimenta/Atividade5-prati.git
    ```

2.  **Acesse o diretório:**
    ```bash
    cd filmes-pimenta
    ```

3.  **Instale as dependências:**
    ```bash
    npm install
    ```

4.  **Configure o arquivo de ambiente (`.env`):**
    -   Na pasta raiz do projeto, crie um arquivo chamado `.env`.
    -   Dentro deste arquivo, cole a seguinte linha, substituindo o valor pela chave que você recebeu por e-mail:
        ```env
        REACT_APP_OMDB_API_KEY="sua chave"
        ```

5.  **Inicie a aplicação:**
    ```bash
    npm start
    ```

A aplicação estará disponível em `http://localhost:3000`.

---
## 📜 Scripts Disponíveis

-   `npm start`: Inicia a aplicação em modo de desenvolvimento.
-   `npm build`: Gera a versão de produção da aplicação na pasta `build`.
-   `npm test`: Roda os testes.

## 👨‍💻 Autor

Desenvolvido por **Tiago Pimenta**.

-   **LinkedIn:** `https://linkedin.com/in/tipimenta/
-   **GitHub:** `https://github.com/Tipimenta`

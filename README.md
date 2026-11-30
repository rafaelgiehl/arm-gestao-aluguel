# ARM - Sistema de Gestão de Aluguel de Equipamentos

Este é o projeto final desenvolvido para a disciplina de Desenvolvimento Backend. Trata-se de um sistema administrativo completo para o gerenciamento de uma locadora de equipamentos, permitindo o controle de clientes, equipamentos e contratos de locação.

## 🚀 Tecnologias Utilizadas

*   **Backend:** Node.js, Express
*   **Banco de Dados:** MongoDB (Atlas) com Mongoose
*   **Frontend:** EJS (Embedded JavaScript templates), Bootstrap 5
*   **Hospedagem:** Render
*   **Controle de Versão:** Git e GitHub

## ⚙️ Funcionalidades

O sistema conta com um painel administrativo (Dashboard) e o CRUD completo para três entidades principais:

1.  **Equipamentos:** Cadastro, listagem, edição, exclusão e pesquisa por nome ou categoria.
2.  **Clientes:** Cadastro, listagem, edição, exclusão e pesquisa por nome ou CPF/CNPJ.
3.  **Contratos de Locação:** Cadastro, listagem, edição, exclusão e pesquisa por número do contrato ou status.

Todas as operações realizam persistência real de dados no MongoDB.

## 💻 Como Rodar o Projeto Localmente

Siga os passos abaixo para executar o projeto na sua máquina:

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/rafaelgiehl/arm-gestao-aluguel.git
    cd arm-gestao-aluguel

2 Instale as dependências:
npm install

3 Configure as variáveis de ambiente:
Crie um arquivo .env na raiz do projeto com as seguintes variáveis:

env
PORT=3001
MONGO_URI=sua_string_de_conexao_do_mongodb_atlas_aqui
(Certifique-se de substituir pela sua string de conexão real do MongoDB).

4 Inicie o servidor:

bash
npm start
O projeto estará rodando em http://localhost:3001.
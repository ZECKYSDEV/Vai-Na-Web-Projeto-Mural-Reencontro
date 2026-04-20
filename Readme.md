# Projeto Reencontro 📍 - Mural de Recados Resiliente

## 1. Apresentação da Ideia
Este projeto foi desenvolvido como solução para o Desafio Final do mpower 5.0, focado em desastres naturais (enchentes). Ao analisar o cenário, identifiquei que a angústia das famílias é agravada pela **descentralização de informações**. O "Mural Reencontro" surge para ser o ponto único de contato entre quem procura e quem foi localizado, utilizando tecnologia resiliente para cenários de crise.

## 2. Problema Escolhido
O foco deste projeto é o **Cenário 3: Registro de Pessoas Desaparecidas**.
* **Dificuldade:** Em evacuações de emergência, famílias se separam e as informações sobre o paradeiro de cada um ficam espalhadas em redes sociais ou relatos informais (dados desencontrados).
* **Impacto:** Pessoas como Júlia (do estudo de caso) sofrem com a incerteza, e as equipes de apoio perdem eficiência por não terem uma lista centralizada e clara.
* **Relevância:** A comunicação é vital. Organizar nomes, sobrenomes e idades de forma estruturada é a maneira mais rápida de promover reencontros.

## 3. Solução Proposta
A solução é um sistema de **Mural de Recados Digital** acessível via Web e Totens Físicos.
* **Totens de Emergência:** Proposta de instalação de totens em abrigos, alimentados por **energia solar** e conexão **via satélite**, garantindo funcionamento mesmo com queda de energia e redes de celular.
* **Avisos da Comunidade:** Uma aba prioritária para que equipes de apoio postem alertas gerais (água, mantimentos, segurança).
* **Diferencial de Precisão:** O sistema exige Nome, Sobrenome e Idade para evitar erros de identificação entre homônimos, resolvendo a falha de "dados incompletos".

## 4. Estrutura do Sistema
O projeto foi organizado para ser leve e funcional, seguindo as melhores práticas de desenvolvimento:

* **Front-end:** Interface responsiva (HTML5/CSS3) organizada em abas por prioridade:
    1.  **Avisos:** Alertas críticos no topo.
    2.  **Buscar:** Filtro inteligente para localização de familiares.
    3.  **Recado:** Cadastro simplificado de mensagens.
* **Back-end:** Desenvolvido em **Node.js** com Express, gerenciando rotas de busca e persistência de dados.
* **Banco de Dados:** Utilização de **SQLite**. Escolha estratégica por ser um banco leve (serverless), o que facilita a portabilidade para totens que operam offline ou com baixa conexão.
* **Integração:** Comunicação via API REST (JSON), otimizada para baixo consumo de dados (essencial para conexão via satélite).

## 5. Documentação da API
Abaixo estão os endpoints principais utilizados para a integração:

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| `POST` | `/api/mural` | Registra um novo recado (pessoal ou comunitário). |
| `GET` | `/api/mural/buscar` | Busca refinada por nome, sobrenome e idade. |
| `GET` | `/api/mural/comunidade` | Retorna os avisos gerais das equipes de apoio por ordem de urgência. |

---
"A tecnologia não começa pelo código. Ela começa pelo entendimento do problema que precisa ser resolvido."# Projeto-Vai-Na-Web-Empower-Mural-Reencontro
# Projeto-Vai-Na-Web-Empower-Mural-Reencontro
# Vai-Na-Web-Projeto-Mural-Reencontro
# Vai-Na-Web-Projeto-Mural-Reencontro
# Vai-Na-Web-Projeto-Mural-Reencontro

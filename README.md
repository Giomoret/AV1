# ✈️ Aerocode - Gestão Aeronáutica (AV1)

O **Aerocode** é um sistema CLI (Command Line Interface) construído em TypeScript. Ele gerencia todo o ciclo de vida de produção de aeronaves, desde o cadastro de peças até a aprovação nos testes finais de qualidade.

Projeto desenvolvido para a disciplina de Programação Orientada a Objetos (POO) do curso de Análise e Desenvolvimento de Sistemas da **Fatec São José dos Campos**.

---

## ⚙️ Principais Funcionalidades

- **Controle de Acesso:** Autenticação baseada em perfis (Admin, Engenheiro, Operador).
- **Linha de Montagem:** Etapas de produção com validação lógica (proíbe pular fases).
- **Gestão de Inventário:** Controle do status de peças nacionais e importadas.
- **Auditoria e Qualidade:** Aplicação de testes físicos, elétricos e aerodinâmicos.
- **Banco de Dados Local:** Persistência automática utilizando arquivos de texto (`.txt`).

---

## 💻 Stack Tecnológica

- **Linguagem:** TypeScript (POO e Tipagem Estática)
- **Ambiente:** Node.js (v18+)
- **Bibliotecas:** `readline-sync` (Inputs) e `fs` (File System nativo)

---

## 🚀 Como Rodar o Projeto

**1. Clone o repositório:**
`git clone https://github.com/Giomoret/AV1.git`

**2. Acesse o diretório do projeto:**
`cd AV1/src`

**3. Instalação:**
```bash
npm install
npm install typescript ts-node --save-dev
```

**4. Execução (Desenvolvimento):**
```bash
npx ts-node src/main.ts
```

**5. Execução (Produção):**
```bash
npx tsc
node dist/main.js
```

---

## 🔐 Matriz de Permissões

| Perfil | Criar Aeronave | Listar Aeronaves | Gerir Usuários |
| :--- | :---: | :---: | :---: |
| **Admin** | ✅ | ✅ | ✅ |
| **Engenheiro** | ✅ | ✅ | ❌ |
| **Operador** | ❌ | ✅ | ❌ |

---

## 📂 Arquitetura do Código

```text
📦 aerocode
 ┣ 📂 src
 ┃ ┣ 📂 enums     # Tipos e Status (Aeronave, Peça, etc)
 ┃ ┣ 📂 models    # Classes (Aeronave, Etapa, Funcionario)
 ┃ ┣ 📂 utils     # Manipulação de arquivos (I/O)
 ┃ ┗ 📜 main.ts   # Ponto de partida da aplicação
 ┣ 📂 dist        # Código transpilado para JS
 ┣ 📜 *.txt       # Arquivos de persistência de dados
 ┣ 📜 package.json
 ┗ 📜 tsconfig.json
```

---

## 📌 Dicionário de Status (Enums)

Para manter o código seguro e padronizado, utilizamos os seguintes enumeradores:

- **Aeronave:** `COMERCIAL`, `MILITAR`
- **Origem da Peça:** `NACIONAL`, `IMPORTADA`
- **Status da Peça:** `PRODUCAO`, `TRANSPORTE`, `PRONTA`
- **Status da Etapa:** `PENDENTE`, `ANDAMENTO`, `CONCLUIDA`
- **Tipos de Teste:** `ELETRICO`, `HIDRAULICO`, `AERODINAMICO`
- **Laudo do Teste:** `APROVADO`, `REPROVADO`

---
**Professor:** Gerson Penha  
**Autor:** Giovanni Moretto — Fatec SJC, 2026

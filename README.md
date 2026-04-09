# AV1 - Programação Orientada a Objetos
Aqui está um README adequado para o trabalho acadêmico:

```markdown
# Aerocode - Sistema de Gestão de Produção de Aeronaves

Sistema desenvolvido em TypeScript para gerenciar o processo de produção de aeronaves, desde o cadastro inicial até a entrega final ao cliente.

Desenvolvido como primeiro produto da empresa fictícia **Aerocode**, para a disciplina de Programação Orientada a Objetos do curso Análise e Desenvolvimento de Sistemas da **FATec São José dos Campos**.

---

## Tecnologias Utilizadas

- **TypeScript** — linguagem principal do projeto
- **Node.js** — ambiente de execução
- **readline-sync** — leitura de inputs no terminal
- **fs (File System)** — persistência de dados em arquivos de texto

---

## Requisitos

- Node.js v18 ou superior
- npm v8 ou superior
- Compatível com:
  - Windows 10 ou superior
  - Linux Ubuntu 24.04 ou superior
  - Distribuições Linux derivadas do Ubuntu

---

## Instalação

Clone o repositório:
```bash
git clone https://github.com/Giomoret/AV1
cd src
```

Instale as dependências:
```bash
npm install

npm install typescript ts-node --save-dev
```

Compile o TypeScript:
```bash
npx tsc
```

---

## Como Executar

```bash
node dist/main.js
```

Ou, se preferir rodar direto sem compilar (modo desenvolvimento):
```bash
npx ts-node src/main.ts
```

---

## Funcionalidades

- Cadastro e autenticação de funcionários com níveis de permissão
- Cadastro de aeronaves com código único
- Gerenciamento de peças associadas às aeronaves
- Controle de etapas de produção com ordem lógica
- Registro de testes (elétrico, hidráulico e aerodinâmico)
- Vinculação de funcionários a etapas de produção
- Geração de relatório final em arquivo `.txt`
- Persistência de dados em arquivos de texto

---

## Níveis de Permissão

| Nível | Cadastrar Aeronave | Listar Aeronaves | Gerenciar Usuários |
|---|---|---|---|
| Administrador | ✅ | ✅ | ✅ |
| Engenheiro | ✅ | ✅ | ❌ |
| Operador | ❌ | ✅ | ❌ |

---

## Estrutura do Projeto

```
aerocode/
├── src/
│   ├── enums/
│   │   └── enums.ts          # Enumerações do sistema
│   ├── models/
│   │   ├── aeronave.ts       # Classe Aeronave
│   │   ├── etapa.ts          # Classe Etapa
│   │   ├── funcionario.ts    # Classe Funcionario
│   │   ├── peca.ts           # Classe Peca
│   │   ├── relatorio.ts      # Classe Relatorio
│   │   └── teste.ts          # Classe Teste
│   ├── utils/
│   │   └── arquivo.ts        # Utilitário de persistência
│   └── main.ts               # Ponto de entrada do sistema
├── dist/                     # Arquivos compilados (gerado automaticamente)
├── aeronaves.txt             # Dados das aeronaves cadastradas
├── funcionarios.txt          # Dados dos funcionários cadastrados
├── relatorio_*.txt           # Relatórios gerados por aeronave
├── package.json
└── tsconfig.json
```

---

## Enumerações

| Enum | Valores |
|---|---|
| TipoAeronave | COMERCIAL, MILITAR |
| TipoPeca | NACIONAL, IMPORTADA |
| StatusPeca | EM_PRODUCAO, EM_TRANSPORTE, PRONTA |
| StatusEtapa | PENDENTE, ANDAMENTO, CONCLUIDA |
| NivelPermissao | ADMINISTRADOR, ENGENHEIRO, OPERADOR |
| TipoTeste | ELETRICO, HIDRAULICO, AERODINAMICO |
| ResultadoTeste | APROVADO, REPROVADO |

---

## Professor

Gerson Penha

## Autor

Giovanni Moretto — Fatec São José dos Campos, 2026

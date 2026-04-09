import * as readline from "readline-sync";

import { Aeronave } from "./models/aeronave";
import { TipoAeronave, TipoPeca, StatusPeca, TipoTeste, ResultadoTeste, NivelPermissao, StatusEtapa } from "./enums/enums";
import { Peca } from "./models/peca";
import { Teste } from "./models/teste";
import { Relatorio } from "./models/relatorio";
import { Arquivo } from "./utils/arquivo";
import { Funcionario } from "./models/funcionario";
import { Etapa } from "./models/etapa";

function main() {
    console.log("\n=== Sistema de Producao de Aeronaves - Aerocode ===");

    const funcionarioLogado = autenticarOuCadastrar();

    if (!funcionarioLogado) {
        console.log("\nEncerrando o sistema...");
        return;
    }

    console.log(`\nBem-vindo, ${funcionarioLogado.nome}! (${funcionarioLogado.nivelPermissao})`);

    let opcao: number;

    do {
        // Menu adaptado ao nível do usuário logado
        console.log(`
------------------------------
1 - Cadastrar nova aeronave
2 - Listar aeronaves salvas
3 - Sair
------------------------------
`);
        opcao = readline.questionInt("Escolha uma opcao: ");

        switch (opcao) {
            case 1:
                if (funcionarioLogado.possuiPermissao("cadastrar")) {
                    cadastrarAeronave(funcionarioLogado);
                } else {
                    console.log("Acesso restrito: apenas Engenheiros ou Administradores podem cadastrar aeronaves.");
                }
                break;

            case 2:
                // Visualizar é permitido para todos os níveis
                listarAeronaves();
                break;

            case 3:
                console.log("\nEncerrando o sistema...");
                break;

            default:
                console.log("Opcao invalida! Tente novamente.");
        }
    } while (opcao !== 3);
}


function autenticarOuCadastrar(): Funcionario | null {
    const dados = Arquivo.carregar("funcionarios.txt");
    const funcionarios: Funcionario[] = dados ? JSON.parse(dados) : [];

    console.log("\n1 - Fazer login");
    console.log("2 - Cadastrar novo funcionario");
    console.log("3 - Sair");
    const escolha = readline.questionInt("Escolha uma opcao: ");

    if (escolha === 1) {
        const usuario = readline.question("Usuario: ");
        const senha = readline.question("Senha: ");

        const funcionarioJSON = funcionarios.find(f => f.usuario === usuario && f.senha === senha);

        if (funcionarioJSON) {
            return new Funcionario(
                funcionarioJSON.id,
                funcionarioJSON.nome,
                funcionarioJSON.telefone,
                funcionarioJSON.endereco,
                funcionarioJSON.usuario,
                funcionarioJSON.senha,
                funcionarioJSON.nivelPermissao
            );
        } else {
            console.log("Usuario ou senha incorretos.");
            return null;
        }
    }
    else if (escolha === 2) {
        const nome = readline.question("Nome do funcionario: ");
        const telefone = readline.question("Telefone: ");
        const endereco = readline.question("Endereco completo: ");
        const usuario = readline.question("Usuario: ");
        const senha = readline.question("Senha: ");
        const nivel = readline.questionInt("Nivel (1-Administrador, 2-Engenheiro, 3-Operador): ");

        if (funcionarios.some(f => f.usuario === usuario)) {
            console.log("Ja existe um funcionario com esse nome de usuario!");
            return null;
        }

        const nivelPermissao =
            nivel === 1 ? NivelPermissao.ADMINISTRADOR :
                nivel === 2 ? NivelPermissao.ENGENHEIRO :
                    NivelPermissao.OPERADOR;

        const novo = new Funcionario(funcionarios.length + 1, nome, telefone, endereco, usuario, senha, nivelPermissao);
        funcionarios.push(novo);
        Arquivo.salvar("funcionarios.txt", JSON.stringify(funcionarios, null, 2));

        console.log("\nFuncionario cadastrado com sucesso!");
        return novo;
    }
    else if (escolha === 3) {
        console.log("\nEncerrando o sistema...");
        process.exit(0);
    }

    return null;
}


function cadastrarAeronave(func: Funcionario) {
    console.log("\n=== Cadastro de Aeronave ===");

    // Verifica duplicidade de código antes de cadastrar
    const dadosAero = Arquivo.carregar("aeronaves.txt");
    const aeronaves = dadosAero ? JSON.parse(dadosAero) : [];

    const codigo = readline.question("\nCodigo da aeronave: ");

    if (aeronaves.some((a: any) => a.codigo === codigo)) {
        console.log(`Ja existe uma aeronave com o codigo "${codigo}"! Cadastro cancelado.`);
        return;
    }

    const modelo = readline.question("Modelo: ");
    const tipoStr = readline.questionInt("Tipo (1-Comercial, 2-Militar): ");
    const capacidade = readline.questionInt("Capacidade (passageiros ou carga): ");
    const alcance = readline.questionInt("Alcance (km): ");

    const tipo = tipoStr === 2 ? TipoAeronave.MILITAR : TipoAeronave.COMERCIAL;
    const aeronave = new Aeronave(codigo, modelo, tipo, capacidade, alcance);

    // Loop para cadastrar múltiplas peças
    const qtdPecas = readline.questionInt("\nQuantas pecas deseja cadastrar? ");
    for (let i = 0; i < qtdPecas; i++) {
        console.log(`\n--- Peca ${i + 1} ---`);
        const nomePeca = readline.question("Nome da peca: ");
        const tipoPecaStr = readline.questionInt("Tipo (1-Nacional, 2-Importada): ");
        const fornecedor = readline.question("Fornecedor: ");
        const statusStr = readline.questionInt("Status (1-Em producao, 2-Em transporte, 3-Pronta): ");

        const tipoPeca = tipoPecaStr === 2 ? TipoPeca.IMPORTADA : TipoPeca.NACIONAL;
        const statusPeca =
            statusStr === 1 ? StatusPeca.EM_PRODUCAO :
                statusStr === 2 ? StatusPeca.EM_TRANSPORTE :
                    StatusPeca.PRONTA;

        aeronave.adicionarPeca(new Peca(nomePeca, tipoPeca, fornecedor, statusPeca));
    }

    // Loop para cadastrar múltiplas etapas
    const qtdEtapas = readline.questionInt("\nQuantas etapas deseja cadastrar? ");
    for (let i = 0; i < qtdEtapas; i++) {
        console.log(`\n--- Etapa ${i + 1} ---`);
        const nomeEtapa = readline.question("Nome da etapa: ");
        const prazo = readline.question("Prazo (ex: 2026-04-07): ");

        const etapa = new Etapa(nomeEtapa, prazo);

        const vincular = readline.keyInYN("Deseja vincular o funcionario logado a esta etapa? ");
        if (vincular) etapa.adicionarFuncionario(func);

        const statusEtapaStr = readline.questionInt("Status (1-Pendente, 2-Em andamento, 3-Concluida): ");
        etapa.status =
            statusEtapaStr === 2 ? StatusEtapa.ANDAMENTO :
                statusEtapaStr === 3 ? StatusEtapa.CONCLUIDA :
                    StatusEtapa.PENDENTE;

        aeronave.adicionarEtapa(etapa);
    }
    //xsqdl
    //Loop para cadastrar múltiplos testes
    const qtdTestes = readline.questionInt("\nQuantos testes deseja cadastrar? ");
    for (let i = 0; i < qtdTestes; i++) {
        console.log(`\n--- Teste ${i + 1} ---`);
        const tipoTesteStr = readline.questionInt("Tipo (1-Eletrico, 2-Hidraulico, 3-Aerodinamico): ");
        const resultadoStr = readline.questionInt("Resultado (1-Aprovado, 2-Reprovado): ");

        const tipoTeste =
            tipoTesteStr === 2 ? TipoTeste.HIDRAULICO :
                tipoTesteStr === 3 ? TipoTeste.AERODINAMICO :
                    TipoTeste.ELETRICO;

        const resultado = resultadoStr === 2 ? ResultadoTeste.REPROVADO : ResultadoTeste.APROVADO;
        aeronave.adicionarTeste(new Teste(tipoTeste, resultado));
    }

    // Salva a aeronave no arquivo
    aeronaves.push(aeronave);
    Arquivo.salvar("aeronaves.txt", JSON.stringify(aeronaves, null, 2));

    // Gera e salva o relatório final
    const cliente = readline.question("\nNome do cliente: ");
    const relatorio = new Relatorio(aeronave, cliente);
    relatorio.salvar();

    console.log("\nRelatorio gerado com sucesso!");
    console.log(aeronave.detalhes());
}


function listarAeronaves() {
    const dados = Arquivo.carregar("aeronaves.txt");
    if (!dados) {
        console.log("\nNenhuma aeronave cadastrada ainda.");
        return;
    }

    const aeronaves = JSON.parse(dados);
    console.log("\n=== AERONAVES SALVAS ===");

    aeronaves.forEach((a: any, i: number) => {
        console.log(`
${i + 1}) Codigo: ${a.codigo}
Modelo: ${a.modelo}
Tipo: ${a.tipo}
Capacidade: ${a.capacidade}
Alcance: ${a.alcance} km
Pecas: ${a.pecas.length}
Etapas: ${a.etapas.length}
Testes: ${a.testes.length}
----------------------------`);
    });
}

main();
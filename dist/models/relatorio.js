"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Relatorio = void 0;
const arquivo_1 = require("../utils/arquivo");
class Relatorio {
    // "private" significa que aeronave e cliente só existem dentro desta classe
    constructor(aeronave, cliente) {
        this.aeronave = aeronave;
        this.cliente = cliente;
    }
    // Gera o texto completo do relatório e retorna como string
    gerar() {
        // Pega a data atual formatada no padrão brasileiro (dd/mm/aaaa)
        const dataEntrega = new Date().toLocaleDateString("pt-BR");
        return `
===== RELATÓRIO FINAL =====
Cliente: ${this.cliente}
Data de entrega: ${dataEntrega}
Aeronave: ${this.aeronave.modelo} (${this.aeronave.codigo})
Tipo: ${this.aeronave.tipo}
Capacidade: ${this.aeronave.capacidade}
Alcance: ${this.aeronave.alcance} km

--- Peças ---
${this.aeronave.pecas.map(p => `${p.nome} - ${p.status}`).join("\n")}

--- Etapas ---
${this.aeronave.etapas.map(e => `${e.nome}: ${e.status}`).join("\n")}

--- Testes ---
${this.aeronave.testes.map(t => `${t.tipo}: ${t.resultado}`).join("\n")}

============================
`;
    }
    // Gera o relatório e salva em um arquivo .txt
    // Ex: relatorio_A150.txt
    salvar() {
        const texto = this.gerar();
        const caminho = `relatorio_${this.aeronave.codigo}.txt`;
        arquivo_1.Arquivo.salvar(caminho, texto);
        console.log(`Relatório salvo em: ${caminho}`);
    }
}
exports.Relatorio = Relatorio;

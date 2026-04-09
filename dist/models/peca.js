"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Peca = void 0;
class Peca {
    // nome: descrição da peça (ex: "Motor turbofan")
    // tipo: se é nacional ou importada
    // fornecedor: empresa que fabrica/fornece a peça
    // status: em que etapa da cadeia a peça se encontra
    constructor(nome, tipo, fornecedor, status) {
        this.nome = nome;
        this.tipo = tipo;
        this.fornecedor = fornecedor;
        this.status = status;
    }
    // Atualiza o status da peça conforme ela avança na produção
    // Ex: EM_PRODUCAO → EM_TRANSPORTE → PRONTA
    atualizarStatus(novoStatus) {
        this.status = novoStatus;
    }
}
exports.Peca = Peca;

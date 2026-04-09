// TipoPeca: NACIONAL ou IMPORTADA
// StatusPeca: EM_PRODUCAO, EM_TRANSPORTE ou PRONTA
import { TipoPeca, StatusPeca } from "../enums/enums";

export class Peca {

  // nome: descrição da peça (ex: "Motor turbofan")
  // tipo: se é nacional ou importada
  // fornecedor: empresa que fabrica/fornece a peça
  // status: em que etapa da cadeia a peça se encontra
  constructor(
    public nome: string,
    public tipo: TipoPeca,
    public fornecedor: string,
    public status: StatusPeca
  ) { }

  // Atualiza o status da peça conforme ela avança na produção
  // Ex: EM_PRODUCAO → EM_TRANSPORTE → PRONTA
  atualizarStatus(novoStatus: StatusPeca): void {
    this.status = novoStatus;
  }
}
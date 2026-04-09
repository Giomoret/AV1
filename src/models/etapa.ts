// Importa o enum StatusEtapa que define os possíveis estados de uma etapa
// (PENDENTE, ANDAMENTO, CONCLUIDA)
import { StatusEtapa } from "../enums/enums";

import { Funcionario } from "./funcionario";

export class Etapa {

  public funcionarios: Funcionario[] = [];

  // StatusEtapa.PENDENTE é o valor padrão — toda etapa começa pendente
  constructor(
    public nome: string,
    public prazo: string,
    public status: StatusEtapa = StatusEtapa.PENDENTE,
    public dataInicio?: string,
    public dataConclusao?: string
  ) { }

  // Inicia a etapa — só funciona se ela estiver PENDENTE
  iniciar(): void {
    if (this.status === StatusEtapa.PENDENTE) {
      this.status = StatusEtapa.ANDAMENTO;
      this.dataInicio = new Date().toLocaleDateString(); // registra a data atual
      console.log(`Etapa "${this.nome}" iniciada.`);
    } else {
      console.log(`Etapa "${this.nome}" não pode ser iniciada (status atual: ${this.status}).`);
    }
  }

  // Finaliza a etapa — só funciona se ela estiver EM ANDAMENTO
  finalizar(): void {
    if (this.status === StatusEtapa.ANDAMENTO) {
      this.status = StatusEtapa.CONCLUIDA;
      this.dataConclusao = new Date().toLocaleDateString(); // registra a data atual
      console.log(`Etapa "${this.nome}" concluída.`);
    } else {
      console.log(`Etapa "${this.nome}" só pode ser finalizada após ser iniciada.`);
    }
  }

  // Associa um funcionário à etapa
  // Verifica pelo "id" se o funcionário já está na lista antes de adicionar
  adicionarFuncionario(func: Funcionario): void {
    if (!this.funcionarios.find(f => f.id === func.id)) {
      this.funcionarios.push(func);
      console.log(`Funcionário "${func.nome}" adicionado à etapa "${this.nome}".`);
    } else {
      console.log(`Funcionário "${func.nome}" já está vinculado à etapa "${this.nome}".`);
    }
  }

  // Retorna uma string com todos os funcionários vinculados à etapa
  listarFuncionarios(): string {
    if (this.funcionarios.length === 0) {
      return "Nenhum funcionário vinculado.";
    }
    return this.funcionarios
      .map(f => `- ${f.nome} (${f.nivelPermissao})`)
      .join("\n");
  }

  // Retorna um texto formatado com todos os detalhes da etapa
  detalhesEtapa(): string {
    return `
Etapa: ${this.nome}
Status: ${this.status}
Prazo: ${this.prazo}
Início: ${this.dataInicio ?? "-"}
Conclusão: ${this.dataConclusao ?? "-"}
Funcionários:
${this.listarFuncionarios()}
------------------------------
`;
  }
}
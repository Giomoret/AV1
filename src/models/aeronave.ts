import { TipoAeronave } from "../enums/enums";
import { Peca } from "./peca";
import { Etapa } from "./etapa";
import { Teste } from "./teste";

export class Aeronave {
  codigo: string;
  modelo: string;
  tipo: TipoAeronave;
  capacidade: number;
  alcance: number;
  pecas: Peca[];
  etapas: Etapa[];
  testes: Teste[];

  constructor(
    codigo: string,
    modelo: string,
    tipo: TipoAeronave,
    capacidade: number,
    alcance: number
  ) {
    this.codigo = codigo;
    this.modelo = modelo;
    this.tipo = tipo;
    this.capacidade = capacidade;
    this.alcance = alcance;
    this.pecas = [];
    this.etapas = [];
    this.testes = [];
  }

  adicionarPeca(peca: Peca): void {
    this.pecas.push(peca);
  }

  adicionarEtapa(etapa: Etapa): void {
    this.etapas.push(etapa);
  }

  adicionarTeste(teste: Teste): void {
    this.testes.push(teste);
  }

  detalhes(): string {
    return `
==== Aeronave ${this.codigo} ====
Modelo: ${this.modelo}
Tipo: ${this.tipo}
Capacidade: ${this.capacidade}
Alcance: ${this.alcance} km
Peças: ${this.pecas.length}
Etapas: ${this.etapas.length}
Testes: ${this.testes.length}
==========================
`;
  }
}
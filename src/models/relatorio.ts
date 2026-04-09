import { Aeronave } from "./aeronave";
import { Arquivo } from "../utils/arquivo";

export class Relatorio {

  // "private" significa que aeronave e cliente só existem dentro desta classe
  constructor(private aeronave: Aeronave, private cliente: string) { }

  // Gera o texto completo do relatório e retorna como string
  gerar(): string {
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
  salvar(): void {
    const texto = this.gerar();
    const caminho = `relatorio_${this.aeronave.codigo}.txt`;
    Arquivo.salvar(caminho, texto);
    console.log(`Relatório salvo em: ${caminho}`);
  }
}
// TipoTeste: ELETRICO, HIDRAULICO ou AERODINAMICO
// ResultadoTeste: APROVADO ou REPROVADO
import { TipoTeste, ResultadoTeste } from "../enums/enums";

export class Teste {

  // tipo: qual categoria de teste foi realizado
  // resultado: se o teste passou ou falhou
  constructor(
    public tipo: TipoTeste,
    public resultado: ResultadoTeste
  ) { }
}
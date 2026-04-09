import { NivelPermissao } from "../enums/enums";

export class Funcionario {
  constructor(
    public id: number,
    public nome: string,
    public telefone: string,
    public endereco: string,
    public usuario: string,
    public senha: string,
    public nivelPermissao: NivelPermissao
  ) { }

  autenticar(usuario: string, senha: string): boolean {
    return this.usuario === usuario && this.senha === senha;
  }

  possuiPermissao(acao: string): boolean {
    switch (this.nivelPermissao) {

      // ADMINISTRADOR pode fazer tudo
      case NivelPermissao.ADMINISTRADOR:
        return true;

      // ENGENHEIRO pode fazer tudo, EXCETO gerenciar usuários
      case NivelPermissao.ENGENHEIRO:
        return acao !== "gerenciarUsuarios";

      // OPERADOR só pode visualizar e atualizar etapas
      case NivelPermissao.OPERADOR:
        return acao === "visualizar" || acao === "atualizarEtapa";

      default:
        return false;
    }
  }
}
import { dadosValidos } from "../data/Mock";
import { LoginInterface } from "../interfaces/Login";
import { RetornoInterface } from "../interfaces/Retorno";
import { gerarToken } from "../server";
import { BaseService } from "./BaseService";

// Herança: AuthService estende BaseService
// Polimorfismo: mesmo método log() herdado, contexto diferente
export class AuthService extends BaseService {

  async login({ email, senha }: LoginInterface): Promise<RetornoInterface<{ token: string }>> {
    this.log("AuthService", `Tentativa de login: ${email}`);

    if (email === dadosValidos.email && dadosValidos.senha === Number(senha)) {
      const id_usuario = 10;
      const token = gerarToken(id_usuario);

      this.log("AuthService", "Login bem-sucedido");

      // RetornoInterface<T> genérico: aqui T = { token: string }
      return {
        mensagem: "Login realizado com sucesso",
        dados: { token }
      };
    }

    this.log("AuthService", "Credenciais inválidas");
    return { mensagem: "Usuário ou senha incorretos" };
  }
}

import { dadosValidos } from "../data/Mock";
import { LoginInterface } from "../interfaces/Login";
import { gerarToken } from "../server";

export class AuthService {
  async login({ email, senha }: LoginInterface) {
    console.log("A")
    if (email == dadosValidos.email && dadosValidos.senha == Number(senha)) {
      const id_usuario = 10;
      const token = gerarToken(id_usuario);

      console.log({ 
          mensagem: "login funcionando", 
          token: token
         })
      return { 
          mensagem: "login funcionando", 
          token: token
         };
    }

    console.log("C")

    return {mensagem: "usuario nao cadastrado"};
  }
}

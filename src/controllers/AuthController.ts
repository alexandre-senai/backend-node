import { Request, Response } from "express";
import { LoginInterface } from "../interfaces/Login";
import { AuthService } from "../services/AuthService";

const authService = new AuthService();

export class AuthController {
  constructor() {}

  async login(requisicao: Request, resposta: Response) {
    const email = requisicao.query.email as string;
    const senha = requisicao.query.senha as string;

    const dados = authService.login({ email, senha });
    console.log("SAKLJD")
    return resposta.status(200).json(dados);
  }

  async teste(requisicao: Request, resposta: Response) {
    return resposta.status(500).json("deu erro no email");
  }

  async testedois(requisicao: Request, resposta: Response) {
    const { codigo } = requisicao.params;

    const dados = [
      {
        id: 1,
        t: "olaa",
      },
      {
        id: 2,
        t: "olaas",
      },
    ];

    let encontrei = null;
    for (const i of dados) {
      if (i.t == codigo) {
        encontrei = i;
      }
    }

    return resposta.status(500).json("deu erro no email" + encontrei?.t);
  }
}

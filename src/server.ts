import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import auth from "./routes/AuthRoute";
import ProdutoRoute from "./routes/ProdutoRoute";
import "dotenv/config";
import jwt from "jsonwebtoken";

const app = express();
const PORT = process.env.PORTA ?? 3000;
const SENHA = process.env.SENHA_JWT as string;

export function gerarToken(codigoUsuario: number) {
  const retorno = jwt.sign(
    {
      usuario: codigoUsuario,
    },
    SENHA,
    {
      expiresIn: "1h",
    },
  );
  return retorno;
}

export function validarToken(token: string) {
  let retorno = false;

  try {
    const dados:any = jwt.verify(token, SENHA);
    retorno = dados.usuario > 0;
  } catch (error) {
    console.log("TOKEN INVALIDO!");
  }
  return retorno;
}

export function middleware(
  requisicao: Request,
  resposta: Response,
  proximaFuncao: NextFunction,
) {
  const authorization = requisicao.headers.authorization;

  if (!authorization) {
    console.log("nao existe autorizacao");
    return resposta.status(401).json({ mensagem: "não autorizado" });
  }

  if (validarToken(authorization)) {
    proximaFuncao();

  } else {
    console.log("autorizacao invalida");
    return resposta.status(401).json({ mensagem: "não autorizado" });
  }
}

app.use(
  cors({
    origin: "http://localhost:5173", // seu frontend Vite
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());
app.use("/autenticacao", auth);
app.use("/produtos", ProdutoRoute);

//FRONT
// ANTES Service("efetuarLogin")
// AGORA Service("autenticacao/efetuarLogin")

// AGORA Service("produto/cadastrar")
// AGORA Service("usuario/cadastrar")
// AGORA Service("imagem/cadastrar")

app.listen(PORT, () => {
  console.log(`Servidor deu boa e rodando em http://localhost:${PORT}`);
});

app.get("/", (req, res) => {
  res.send("Servidor Node.js com TypeScript funcionando!");
});

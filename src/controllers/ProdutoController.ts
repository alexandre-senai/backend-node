import { Request, Response } from "express";
import { ProdutoService } from "../services/ProdutoService";
import { ProdutoInterface } from "../interfaces/ProdutoInterface";

const service = new ProdutoService();

export class ProdutoController {
  async buscarProduto(frontend: Request, backend: Response) {
    const { pesquisa } = frontend.query; //SOMENTE EM GET PUT

    if (pesquisa == null || pesquisa == "") {
      return backend.status(200).json(service.buscarProduto());
    }
    return backend
      .status(200)
      .json(service.buscarProdutoPorDescricao(pesquisa));
  }

  async salvar(frontend: Request, backend: Response) {
    const { parametros } = frontend.body; //SOMENTE EM POST DELETE

    const dados: ProdutoInterface = {
      descricao: String(parametros.descricao),
      valor: Number(parametros.valor),
    };

    if (dados.descricao == null || dados.descricao == "" 
      || dados.valor == null || dados.valor <= 0) {
      return backend.status(500).json("DEU ERRO");
    }

    return backend.status(200).json(service.salvar(parametros));
  }
}

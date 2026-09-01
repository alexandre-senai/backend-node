import { Produtos } from "../data/Mock";
import { ProdutoInterface } from "../interfaces/ProdutoInterface";

export class ProdutoService {
  buscarProduto(): ProdutoInterface[] {
    return Produtos;
  }

   salvar( parametros: ProdutoInterface) {
    return Produtos.push(parametros);
  }

  buscarProdutoPorDescricao(pesquisa: any) {
    let encontrei: ProdutoInterface | null = null;
    for (let p of Produtos) {
      if (pesquisa == p.descricao) {
        encontrei = p;
      }
    }
    return [encontrei];
  }
}

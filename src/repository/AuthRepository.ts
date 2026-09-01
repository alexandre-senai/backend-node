import { bancoDados } from "../database/pool";


export async function buscarUsuario(){
   const { rows } = await bancoDados.query('select id_usuario from tb_usuario;');
   return rows;
}

export async function buscarUsuarioPorCodigoConcatenacao(codigo:number){
   const { rows } = await 
    bancoDados.query('select id_usuario from tb_usuario where id_usuario ='+codigo+';');
   return rows;
}

export async function buscarUsuarioPorCodigoParametro(codigo:number, nome:string){
   const { rows } = await 
    bancoDados.query('select id_usuario from tb_usuario where id_usuario = $2 $1;', [codigo, nome]);
   return rows;
}

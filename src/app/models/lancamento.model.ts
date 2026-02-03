export interface Lancamento {
  id?: number; // O ? significa opcional (no cadastro não tem ID ainda)
  descricao: string;
  valor: number;
  tipo: 'Receita' | 'Despesa' | 'Investimento'; // Tipagem estrita é vida!
  data: string;
  categoriaId: number;
}

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Lancamento } from '../models/lancamento.model';

@Injectable({
  providedIn: 'root' // Isso diz: "Estou disponível para o app todo"
})
export class FinanceiroService {
  // 1. Injeção de dependência moderna (sem construtor)
  private http = inject(HttpClient);

  // 2. URL da sua API no Render
  private apiUrl = 'https://financeiro-api-pessoal.onrender.com/api/Lancamentos';

  // 3. Método para buscar a lista (GET)
  listar(): Observable<Lancamento[]> {
    return this.http.get<Lancamento[]>(this.apiUrl);
  }

  // 4. Método para salvar (POST)
  salvar(lancamento: Lancamento): Observable<Lancamento> {
    return this.http.post<Lancamento>(this.apiUrl, lancamento);
  }

  // 5. Método para excluir (DELETE)
  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

import { Component, inject, OnInit } from '@angular/core';
import { FinanceiroService } from '../../services/financeiro';
import { Lancamento } from '../../models/lancamento.model';

@Component({
  selector: 'app-lancamentos-list',
  standalone: true,
  imports: [],
  templateUrl: './lancamentos-list.html',
  styleUrl: './lancamentos-list.scss',
})
export class LancamentosList {
  private financeiroService = inject(FinanceiroService);

  lancamentos: Lancamento[] = [];

  ngOnInit() {
    this.carregarDados();
  }

  carregarDados() {
    this.financeiroService.listar().subscribe({
      next: (data) => {
        this.lancamentos = data;
        console.log('Lançamentos carregados:', this.lancamentos);
      },
      error: (err) => {
        console.error('Erro ao carregar lançamentos:', err);
      }
    });
  }
}

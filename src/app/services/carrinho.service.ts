import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Iproduto } from '../models/produto';

@Injectable({
  providedIn: 'root',
})
export class CarrinhoService {
  private carrinhoSubject = new BehaviorSubject<Iproduto[]>([]);
  carrinho$ = this.carrinhoSubject.asObservable();

  adicionarProduto(produto: Iproduto) {
    const carrinhoAtual = this.carrinhoSubject.getValue();
    this.carrinhoSubject.next([...carrinhoAtual, produto]);
  }

  removerProduto(produtoId: number) {
    const carrinhoAtual = this.carrinhoSubject.getValue();
    const CarrinhoAtualizado = carrinhoAtual.filter(
      (produto) => produto.id !== produtoId
    );
    this.carrinhoSubject.next(CarrinhoAtualizado);
  }

  quantidadeItems(): number {
    return this.carrinhoSubject.value.length;
  }
}

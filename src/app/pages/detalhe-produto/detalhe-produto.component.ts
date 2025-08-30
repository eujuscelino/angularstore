import { Iproduto } from './../../models/produto';
import { CarrinhoService } from './../../services/carrinho.service';
import { ProdutoService } from './../../services/produto.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detalhe-produto',
  imports: [],
  templateUrl: './detalhe-produto.component.html',
  styleUrl: './detalhe-produto.component.css',
})
export class DetalheProdutoComponent implements OnInit {
  produto!: Iproduto;

  constructor(
    private rota: ActivatedRoute,
    private produtoService: ProdutoService,
    private carrinhoService: CarrinhoService
  ) {}

  ngOnInit(): void {
    const id = Number(this.rota.snapshot.paramMap.get('id'));
    this.produtoService
      .buscarProdutoPorId(id)
      .subscribe((p) => (this.produto = p));
  }

  adicionarAoCarrinho() {
    this.carrinhoService.adicionarProduto(this.produto);
  }

  formatarPreco(preco: number): string {
    return preco.toFixed(2).replace('.', ',');
  }
}

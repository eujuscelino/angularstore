import { Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ProdutoService } from '../../services/produto.service';
import { Iproduto } from '../../models/produto';
import { debounceTime } from 'rxjs';
import { CardProdutoComponent } from '../card-produto/card-produto.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inicio',
  imports: [CardProdutoComponent, ReactiveFormsModule, CommonModule],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css',
})
export class InicioComponent implements OnInit {
  produtos: Iproduto[] = [];
  produtosFiltrados: Iproduto[] = [];
  buscaControl = new FormControl('');
  carregando = true;

  constructor(private produtoService: ProdutoService) {}
  ngOnInit(): void {
    this.produtoService.listarProdutos().subscribe((produtos) => {
      this.produtos = produtos;
      this.produtosFiltrados = produtos;
      this.carregando = false;
    });

    this.buscaControl.valueChanges
      .pipe(debounceTime(300))
      .subscribe((valor) => {
        this.produtosFiltrados = this.produtos.filter((p) =>
          p.title.toLowerCase().includes(valor?.toLowerCase() ?? '')
        );
      });
  }
}

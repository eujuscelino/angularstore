import { Component, Input } from '@angular/core';
import { Iproduto } from '../../models/produto';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card-produto',
  imports: [RouterModule, CommonModule],
  templateUrl: './card-produto.component.html',
  styleUrl: './card-produto.component.css',
})
export class CardProdutoComponent {
  @Input() produto!: Iproduto;

  formatarPreco(preco: number): string {
    return preco.toFixed(2).replace('.', ',');
  }
}

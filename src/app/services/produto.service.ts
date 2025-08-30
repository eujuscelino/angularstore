import { Iproduto, IRespostaProdutos } from './../models/produto';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProdutoService {
  constructor(private http: HttpClient) {}

  private apiUrl = 'https://dummyjson.com/products';

  listarProdutos(): Observable<Iproduto[]> {
    return this.http
      .get<IRespostaProdutos>(this.apiUrl)
      .pipe(map((resposta) => resposta.products));
  }

  buscarProdutoPorId(id: number): Observable<Iproduto> {
    return this.http.get<Iproduto>(`${this.apiUrl}/${id}`);
  }
}

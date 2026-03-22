import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PRODUTOS } from '../produtos/produtos-data';

@Component({
  selector: 'app-produto-detalhe',
  templateUrl: './produto-detalhe.html',
  styleUrl: './produto-detalhe.css'
})
export class ProdutoDetalhe {

  produto: any;

  constructor(private route: ActivatedRoute) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produto = PRODUTOS.find(p => p.id === id);
  }
}

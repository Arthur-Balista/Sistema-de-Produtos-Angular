import { Component } from '@angular/core';
import { PRODUTOS } from './produtos-data';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-produtos',
  imports: [RouterModule],
  templateUrl: './produtos.html',
  styleUrl: './produtos.css'
  
})
export class Produtos {
  produtos = PRODUTOS;
}
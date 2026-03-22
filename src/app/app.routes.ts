import { Routes } from '@angular/router'; 
import { Home } from './home/home'; 
import { Produtos } from './produtos/produtos'; 
import { ProdutoDetalhe } from './produto-detalhe/produto-detalhe'; 
export const routes: Routes = [ 
  { path: '', component: Home }, 
  { path: 'produtos', component: Produtos }, 
  { path: 'produto/:id', component: ProdutoDetalhe } ];


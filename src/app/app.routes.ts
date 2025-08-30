import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio.component';
import { DetalheProdutoComponent } from './pages/detalhe-produto/detalhe-produto.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';

export const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: 'detalhe-produto/:id', component: DetalheProdutoComponent },
  { path: 'checkout', component: CheckoutComponent },
];

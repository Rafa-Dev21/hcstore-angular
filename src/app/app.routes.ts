import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { ProdutosComponent } from './pages/produtos/produtos.component';
import { PagamentosComponent } from './pages/pagamentos/pagamentos.component';
import { PaginaProdutoComponent } from './pages/pagina-produto/pagina-produto.component';
import { CarrinhoComponent } from './pages/carrinho/carrinho.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'produtos', component: ProdutosComponent },
  { path: 'pagamentos', component: PagamentosComponent },
  { path: 'produto/:id', component: PaginaProdutoComponent },
  { path: 'carrinho', component: CarrinhoComponent },
  { path: 'checkout', component: CheckoutComponent },

  {
    path: 'admin',
    loadChildren: () =>
      import('./admin/admin.routes').then(m => m.ADMIN_ROUTES)
  }

];
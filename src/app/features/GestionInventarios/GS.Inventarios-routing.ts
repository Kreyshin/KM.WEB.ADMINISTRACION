import { Routes } from '@angular/router';
import { MainPageComponent } from './main/pages/main-page.component';
import { ProductoPageComponent } from './features/Productos/pages/producto-page/producto-page.component';
import { CategoriaPageComponent } from './features/Categorias/pages/categoria-page/categoria-page.component';
import { AlmacenPageComponent } from './features/Almacenes/pages/almacen-page/almacen-page.component';
import { TipoAlmacenPageComponent } from './features/TipoAlmacen/pages/tipo-almacen-page/tipo-almacen-page.component';
import { UnidadMedidaPageComponent } from './features/UnidadMedida/pages/unidad-medida-page/unidad-medida-page.component';

export const GS_INVENTARIOS_ROUTES: Routes = [
  {
    path: '',
    // canActivate: [AuthGuard],
    children: [
      {
        path: '',
        component: MainPageComponent,
        data: { title: 'Gestión de Inventarios', module: 'Gestion Inventarios', section: 'Dashboard' }
      },
      {
        path: 'producto',
        component: ProductoPageComponent,
        data: { title: 'Productos', module: 'Gestion Inventarios', section: 'Productos' }
      },
      {
        path: 'categoria',
        component: CategoriaPageComponent,
        data: { title: 'Categorías', module: 'Gestion Inventarios', section: 'Categorías' }
      },
      {
        path: 'almacen',
        component: AlmacenPageComponent,
        data: { title: 'Almacenes', module: 'Gestion Inventarios', section: 'Almacenes' }
      },
      {
        path: 'tipo-almacen',
        component: TipoAlmacenPageComponent,
        data: { title: 'Tipos de Almacén', module: 'Gestion Inventarios', section: 'Tipos de Almacén' }
      },
      {
        path: 'unidad-medida',
        component: UnidadMedidaPageComponent,
        data: { title: 'Unidades de Medida', module: 'Gestion Inventarios', section: 'Unidades de Medida' }
      },
    ],
  },
];

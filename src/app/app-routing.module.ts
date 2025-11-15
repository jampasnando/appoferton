import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'ingreso',
    pathMatch: 'full'
  },
  {
    path: 'folder/:id',
    loadChildren: () => import('./folder/folder.module').then( m => m.FolderPageModule)
  },
  {
    path: 'ingreso',
    loadChildren: () => import('./ingreso/ingreso.module').then( m => m.IngresoPageModule)
  },
  {
    path: 'opciones',
    loadChildren: () => import('./opciones/opciones.module').then( m => m.OpcionesPageModule)
  },
  {
    path: 'saldos',
    loadChildren: () => import('./saldos/saldos.module').then( m => m.SaldosPageModule)
  },
  {
    path: 'comisiones',
    loadChildren: () => import('./comisiones/comisiones.module').then( m => m.ComisionesPageModule)
  },
  {
    path: 'comcobradas',
    loadChildren: () => import('./comcobradas/comcobradas.module').then( m => m.ComcobradasPageModule)
  },
  {
    path: 'ventassinvendedor',
    loadChildren: () => import('./ventassinvendedor/ventassinvendedor.module').then( m => m.VentassinvendedorPageModule)
  },
  {
    path: 'veimagen',
    loadChildren: () => import('./veimagen/veimagen.module').then( m => m.VeimagenPageModule)
  },
  // {
  //   path: 'reservas',
  //   loadChildren: () => import('./reservas/reservas.module').then( m => m.ReservasPageModule)
  // },
  {
    path: 'clientes',
    loadChildren: () => import('./clientes/clientes.module').then( m => m.ClientesPageModule)
  },
  {
    path: 'marcas',
    loadChildren: () => import('./marcas/marcas.module').then( m => m.MarcasPageModule)
  },
  {
    path: 'listaunamarca',
    loadChildren: () => import('./listaunamarca/listaunamarca.module').then( m => m.ListaunamarcaPageModule)
  },
  // {
  //   path: 'ventas',
  //   loadChildren: () => import('./ventas/ventas.module').then( m => m.VentasPageModule)
  // },
  // {
  //   path: 'buscador',
  //   loadChildren: () => import('./buscador/buscador.module').then( m => m.BuscadorPageModule)
  // },
  // {
  //   path: 'asignaimagen',
  //   loadChildren: () => import('./asignaimagen/asignaimagen.module').then( m => m.AsignaimagenPageModule)
  // },
  // {
  //   path: 'opcionesadmin',
  //   loadChildren: () => import('./opcionesadmin/opcionesadmin.module').then( m => m.OpcionesadminPageModule)
  // },
  // {
  //   path: 'adminclientes',
  //   loadChildren: () => import('./adminclientes/adminclientes.module').then( m => m.AdminclientesPageModule)
  // },
  // {
  //   path: 'buscadoradmin',
  //   loadChildren: () => import('./buscadoradmin/buscadoradmin.module').then( m => m.BuscadoradminPageModule)
  // },
  // {
  //   path: 'cobros',
  //   loadChildren: () => import('./cobros/cobros.module').then( m => m.CobrosPageModule)
  // },
  // {
  //   path: 'formulariocobro',
  //   loadChildren: () => import('./formulariocobro/formulariocobro.module').then( m => m.FormulariocobroPageModule)
  // },
  // {
  //   path: 'unaventa',
  //   loadChildren: () => import('./unaventa/unaventa.module').then( m => m.UnaventaPageModule)
  // },
  // {
  //   path: 'unpago',
  //   loadChildren: () => import('./unpago/unpago.module').then( m => m.UnpagoPageModule)
  // },
  // {
  //   path: 'fire-marcas',
  //   loadChildren: () => import('./fire-marcas/fire-marcas.module').then( m => m.FireMarcasPageModule)
  // },
  {
    path: 'nuevocupon',
    loadChildren: () => import('./nuevocupon/nuevocupon.module').then( m => m.NuevocuponPageModule)
  },
  {
    path: 'cupones',
    loadChildren: () => import('./cupones/cupones.module').then( m => m.CuponesPageModule)
  },
  {
    path: 'tienda',
    loadChildren: () => import('./tienda/tienda.module').then( m => m.TiendaPageModule)
  },
  {
    path: 'carrito',
    loadChildren: () => import('./carrito/carrito.module').then( m => m.CarritoPageModule)
  },
  {
    path: 'pago',
    loadChildren: () => import('./pago/pago.module').then( m => m.PagoPageModule)
  },
  {
    path: 'miscompras',
    loadChildren: () => import('./miscompras/miscompras.module').then( m => m.MiscomprasPageModule)
  },
  {
    path: 'detallecompra',
    loadChildren: () => import('./detallecompra/detallecompra.module').then( m => m.DetallecompraPageModule)
  },
  {
    path: 'mapa',
    loadChildren: () => import('./mapa/mapa.module').then( m => m.MapaPageModule)
  },
  {
    path: 'perfilvendedor',
    loadChildren: () => import('./perfilvendedor/perfilvendedor.module').then( m => m.PerfilvendedorPageModule)
  },
  {
    path: 'registravendedor',
    loadChildren: () => import('./registravendedor/registravendedor.module').then( m => m.RegistravendedorPageModule)
  },
  {
    path: 'topcomisionimg',
    loadChildren: () => import('./topcomisionimg/topcomisionimg.module').then( m => m.TopcomisionimgPageModule)
  },
  {
    path: 'topcomisionsinimg',
    loadChildren: () => import('./topcomisionsinimg/topcomisionsinimg.module').then( m => m.TopcomisionsinimgPageModule)
  },
  {
    path: 'tiendaweb',
    loadChildren: () => import('./tiendaweb/tiendaweb.module').then( m => m.TiendawebPageModule)
  },
  {
    path: 'ventananotificacion',
    loadChildren: () => import('./ventananotificacion/ventananotificacion.module').then( m => m.VentananotificacionPageModule)
  },
  {
    path: 'saldoslink',
    loadChildren: () => import('./saldoslink/saldoslink.module').then( m => m.SaldoslinkPageModule)
  },
  {
    path: 'notificaciones',
    loadChildren: () => import('./notificaciones/notificaciones.module').then( m => m.NotificacionesPageModule)
  },
  {
    path: 'carritosclientes',
    loadChildren: () => import('./carritosclientes/carritosclientes.module').then( m => m.CarritosclientesPageModule)
  },
  {
    path: 'carritouncli',
    loadChildren: () => import('./carritouncli/carritouncli.module').then( m => m.CarritouncliPageModule)
  },
  {
    path: 'deeplink',
    loadChildren: () => import('./deeplink/deeplink.module').then( m => m.DeeplinkPageModule)
  },
  {
    path: 'deeplink/:id',
    loadChildren: () => import('./deeplink/deeplink.module').then( m => m.DeeplinkPageModule)
  },
 

];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}

import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-detallecompra',
  templateUrl: './detallecompra.page.html',
  styleUrls: ['./detallecompra.page.scss'],
})
export class DetallecompraPage implements OnInit {
  @Input() unacompra:any;
  productos:any=[];
  total="";
  constructor(private modalz:ModalController) { }

  ngOnInit() {
    console.log("init unacompra: ",this.unacompra);
    this.productos=this.unacompra.data.carrito;
    this.total="Bs. "+ this.productos.reduce((suma:any,unprod:any)=>suma + unprod.precioventa * unprod.cuantos,0);
    console.log("productos: ",this.productos);
  }
  cerrar(){
    this.modalz.dismiss();
  }
}

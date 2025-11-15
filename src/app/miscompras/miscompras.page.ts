import { Component, OnInit } from '@angular/core';
import { ServiceService } from '../servicios/service.service';
import { Preferences } from '@capacitor/preferences';
import { ModalController } from '@ionic/angular';
import { DetallecompraPage } from '../detallecompra/detallecompra.page';

@Component({
  selector: 'app-miscompras',
  templateUrl: './miscompras.page.html',
  styleUrls: ['./miscompras.page.scss'],
})
export class MiscomprasPage implements OnInit {
  clientememoria:any;
  nombre:string="";
  celular:string="";
  compras:any=[];
  constructor(private consultas:ServiceService,private modal:ModalController) { }

  ngOnInit() {
    console.log("init");
  }
  ionViewDidEnter(){
    // Preferences.get({key: 'clienteoferton'}).then((resp:any)=>{
    //   console.log("resp preferences:",resp);
    //   if(resp.value){
    //     this.clientememoria=JSON.parse(resp.value);
    //     this.nombre=this.clientememoria.nombre;
    //     this.celular=this.clientememoria.celular;
    //   }
    //   this.obtienecompras();
    // });
    Preferences.get({key:'miscompras'}).then(resp=>{
      if(resp.value){
        this.compras=JSON.parse(resp.value);
        console.log("compras: ",this.compras);
      }
      
    });
    
  }
  obtienecompras(){
    this.consultas.obtienemiscompras(this.celular).subscribe(resp=>{
      console.log("compras: ",resp);
      this.compras=resp;
    });
  }
  async detalle(unacompra:any){
    const compra=await this.modal.create({
      component:DetallecompraPage,
      componentProps:{
        unacompra:unacompra
      },
      cssClass:"cssdetallecompra"
    });
    await compra.present();
  }

}

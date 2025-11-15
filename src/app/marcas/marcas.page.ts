import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { ListaunamarcaPage } from '../listaunamarca/listaunamarca.page';
import { ServiceService } from '../servicios/service.service';

@Component({
  selector: 'app-marcas',
  templateUrl: './marcas.page.html',
  styleUrls: ['./marcas.page.scss'],
})
export class MarcasPage implements OnInit {
  marcas:any=[];
  constructor(private consultas:ServiceService,private modal:ModalController) { }

  ngOnInit() {
    console.log("ngOninit ingresa");

  }
  ionViewDidEnter(){
    this.obtienemarcas();
  }
  obtienemarcas(){
    this.consultas.obtienemarcas().subscribe(resp=>{
      console.log("marcas: ",resp);
      this.marcas=resp;
    });
  }
  async listar(marca: any){
    const ventana=await this.modal.create({
      component:ListaunamarcaPage,
      componentProps:{
        marca:marca
      },
      cssClass:"ventana",
      backdropDismiss:false
    });
    await ventana.present();
  }
}

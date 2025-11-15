import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { ServiceService } from '../servicios/service.service';
import { VeimagenPage } from '../veimagen/veimagen.page';
import { datos } from '../global';
// import { AsignaimagenPage } from '../asignaimagen/asignaimagen.page';

@Component({
  selector: 'app-topcomisionsinimg',
  templateUrl: './topcomisionsinimg.page.html',
  styleUrls: ['./topcomisionsinimg.page.scss'],
})
export class TopcomisionsinimgPage implements OnInit {
  listado:any=[];
  dep="";
    txtbuscar="";
    listadoorig="";
    rol="";
    constructor(private modalx:ModalController,private consultas:ServiceService,private modalunprod:ModalController,private modalimg:ModalController) { }
  
    ngOnInit() {
      console.log("usr: ",datos.usuario);
      this.rol=datos.usuario.rol;
    }
    ionViewDidEnter(){
      this.dep=datos.usuario.ciudad;
      this.consultas.obtienetopcomisionsinimg(datos.usuario.ciudad).subscribe(resp=>{
        console.log("desdeserver: ",resp);
        this.listado=resp;
        this.listadoorig=JSON.stringify(this.listado);
      });
    }
    cierra(){
      this.modalx.dismiss();
    }
    async verprod(unprod: any){
      console.log("entra averprod");
      const vefoto=await this.modalunprod.create({
        component:VeimagenPage,
        componentProps:{
          unprod:unprod
        },
        cssClass:"cssmodalfoto",
        backdropDismiss:false
      });
      await vefoto.present();
    }
    cambiabusca(){
      if(this.txtbuscar.length>1){
        this.listado=JSON.parse(this.listadoorig);
        console.log("buscará: ",this.txtbuscar);
        this.listado=this.listado.filter((unitem:any)=>unitem.descripcion.toLowerCase().indexOf(this.txtbuscar.toLowerCase())>-1 || unitem.idprod.toLowerCase().indexOf(this.txtbuscar.toLowerCase())>-1);
        console.log("hallado?: ",this.listado);
      }
      else{
        this.listado=JSON.parse(this.listadoorig);
      }
    }
    verificavacio(){
      console.log("verificando:", this.txtbuscar);
      if(this.txtbuscar==""){
        this.listado=JSON.parse(this.listadoorig);
      }
    }
    borrar(){
      this.txtbuscar="";
      this.listado=JSON.parse(this.listadoorig);
    }
    // async asignaimagen(unprod: any){
    //   const modali=await this.modalimg.create({
    //     component:AsignaimagenPage,
    //     componentProps:{
    //       unprod:unprod
    //     },
    //     cssClass:"cssbuscador"
    //   });
    //   await modali.present();
    // }
}

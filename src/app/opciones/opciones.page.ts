import { Component, OnInit } from '@angular/core';
import { ActionSheetController, MenuController, ModalController } from '@ionic/angular';
import { SaldosPage } from '../saldos/saldos.page';
import { ServiceService } from '../servicios/service.service';
import { PerfilvendedorPage } from '../perfilvendedor/perfilvendedor.page';
import { datos } from '../global';
import { Router } from '@angular/router';
import { VentananotificacionPage } from '../ventananotificacion/ventananotificacion.page';
@Component({
  selector: 'app-opciones',
  templateUrl: './opciones.page.html',
  styleUrls: ['./opciones.page.scss'],
})
export class OpcionesPage implements OnInit {
  prods=[];
  fotos=[];
  prodsconfoto=[];
  usractual:any={rol:""};
  iniciales="";
  constructor(private modal:ModalController,private consultas:ServiceService,private menu:MenuController,private sheet:ActionSheetController,private router:Router) { }

  ngOnInit() {
    console.log("ngOninit ingresa opciones");

  }

  async ionViewDidEnter(){
    this.menu.isOpen().then(resp=>{
      if(resp){
        this.menu.close();
      }
    });
    this.usractual=datos.usuario;
    console.log("split lenght: ",this.usractual.nombre.split(" ").length - 1);
    this.iniciales=(this.usractual.nombre.split(" ")[0])[0].toUpperCase()+"." + (((this.usractual.nombre.split(" ").length) > 1) ?(this.usractual.nombre.split(" ")[1])[0].toUpperCase() + ".":"");
    console.log("datos.usuario en Opciones: ",datos.usuario);
    if(await this.sheet.getTop()){
      this.sheet.dismiss();
    }
    
  }
  
  async reportesaldos(){
  }

  listacarpeta(){
    this.consultas.listacarpeta().subscribe(resp=>{
      console.log(resp);
    });
  }
  test(){
    let a=[1,2,6,3,4,7,5];
    let b=[6,7];
    const mult=function(unoa: number[]){
      return function(elb: any){
        return elb.reduce
      }
    }
    let c=[];
    c=a.map(mult(b));
  }

  async abreperfil(){
    let perfil= await this.modal.create({
      component:PerfilvendedorPage,
      cssClass:"ventana",
    });
    await perfil.present();
  }

  abretienda(){
    datos.cliente.deposito=datos.usuario.ciudad;
    this.router.navigateByUrl("tienda");
  }
  async abrenotif(){
    this.consultas.abreventananotificacion([
      {
        title:"Titulo 1 de notificacion",
        body:"Cuerpo 1 de notificación"
      },
      {
        title:"Titulo 2 de notificacion",
        body:"Cuerpo 2 de notificación"
      },
      {
        title:"Titulo 3 de notificacion",
        body:"Cuerpo 3 de notificación"
      }
    ]);
  }
}

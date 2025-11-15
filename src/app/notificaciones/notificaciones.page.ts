import { Component, OnInit } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-notificaciones',
  templateUrl: './notificaciones.page.html',
  styleUrls: ['./notificaciones.page.scss'],
})
export class NotificacionesPage implements OnInit {
  listanotificaciones:any=[];
  constructor(private alerta:AlertController) { }

  ngOnInit() {
    console.log("init notificaciones");
  }
  ionViewDidEnter(){
    Preferences.get({key:"notificaciones"}).then(resp=>{
      if(resp.value){
        this.listanotificaciones=JSON.parse(resp.value);
      }
      
    })
  }
  async borratodo(){
    const alertar= await this.alerta.create({
      message:"Seguro de ELIMINAR TODAS las notificaciones?",
      buttons:[
        {
          text:"No",
          role:"cancel"
        },
        {
          text:"Borrar",
          handler:()=>{
            Preferences.remove({key:"notificaciones"});
          }
        }
      ],
      mode:"ios"
    });
    alertar.present();
  }
  async borraunanotif(unanotif:any,k:number){
    const alertar= await this.alerta.create({
      message:"Seguro de ELIMINAR esta notificación ?",
      buttons:[
        {
          text:"No",
          role:"cancel"
        },
        {
          text:"Borrar",
          handler:()=>{
            this.listanotificaciones.splice(k,1);
            Preferences.set({key:"notificaciones",value:JSON.stringify(this.listanotificaciones)}).then(resp=>{
              console.log("notificaciones en memoria actualizado: ",this.listanotificaciones);
            });
          }
        }
      ],
      mode:"ios"
    });
    alertar.present();
  }
}

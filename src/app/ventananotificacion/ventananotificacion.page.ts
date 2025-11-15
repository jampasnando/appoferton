import { Component, Input, OnInit } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { ModalController } from '@ionic/angular';
@Component({
  selector: 'app-ventananotificacion',
  templateUrl: './ventananotificacion.page.html',
  styleUrls: ['./ventananotificacion.page.scss'],
})
export class VentananotificacionPage implements OnInit {
  contenido="x";
  @Input() listanotificaciones:any;
  constructor(private modalx:ModalController) { }

  ngOnInit() {
    console.log("init ventananotificacion");
    console.log("cuerpo recibido: ",this.listanotificaciones);
  }
  ionViewDidEnter(){
    Preferences.get({key:"notificaciones"}).then(resp=>{
      if(resp.value){
        console.log("notificaciones desde memoria: ",JSON.parse(resp.value));
      }
      else{
        console.log("nada de notifiaciones en memoria ");
      }
      
    });
  }
  cerrar(){
    this.modalx.dismiss();
  }
}

import { Component, OnInit } from '@angular/core';
import { ServiceService } from '../servicios/service.service';
import { datos } from '../global';
// import { SocialSharing } from '@awesome-cordova-plugins/social-sharing/ngx';
@Component({
  selector: 'app-clientes',
  templateUrl: './clientes.page.html',
  styleUrls: ['./clientes.page.scss'],
})
export class ClientesPage implements OnInit {
  clientes:any=[];
  mensaje="";
  constructor(private consultas:ServiceService,
    // private social:SocialSharing
  ) { }

  ngOnInit() {
    console.log("ngOninit ingresa");

  }
  ionViewDidEnter(){
    this.obtieneclientes();
  }
  obtieneclientes(){
    this.consultas.obtieneclientes(datos.usuario.id).subscribe(res=>{
      console.log(res);
      this.clientes=res;
    });
  }
  async enviamensage(nro: string) {
    this.mensaje="";
    console.log(this.mensaje);
    // this.social.shareViaWhatsAppToReceiver('+591'+nro,this.mensaje,undefined).then(() => {
    //   console.log("enviado");
    // }).catch((e) => {
    //   console.log("noenviado");
    //   // Error!
    // });
  }
}

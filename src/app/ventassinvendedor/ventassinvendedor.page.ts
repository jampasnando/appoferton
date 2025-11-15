import { Component, OnInit } from '@angular/core';
// import { SocialSharing } from '@awesome-cordova-plugins/social-sharing/ngx';
import { datos, dominio } from '../global';
import { ServiceService } from '../servicios/service.service';

@Component({
  selector: 'app-ventassinvendedor',
  templateUrl: './ventassinvendedor.page.html',
  styleUrls: ['./ventassinvendedor.page.scss'],
})
export class VentassinvendedorPage implements OnInit {
  comisiones:any=[];
  total=0;
  constructor(private consultas:ServiceService,
    // private socialSharing:SocialSharing
  ) { }

  ngOnInit() {
    this.obtieneventassinvendedor();
  }
  obtieneventassinvendedor(){
    this.consultas.obtieneventassinvendedor().subscribe(resp=>{
      console.log(resp);
      this.comisiones=resp;
      // this.total=this.comisiones.reduce((sum,unreg)=>sum+unreg.comision*unreg.cuantos,0);
    });
  }
  comparte(unaventa:any){
    let mensaje="";
    mensaje="******** "+unaventa.descripcion+" ****** \n"+unaventa.nombre+" | "+unaventa.fecha + "\n 🤵: "+unaventa.cliente +" \n  📞: "+unaventa.telefono+"* \n Comision: Bs."+unaventa.comision*unaventa.cuantos+"* \n ************************ \n";
    const link=dominio;
    // this.socialSharing.shareWithOptions({message:mensaje,url:link}).then(()=>{
    //   console.log("info: ",mensaje);
    //   console.log("compartido a whatsapp")
    // });
  }


}

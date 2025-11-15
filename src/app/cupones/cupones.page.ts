import { Component, OnInit, ViewChild } from '@angular/core';
import { datos,dominio } from '../global';
import { ServiceService } from '../servicios/service.service';
import { AlertController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-cupones',
  templateUrl: './cupones.page.html',
  styleUrls: ['./cupones.page.scss'],
})
export class CuponesPage implements OnInit {
  listacupones:any=[];
  @ViewChild('link') link: HTMLInputElement | undefined;

  constructor(private consultas:ServiceService,private alerta:AlertController, private toast:ToastController) { }

  ngOnInit() {
    console.log("init");
  }
  ionViewDidEnter(){
    this.obtienecupones();
  }
  obtienecupones(){
    this.consultas.obtienecupones(datos.usuario.id).subscribe(resp=>{
      this.listacupones=resp;
    });
  }
  async eliminacupon(uncupon:any){
    console.log("cupones...");
    const alertar=await this.alerta.create({
      header:"Eliminar este cupón?",
      message:"Ya no podrá ser usado por nadie",
      buttons:[
        {
          text:"Eliminar",
          handler:()=>{
            console.log("eliminrá: ",uncupon);
            this.consultas.eliminacupon(uncupon.idcupon).subscribe(resp=>{
              console.log(resp);
              if(resp=="eliminado"){
                this.avisoelim("Cupón eliminado");
                this.obtienecupones();
              }
              else{
                this.avisoelim("No se pudo eliminar");
              }
            });
          }
        },
        {
          text:"No",
          role:"cancel"
        }
      ],
      mode:"ios"
    });
    await alertar.present();
  }
  async avisoelim(msg:string){
    const avisar=await this.toast.create({
      message:msg,
      duration:1500,
      position:"middle",
      mode:"ios",
      icon:"trash"
    });
    await avisar.present();
  }

  copiarcupon(unprod:any){
    console.log("unprod en copaircupon: ",unprod);
    const encriptado=window.btoa(JSON.stringify({id:unprod.idprod,vendedor:unprod.vendedor,cupon:unprod.cupon}));
    const valor=dominio+'tiendaunprod/'+encriptado;
    this.link?.focus;
    this.link?.select;
    navigator.clipboard.writeText(valor).then(async resp=>{
      console.log("copiado al clipboard",resp);
      const aviso=await this.toast.create({
        message:"Link + cupón COPIADO",
        duration:1500,
        position:"middle"
      });
      await aviso.present();
    });
    console.log(valor);
    // navigator.clipboard.writeText(this.cupongenerado).then(async resp=>{
    //   const aviso=await this.toast.create({
    //     message:"Cupón copiado",
    //     duration:1500,
    //     position:"middle"
    //   });
    //   await aviso.present();
    // });
   }
}

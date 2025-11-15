import { Component, OnInit, ViewChild } from '@angular/core';
import { ServiceService } from '../servicios/service.service';
import { datos,urlimages } from '../global';
import { VeimagenPage } from '../veimagen/veimagen.page';
import { AlertController, IonItemSliding, LoadingController, ModalController, ToastController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-tiendaweb',
  templateUrl: './tiendaweb.page.html',
  styleUrls: ['./tiendaweb.page.scss'],
})
export class TiendawebPage implements OnInit {
  productos:any;
  urlimages=urlimages;
  usuario=datos.usuario;
  linklargo="";
  @ViewChild('link') link: HTMLInputElement | undefined;

  constructor(private consultas:ServiceService,private modalunprod:ModalController,private guardando:LoadingController,private alerta:AlertController,private toast:ToastController) { }

  ngOnInit() {
    console.log("init tiendaweb");
    
  }
  ionViewDidEnter(){
    this.linklargo='https://ferreteriaoferton.com/v/x/' + datos.usuario.id;
    this.obtieneprods();
  }
  obtieneprods(){
    
    this.consultas.obtieneprodsmitienda(datos.usuario.id).subscribe(resp=>{
      console.log("resp: ",resp);
      this.productos=resp;
    });
  }
  async verprod(unprod: any){
    const vefoto=await this.modalunprod.create({
      component:VeimagenPage,
      componentProps:{
        unprod:unprod,
        mitienda:true
      },
      cssClass:"cssmodalfoto",
      backdropDismiss:false
    });
    await vefoto.present();
  }
  async cambiaorden(unprod:any){
    const spinner= await this.guardando.create({
      message:"Guardando...",
      mode:"ios"
    });
    spinner.present();
    console.log(unprod);
    this.consultas.guardaordenprodmitienda(unprod.idtienda,unprod.orden).subscribe(resp=>{
      console.log("desde server: ",resp);
      this.productos.sort((a:any,b:any)=>a.orden - b.orden);
      spinner.dismiss();
    });
  }
  async borrar(unprod:any,opciones:IonItemSliding,k:number){
    console.log("borrará: ",unprod," posición: ",k);
    const alertar=await this.alerta.create({
      message:"Borrar de tu tienda?",
      buttons:[
        {
          text:"No",
          role:"cancel"
        },
        {
          text:"Si",
          handler:()=>{
            console.log("enviará a borrar: ", datos.usuario.id,unprod.id);
            this.consultas.borrardemitienda(datos.usuario.id,unprod.id).subscribe(resp=>{
              console.log("resp: ",resp);
              if(resp=="borrado"){ this.avisar("BORRADO de tu TIENDA");}
              else{ this.avisar("NO se borró");}
              opciones.close();
              this.productos.splice(k,1);
            });
          }
        }
      ],
      mode:"ios"
    });
    alertar.present();
  }
  apiacortalink(){
    this.consultas.api_acortalink(this.linklargo).subscribe((acortado) => {
      console.log("acortado: ",acortado);
      this.linklargo=acortado.short;
      this.copiarlink(acortado.short);
    });
  }
  copiarlink(link: any) {
    this.link?.focus;
    this.link?.select;
    navigator.clipboard.writeText(link).then(async (resp) => {
      console.log('copiado al clipboard', resp);
      this.avisar('Link CORTO COPIADO');
    });
  }
  async avisar(msg:string){
    const aviso = await this.toast.create({
      message: msg,
      duration: 1500,
      position: 'middle',
    });
    await aviso.present();
  }
}

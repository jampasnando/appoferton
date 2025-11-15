import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { IonInput, LoadingController, ModalController, ToastController } from '@ionic/angular';
import { ServiceService } from '../servicios/service.service';
import { datos,depositos,urlimagenes } from '../global';
import { Preferences } from '@capacitor/preferences';
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { Capacitor,Plugins } from '@capacitor/core';
import { Media } from '@capacitor-community/media';

@Component({
  selector: 'app-pago',
  templateUrl: './pago.page.html',
  styleUrls: ['./pago.page.scss'],
})
export class PagoPage implements OnInit {
  qr=false;
  transf=false;
  token="";
  envianos=false;
  config:any=datos.config;
  nombre="";
  celular:number | undefined;
  nit:number | undefined;
  btncomprobar=false;
  @Input() total?:number;
  @Input() carrito:any;
  @Input() cupon:any;
  @ViewChild('inputnombre') inputnombre!: IonInput;
  
  cliente:any;
  clientememoria:any;
  urlimagenes=urlimagenes;
  imagenqrapi="";
  idQr="";
  elintervalo:any;
  cronoini=5;cronomas=5;
  pagado=false;
  constructor(private modaly:ModalController,private consultas:ServiceService,private toasterror:ToastController,private toast:ToastController,private cargando:LoadingController) { }
 
  ngOnInit() {
    console.log("init, datos.config: ",datos.config);
    this.cliente=datos.cliente;
    Preferences.get({key: 'clienteoferton'}).then((resp:any)=>{
      console.log("resp preferences:",resp);
      if(resp.value){
        this.clientememoria=JSON.parse(resp.value);
        this.nombre=this.clientememoria.nombre;
        this.celular=this.clientememoria.celular;
        this.nit=this.clientememoria.nit;
      }
      
    });

  }
  ionViewDidEnter(){
    this.inputnombre.setFocus();
    console.log("viewInit datos.qr: ",datos.qr);
    if(datos.qr.idQr!==null){
      this.qr=true;
      this.imagenqrapi="data:image/png;base64, " + datos.qr.imagenqr;
      this.idQr=datos.qr.idQr;
    }
  }
  cambiaopcion(que:any){
    console.log(que);
    if(this.nombre=='' || this.celular==undefined){
      // this.envianos=true;
      this.error();
    }
    else
        if(que==="qr"){
          this.qr=true;
          this.transf=false;
          this.avisogenerandoqr();
          this.consultas.obtieneqr(this.carrito).subscribe(resp=>{
            console.log("resp desde obtieneqr: ",resp);
            this.imagenqrapi="data:image/png;base64, "+resp.imagenqr;
            this.idQr=resp.idQr;
            datos.qr=resp;
            this.btncomprobar=false;
            if(resp.imagenqr){
              this.cargando.dismiss("generado");
            }
            else{
              this.cargando.dismiss("nogenerado");
              this.consultas.api_avisoalertaradmins("ERROR GENERANDO QR","El cliente no pudo generar QR").subscribe(resp=>{
                console.log("avisoaamins enviado, recibido resp: ",resp);
              });
            }
          });
        }
        else{
          this.qr=false;
          this.transf=true;
        }
  }
  comprobar(){
    let miscompras:any;
    if(this.nombre=='' || this.celular==undefined){
      // this.envianos=true;
      this.error();
    }
    else{
      this.btncomprobar=true;
      
      this.elintervalo = setInterval(() => {
        if(this.cronoini<=0){
          clearInterval(this.elintervalo);
          this.cronomas+=5;
          this.cronoini=this.cronomas;
          document.getElementById("inter")!.innerText="";
          this.btncomprobar=false;
        }
        else{
          document.getElementById("inter")!.innerText=this.cronoini + " ";
        }
          this.cronoini=this.cronoini-1;
      }, 1000);
      
      // let dataenvio=[{carrito:this.carrito,unvendedor:"",cupon:this.cupon,cliente:this.nombre,celular:this.celular,deposito:this.cliente.deposito,metodopago:this.qr?'qr':'transferencia',origen:'app'}];
      let dataenvio={idqr:this.idQr,carrito:this.carrito,vendedor:'',deposito:datos.cliente.deposito};
      this.consultas.comprobarpago(dataenvio).subscribe(resp=>{
        console.log("existepago? :",resp);
        if(resp.idQr){
          clearInterval(this.elintervalo);
          this.pagado=true;
          this.envianos=true;
          this.btncomprobar=true;
          
          let hoy= new Date();
          let fecha=hoy.getDate()+ "-" + (hoy.getMonth() +1) + "-" + hoy.getFullYear();
          Preferences.get({key: 'miscompras'}).then((resp:any)=>{
            console.log("preferences miscompras:",resp);
            if(resp.value){
              miscompras=JSON.parse(resp.value);
              miscompras.push({fecha:fecha,data:dataenvio});
              Preferences.set({key: 'miscompras',value: JSON.stringify(miscompras)}).then(exito=>{
                console.log("miscompras guardado en memoria");
              });

              // this.nombre=this.clientememoria.nombre;
              // this.celular=this.clientememoria.celular;
            }
            else{
              miscompras=[];
              miscompras.push({fecha:fecha,data:dataenvio});
              Preferences.set({key: 'miscompras',value: JSON.stringify(miscompras)}).then(exito=>{
                console.log("miscompras guardado en memoria");
              });
            }
          });
          this.consultas.api_avisoalertaradmins("VENTA QR EN APP "+fecha, "Cliente cel: "+this.celular+ " realizó un pago QR por Bs."+this.total).subscribe(resp=>{
            console.log("resp desde avisoadmins por pago QR venta en APP");
          });
          
        }
          // Preferences.set({key: 'clienteoferton',value: JSON.stringify({nombre:this.nombre,celular:this.celular})}).then(exito=>{
          //   console.log("usuario guardado en memoria: ",datos.usuario);
          // });
      });
      
    }
    
  }
  cierra(){
    console.log("entra a cierra");
    if(this.btncomprobar){
      this.modaly.dismiss("pagado");
    }
    else{
      this.modaly.dismiss();
    }
    

  }
  async error(){
    const aviso=await this.toasterror.create({
      message:"Faltan sus datos",
      mode:"ios",
      duration:1200,
      position:"middle",
      cssClass:"cssnadahallado"
    });
    await aviso.present();
  }
  saludo(){
    this.consultas.obtienesaludo().subscribe(resp=>{
      console.log("resp en saludo: ",resp);
    });
  }
  ionViewWillLeave(){
    console.log("cerrará modal pago..");
    if(this.elintervalo){
      clearInterval(this.elintervalo);
    }
  }
  async guardaqr(){
    const fileName = `QR_${new Date().getTime()}.jpeg`;
    try {
      const savedFile = await Filesystem.writeFile({
        path: fileName,
        data: this.imagenqrapi,
        directory: Directory.Cache,
      });
  
      const uri = savedFile.uri;
      this.guardaimagen(uri);
  
      console.log('Image saved to gallery!');

      
    } catch (error) {
      console.error('Error saving image:', error);
    }
  }
  async guardaimagen(imagenqr:any) {
    console.log("entra a guardaimagen imagenqr: ",imagenqr);
    let { albums } = await Media.getAlbums();
    let albumoferton = undefined;
    let albumsPath = (await Media.getAlbumsPath()).path
        albumoferton = albums.find(a => a.name === "Oferton" && a.identifier.startsWith(albumsPath));
        console.log("albumoferton existente?: ",albumoferton);

    if (!albumoferton) {
      await Media.createAlbum({ name: 'Oferton' }).then(resp=>{
        console.log("Media.createAlbum resp: ",resp);
      });
       let  { albums } = await Media.getAlbums();
       let  albumsPath = (await Media.getAlbumsPath()).path
        albumoferton = albums.find(a => a.name === "Oferton" && a.identifier.startsWith(albumsPath));
        console.log("albumoferton creado: ",albumoferton);
      Media.savePhoto({path:imagenqr,albumIdentifier:albumoferton?.identifier}).then(resp=>{
        console.log("imagen guardada con savePhoto?: ",resp);
        this.avisar("GUARDADO en tu Galería de Fotos");
      });
    }
    else{
      Media.savePhoto({path:imagenqr,albumIdentifier:albumoferton?.identifier}).then(resp=>{
        console.log("imagen guardada con savePhoto?: ",resp);
        this.avisar("GUARDADO en tu Galería de Fotos");
      });
    }
  }
  async avisar(msg:string){
    const aviso = await this.toast.create({
      message: msg,
      duration: 1500,
      position: 'middle',
    });
    await aviso.present();
  }
  async avisogenerandoqr(){
    const cargando = await this.cargando.create({
      message:"Generando QR...",
      mode:"ios",
      duration:10000
    });
    cargando.present();
    cargando.onDidDismiss().then(datos=>{
      if(datos.data && datos.data=="generado"){
        console.log("qr generado seguramente");
      }
      else{
        this.avisar("ERROR INESPERADO, INTENTE MÁS TARDE...");
        this.modaly.dismiss();
      }
    });
  }
}

import { Component, NgZone, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Preferences } from '@capacitor/preferences';
import { AlertController, IonCard, IonContent, IonInput, MenuController, ToastController } from '@ionic/angular';
import { register} from 'swiper/element/bundle';
import { datos } from './global';
import { ServiceService } from './servicios/service.service';
import { Auth,sendPasswordResetEmail,signInWithEmailAndPassword } from '@angular/fire/auth';
import { FormControl, FormGroup } from '@angular/forms';
import { App, URLOpenListenerEvent } from '@capacitor/app';
register();

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  public appPages = [
    { title: 'Inbox', url: '/folder/inbox', icon: 'mail' },
    { title: 'Outbox', url: '/folder/outbox', icon: 'paper-plane' },
    { title: 'Favorites', url: '/folder/favorites', icon: 'heart' },
    { title: 'Archived', url: '/folder/archived', icon: 'archive' },
    { title: 'Trash', url: '/folder/trash', icon: 'trash' },
    { title: 'Spam', url: '/folder/spam', icon: 'warning' },
  ];
  public labels = ['Family', 'Friends', 'Notes', 'Work', 'Travel', 'Reminders'];
  login="";
  password="";
  usr:any;
  admin=false;
  logueado:any;
  formulario!:FormGroup;
  @ViewChild("passwordx") passwordx?:IonInput;
  @ViewChild("contenido") contenido?:IonContent;
  // @ViewChild("logincard") logincard?:IonCard;
  constructor(private router:Router,private menu:MenuController,private consultas:ServiceService,private auth:Auth,private alerta:AlertController,private mitoast:ToastController,private zona:NgZone) {
    this.initializeApp();
  }
  initializeApp(){
    console.log("initializeApp() corre");
    App.addListener('appUrlOpen',(event:URLOpenListenerEvent) =>{
      console.log("llegó una ruta");
      this.zona.run(()=>{
        const llega = event.url;
        const ruta = llega.split("ferreteriaoferton.com").pop();
        if(ruta){
          this.router.navigateByUrl(ruta);
        }
        else{
          console.log("no llegó ninguna ruta");
        }
      });
    });
  }
  cerrarsesion(){
    this.menu.close();
    datos.usuario={id:'',ciudad:'',rol:'',nombre:'',telefono:'',token:'',email:'',password:''};
    Preferences.remove({key:"usuario"});
    this.router.navigateByUrl("/ingreso",{replaceUrl:true});
  }
  validarusr(){
    signInWithEmailAndPassword(this.auth,this.login,this.password).then(resp=>{
      console.log(resp);
      if(resp){
        this.consultas.api_obtieneunvededorcorreo(resp.user.email).subscribe(resp=>{
          console.log("pag menu, desdelaravel: ",resp);
          if(resp.length>0){
            datos.usuario=resp[0];
            Preferences.set({key:'usuario',value:JSON.stringify(datos.usuario)}).then(resp=>{
              console.log("pag menu, usuario guardado en memoria: ",JSON.stringify(datos.usuario));
            });
            console.log("pag menu, datos.token",datos.fcmtoken);
            this.actualizaenlaravel(datos.fcmtoken);
            this.aviso("LOGIN EXITOSO");
            this.menu.close();
            this.router.navigateByUrl("/opciones");
          }
          else{
            this.aviso("No registrado, regístrese");
          }
          
        });
      }
      else{
        this.aviso("Login interrumpido, intente luego");
      }
    })
    .catch(razon=>{
      console.log(razon);
      this.aviso("Credenciales incorrectas");
    });

  }
  miscompras(){
    this.router.navigateByUrl("miscompras");
    this.menu.close();
  }
  veadmin(){
    console.log(this.admin);
    this.admin=!this.admin;
    if(this.login!=""){
      console.log("focuseará");
      
      setTimeout(() => {
        // document.body.scroll(0,1000);
        
        this.passwordx?.setFocus();
      }, 500);
      setTimeout(() => {
        this.contenido?.scrollToBottom(2000);
      }, 1600);
    }
    
  }
  async reseteapassword(){
    let avisar = await this.alerta.create({
      message:"Te enviaremos un CORREO a "+this.login,
      buttons:[
        {
          text:"Cancelar",
          role:"cancel"
        },
        {
          text:"Aceptar",
          handler:()=>{
            sendPasswordResetEmail(this.auth,this.login);
          }
        }
      ],
      mode:"ios"
    });
    await avisar.present();
  }

  async aviso(msg:string){
    let miaviso=await this.mitoast.create({
      message:msg,
      position:'middle',
      mode:'ios',
      duration:1500
    });
    await miaviso.present();
  }
  poneusuario(){
    Preferences.get({key: 'usuario'}).then((usr:any)=>{
      console.log("usuario recuperado de memoria: ",usr);
      if(usr.value && usr.value!='undefined' ){
        this.usr=JSON.parse(usr.value);
        this.login=this.usr.email;
      }
      else{
        this.login='';
      }
    });
  }
  actualizaenlaravel(fcmtoken:string){
    this.formulario=new FormGroup({
      token:new FormControl(fcmtoken),

      id:new FormControl(datos.usuario.id)
    });
    this.consultas.api_actualizaperfilvendedor(this.formulario).subscribe(resp=>{
      console.log("desde laravel: ",resp);
      if(resp.estado=="guardado"){
        this.aviso("TOKEN actualizado");
        datos.usuario=resp.vendedor[0];
        Preferences.set({key:'usuario',value:JSON.stringify(resp.vendedor[0])}).then(resp=>{
          console.log("usuario guardado en memoria: ",datos.usuario);
          // this.ionViewDidEnter();
          this.router.navigateByUrl("opciones");
        });
      }
      else{
        this.aviso("NO se guardaron los cambios");
      }
    });
  }
}

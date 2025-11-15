import { Component, OnInit } from '@angular/core';
import { ServiceService } from '../servicios/service.service';
import { datos,depositos } from '../global';
import { Router } from '@angular/router';
import { Preferences } from '@capacitor/preferences';
import { ActionSheetController, AlertController, LoadingController, ToastController } from '@ionic/angular';
import { DeliveredNotifications, PushNotifications } from '@capacitor/push-notifications';
import { Auth, signInWithEmailAndPassword } from '@angular/fire/auth';
import { Timestamp,Firestore,doc,setDoc } from '@angular/fire/firestore';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { SplashScreen } from '@capacitor/splash-screen';
@Component({
  selector: 'app-ingreso',
  templateUrl: './ingreso.page.html',
  styleUrls: ['./ingreso.page.scss'],
})
export class IngresoPage implements OnInit {
  login="";
  password="";
  usr:any;
  haydep=false;
  fcmtoken="";
  logueado:any;
  formulario!:FormGroup;
  formulariotimestamp!:FormGroup;
  idusrfire="";
  user:any;
  pushrecogidos=false;
  constructor(private consultas:ServiceService,private router:Router,private sheet:ActionSheetController,private alerta:AlertController,private auth:Auth,private firestore:Firestore,private mitoast:ToastController,private cargando:LoadingController) { }

  async ngOnInit() {
    console.log("ngOninit Ingreso");
    SplashScreen.hide();
  }
  ionViewDidEnter(){
    this.revisausuariologueado();
    this.obtieneconfiguracion();
    this.addListeners();
    this.eligedep();
    setTimeout(() => {
      console.log("revisa si hay notiicaciones en pantalla getDeliveredNotifications");
      this.getDeliveredNotifications();
    }, 5000);
    
  }
  obtieneconfiguracion(){
    this.consultas.obtieneconfig().subscribe(resp=>{
      datos.config=resp;
      console.log("datos.config: ",datos.config);
    });
  }
  obtientokenmemoria(){
    Preferences.get({key:"fcmtoken"}).then(fcmtoken=>{
      console.log("prefences fcmtoken: ",fcmtoken);
      if(fcmtoken.value){
        datos.fcmtoken=fcmtoken.value;
        console.log("datos.fcmtoken: ",datos.fcmtoken);
        // this.actualizatimestamptoken();
      }
      else{
        console.log("entre a else  hará registernotifications()");
        PushNotifications.unregister();
        this.registerNotifications();
      }
      
    });
  }
  async obtieneusuariomemoria(){
    await Preferences.get({key:"usuario"}).then(usr=>{
      if(usr.value){
        console.log("usr en memoria: ",usr.value);
        datos.usuario=JSON.parse(usr.value);
        this.router.navigateByUrl("opciones",{replaceUrl:true});
      }
      else{
        console.log("no usr en memoria: ",usr);
        this.registerNotifications();
      }
    });
  }
  async revisausuariologueado(){
    const ingresando = await this.cargando.create({
      message:"Ingresando...",
      mode:"ios",
      duration:2000
    })
    ingresando.present();
    const user = this.auth.currentUser;  // Get current authenticated user
    console.log("user logueado en revisausrlogeuado: ",user);
    if (user) {
      // this.actualizatimestampusr(user);
      this.obtientokenmemoria();
      this.obtieneusuariomemoria();
    }
    else{
      console.log("no hay usr logueado, tons obtendrá de memoria");
      this.obtieneusuariomemoriaparaloguear();
    }
    // ingresando.dismiss();
  }

  actualizatimestampusr(){
    console.log("entra a actualizatiemstampusr");
    const user = this.auth.currentUser;
    console.log("user en actualizatimestamuser(): ",user);
    if(user){
      // const userId = user.uid;  // Auth ID of the user
      const useremail=user.email;
      const loginTimestamp = Timestamp.now();  // Current server timestamp
      const userDocRef = doc(this.firestore,`vendedores/${useremail}`);
      setDoc(userDocRef,{lastLogin: loginTimestamp,iddoc:user.uid,token:this.fcmtoken,rol:datos.usuario.rol}, { merge: true }).then(() => {
        console.log('Timestamp updated successfully');
      })
      .catch((error) => {
      console.error('Error updating timestamp: ', error);
      });
    }
    
    this.consultas.api_actualizatimestampusr(datos.usuario.id).subscribe(resp=>{
      console.log("desde apilaravel actualizatimestampusr: ",resp);
    });
    this.router.navigateByUrl("/opciones",{replaceUrl:true});
  }

  async obtieneusuariomemoriaparaloguear(){
    await Preferences.get({key:"usuario"}).then(usr=>{
      if(usr.value){
        console.log("usr en memoria: ",usr.value);
        datos.usuario=JSON.parse(usr.value);
        console.log("usuario obtenido de memoria y puesto en datos.usuario: ",datos.usuario);
        console.log("llama a intentaloguerusrdememoria()");
        this.intentaloguearusrdememoria(datos.usuario.email,datos.usuario.password);
      }
      else{
        console.log("no usr en memoria: ",usr);
        this.registerNotifications();
      }
    });
  }

  intentaloguearusrdememoria(login:string,password:string){
    signInWithEmailAndPassword(this.auth,login,password).then(resp=>{
      console.log("sigInWithEmailAndPassword: ",resp);
      if(resp){
        this.consultas.api_obtieneunvededorcorreo(resp.user.email).subscribe(resp=>{
          console.log("desdelaravel: ",resp);
          if(resp.length>0){
            datos.usuario=resp[0];
            Preferences.set({key:'usuario',value:JSON.stringify(datos.usuario)}).then(resp=>{
              console.log("usuario guardado en memoria: ",JSON.stringify(datos.usuario));
            });
            this.aviso("LOGIN EXITOSO");
            this.registerNotifications();
            // const user = this.auth.currentUser;
            // this.actualizatimestampusr(user);
            // this.router.navigateByUrl("/opciones",{replaceUrl:true});
          }
          else{
            this.aviso("No registrado, regístrese");
          }
          
        });
      }
      else{
        this.aviso("Usuario no hallado, vuelva a ingresar");
        this.cerrarsesion();
      }
    })
    .catch(razon=>{
      this.aviso("Credenciales incorrectas");
      this.cerrarsesion();
      this.registerNotifications();
      console.log("Catch ERROR intentado loguear con singInWith...",razon);
    });

  }
  cerrarsesion(){
    datos.usuario={id:'',ciudad:'',rol:'',nombre:'',telefono:'',token:'',email:'',password:''};
    Preferences.remove({key:"usuario"});
  }
  async eligedep(){
    this.consultas.obtienedepositos().subscribe(async resp=>{
      console.log("depoistos de BD: ",resp);
      resp.forEach((undep:any) => {
        depositos.push({text:undep.nombre,data:{dep:undep.id}});
      });
      console.log("depositos en global.ts: ",depositos);
      const elige=await this.sheet.create({
        header:"Elije Sucursal",
        mode:"ios",
        backdropDismiss:false,
        buttons:depositos,
        cssClass:"csseligedep",
        id:"sheet1"
      });
      await elige.present();
      elige.onDidDismiss().then(datosx=>{
        if(datosx.data && datosx.data.dep){
          console.log("dep: ",datosx.data.dep);
          datos.cliente.deposito=datosx.data.dep;
          this.router.navigateByUrl("/tienda",{replaceUrl:true});
        }
        else{
          console.log("noelegiodeposito");
        }
      });
    });
    
  }

  addListeners = async () => {
    await PushNotifications.addListener('registration', token => {
      console.info('Registration token: ', token.value);
      this.fcmtoken=token.value;
      Preferences.set({key:"fcmtoken",value:this.fcmtoken}).then(resp=>{
        console.log("token puesto en memoria: ",this.fcmtoken);
        datos.fcmtoken=this.fcmtoken;
        if(datos.usuario.id!=''){
          this.actualizaenlaravel(this.fcmtoken);
          this.actualizatimestampusr();

        }
        
      });
    });
  
    await PushNotifications.addListener('registrationError', err => {
      console.error('Registration error: ', err.error);
    });
  
    await PushNotifications.addListener('pushNotificationReceived', notification => {
      console.log('Push notification received: ', notification);
      if(notification){
        let sonido= new Audio();
        sonido.src='../../assets/campana.mp3';
        sonido.play();
        
        // PushNotifications.getDeliveredNotifications().then((resp:DeliveredNotifications)=>{
        //   console.log("entra a Pushnotificatio.getDelivereNotifications resp: ",resp.notifications);
          this.anadealistanotificiones([{title:notification.title,body:notification.body}]);
          this.consultas.abreventananotificacion([{title:notification.title,body:notification.body}]);
        // });
        
        
       
      }
      
    });
  
    await PushNotifications.addListener('pushNotificationActionPerformed', notification => {
      console.log('Push notification action performed',notification, notification.notification.data.alertar,notification.notification.data.msg);
      let sonido= new Audio();
      sonido.src='../../assets/campana.mp3';
      sonido.play();
      if(notification.notification.data.alertar=="1"){
        console.log("listener enviará a abreventananotif notification: ",notification);
        this.consultas.abreventananotificacion([{title:notification.notification.data.title,body:notification.notification.data.body}]);
        this.anadealistanotificiones([notification.notification.data]);
      }
      
    });
  }
  
  registerNotifications = async () => {
    let permStatus = await PushNotifications.checkPermissions();
  
    if (permStatus.receive === 'prompt') {
      permStatus = await PushNotifications.requestPermissions();
    }
  
    if (permStatus.receive !== 'granted') {
      throw new Error('User denied permissions!');
    }
    else{
      console.log("entra else, hará Pushnotification.registre()");
    }
  
    await PushNotifications.register().then(resp=>{
      console.log("entra a Pushnotifications.register(): ",resp);
      
    });
  }
  
  getDeliveredNotifications = async () => {
    const notificationList = await PushNotifications.getDeliveredNotifications();
    console.log('delivered notifications', notificationList);
    if(notificationList.notifications.length>0){
      this.anadealistanotificiones(notificationList.notifications);
      this.consultas.abreventananotificacion(notificationList.notifications);
    }
    
  }

  async alertar(msg:string){
    const mialerta= await this.alerta.create({
      message:msg,
      mode:"ios",
      buttons:[
        {
          text:"Ok",
          role:"cancel"
        }
      ]
    });
    await mialerta.present();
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

  actualizaenlaravel(fcmtoken:string){
    this.formulario=new FormGroup({
      token:new FormControl(fcmtoken),

      id:new FormControl(datos.usuario.id)
    });
    // const docRef=doc(this.firestore,`vendedores/${this.usr.id}`)
    this.consultas.api_actualizaperfilvendedor(this.formulario).subscribe(resp=>{
      console.log("desde laravel: ",resp);
      if(resp.estado=="guardado"){
        this.aviso("TOKEN actualizado");
        datos.usuario=resp.vendedor[0];
        Preferences.set({key:'usuario',value:JSON.stringify(resp.vendedor[0])}).then(resp=>{
          console.log("usuario guardado en memoria: ",datos.usuario);
          // this.ionViewDidEnter();
        });
      }
      else{
        this.aviso("NO se guardaron los cambios");
      }
    });
  }
  ionViewWillLeave(){
    console.log("entra a ionviewWillLeave");
    this.sheet.dismiss();
  }
  anadealistanotificiones(listanotifrecibida:any){
    Preferences.get({key:"notificaciones"}).then(resp=>{
      if(resp.value){
        const listanotif=JSON.parse(resp.value);
        listanotifrecibida.forEach((notif:any) => {
          listanotif.unshift(notif);
        });
        Preferences.set({key:"notificaciones",value:JSON.stringify(listanotif)}).then(resp=>{
          console.log("lista notifs guardado en memoria: ",resp);
        });
        PushNotifications.removeAllDeliveredNotifications().then(resp=>{
          console.log("se borraron de pantalla notificaciones");
        });  
      }
      else{
        Preferences.set({key:"notificaciones",value:JSON.stringify(listanotifrecibida)}).then(resp=>{
          console.log("lista notifs guardado en memoria: ",resp);
        });
        PushNotifications.removeAllDeliveredNotifications().then(resp=>{
          console.log("se borraron de pantalla notificaciones");
        });  
      }
    });
  }
}

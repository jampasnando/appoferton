import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { LoadingController, MenuController, ModalController, ToastController } from '@ionic/angular';
import { datos } from '../global';
import { ServiceService } from '../servicios/service.service';
import { Auth,createUserWithEmailAndPassword } from '@angular/fire/auth';
import { addDoc, collection, doc, docData, Firestore, setDoc } from '@angular/fire/firestore';
import { Router } from '@angular/router';
import { Preferences } from '@capacitor/preferences';
@Component({
  selector: 'app-registravendedor',
  templateUrl: './registravendedor.page.html',
  styleUrls: ['./registravendedor.page.scss'],
})
export class RegistravendedorPage implements OnInit {
  formulario!:FormGroup;
  usractual:any;
  contsubs=0;
  constructor(private modalx:ModalController,private consultas:ServiceService, private mitoast:ToastController,private menu:MenuController,private auth:Auth,private cargando:LoadingController,private firestore:Firestore,private router:Router) { }

  ngOnInit() {
    this.usractual=datos.usuario;
    console.log("datos.fcmtoeken en registravendedor: ",datos.fcmtoken);
    console.log("datosusuario y datoscliente:",datos.usuario, datos.cliente)
    this.formulario=new FormGroup({
      nombre:new FormControl('',Validators.compose([Validators.required,Validators.minLength(5),Validators.maxLength(50)])),
      email:new FormControl('',Validators.compose([Validators.required,Validators.email])),
      telefono:new FormControl('',Validators.compose([Validators.required,Validators.minLength(8),Validators.maxLength(8)])),
      password:new FormControl('',Validators.compose([Validators.required,Validators.minLength(6),Validators.maxLength(20)])),
      ciudad:new FormControl(datos.cliente.deposito),
      estado:new FormControl('activo'),
      rol:new FormControl('Vendedores'),
      token:new FormControl(datos.fcmtoken)
    });
  }
  ionViewDidEnter(){
    this.menu.close();
  }
  cierramodal(){
    this.modalx.dismiss();
  }
  async registrar(){
    let carga = await this.cargando.create({
      message:"Registrando...",
      mode:"ios"
    });
    carga.present();
    this.consultas.api_registravendedor(this.formulario).subscribe(resp=>{
      console.log("desde la api laravel: ",resp);
      if(resp.mensaje=="yaexiste"){
        this.cargando.dismiss();
        this.aviso("Este correo YA EXISTE");
      }
      else{
            datos.usuario=resp.vendedor[0];
            Preferences.set({key:'usuario',value:JSON.stringify(resp.vendedor[0])}).then(resp=>{
              console.log("usuario guardado en memoria: ",datos.usuario);
            });
            createUserWithEmailAndPassword(this.auth,this.formulario.controls["email"].value,this.formulario.controls["password"].value).then(resp=>{
            console.log(resp);
            if(resp){
              this.aviso("REGISTRO EXITOSO");
              this.router.navigateByUrl('/opciones');
              carga.dismiss();
            }
            else{
              this.aviso("Error, intente más tarde");
            }
          })
          .catch(razon=>{
            console.log("error createwithemailandpassword: ",razon);
            this.aviso("Error, intente más tarde");
          });
      }
      
  
      
    });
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
  testear(){
    let docref=doc(this.firestore,'vendedores/12345');
    
    docData(docref,{idField:'id'}).subscribe(resp=>{
      console.log("docdata de usuarios/12345: ",resp);
      this.contsubs++;
      if(this.contsubs>1){
        this.aviso("En doc 12345 cambio nro: "+ this.contsubs +" data: "+ JSON.stringify(resp));
      }
    });
  }
  ionViewWillLeave(){
    if(this.cargando){
      this.cargando.dismiss();  
    }
  }
}

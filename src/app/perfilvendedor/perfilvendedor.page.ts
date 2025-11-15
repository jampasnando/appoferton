import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ModalController, ToastController } from '@ionic/angular';
import { datos } from '../global';
import { ServiceService } from '../servicios/service.service';
import { Auth, EmailAuthProvider, reauthenticateWithCredential, updateEmail, updatePassword,updatePhoneNumber,updateProfile, verifyBeforeUpdateEmail } from '@angular/fire/auth';
import { Preferences } from '@capacitor/preferences';
import { Router } from '@angular/router';
@Component({
  selector: 'app-perfilvendedor',
  templateUrl: './perfilvendedor.page.html',
  styleUrls: ['./perfilvendedor.page.scss'],
})
export class PerfilvendedorPage implements OnInit {
  formulario!:FormGroup;
  usractual:any;
  constructor(private modalx:ModalController,private consultas:ServiceService, private mitoast:ToastController,private auth:Auth,private router:Router) { }

  ngOnInit() {
    
    this.formulario=new FormGroup({
      nombre:new FormControl('',Validators.required),
      email:new FormControl('',Validators.compose([Validators.required,Validators.email])),
      telefono:new FormControl('',Validators.required),
      password:new FormControl('',Validators.compose([Validators.required,Validators.min(8),Validators.max(20)])),
      id:new FormControl('')
    });
  }
  ionViewDidEnter(){
    this.usractual=datos.usuario;
    console.log("usractual en viewdidenter perfil: ",this.usractual);
    this.formulario.controls["nombre"].setValue(this.usractual.nombre);
    this.formulario.controls["email"].setValue(this.auth.currentUser?.email);
    this.formulario.controls["telefono"].setValue(datos.usuario.telefono);
    this.formulario.controls["password"].setValue(this.usractual.password);
    this.formulario.controls["id"].setValue(datos.usuario.id);
  }
  cierramodal(){
    this.modalx.dismiss();
  }
  async actualizaperfil(){
    updateProfile(this.auth.currentUser!,{
      displayName:this.formulario.controls["nombre"].value,
      photoURL:""
    });
    if(this.usractual.password != this.formulario.controls["password"].value){
      this.cambiacorreoypassword(this.formulario.controls["password"].value,this.usractual.password);
    }
    if(this.usractual.email != this.formulario.controls["email"].value){
      this.relogueo();
      await verifyBeforeUpdateEmail(this.auth.currentUser!, this.formulario.controls["email"].value);
      this.cerrarsesion();
      this.cierramodal();
      this.router.navigateByUrl("ingreso",{replaceUrl:true});
      
    }
      this.actualizaenlaravel();
      
  }

  async relogueo(){
    const user = this.auth.currentUser;
    if (user) {
      try {
        // Re-authenticate the user with current password
        const credential = EmailAuthProvider.credential(user.email!, this.usractual.password);
        await reauthenticateWithCredential(user, credential);
      } catch (error) {
        console.error('Error updating email or password:', error);
        this.aviso("ERROR, revisa tus datos");
      }
    } 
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

  async cambiacorreoypassword(newPassword: string, currentPassword: string) {
    const user = this.auth.currentUser;
    if (user) {
      try {
        // Re-authenticate the user with current password
        const credential = EmailAuthProvider.credential(user.email!, currentPassword);
        await reauthenticateWithCredential(user, credential);

        // Update password (optional)
        if (newPassword) {
          await updatePassword(user, newPassword);
          console.log('Password updated successfully!');
        }
      } catch (error) {
        console.error('Error updating email or password:', error);
        this.aviso("ERROR, revisa tus datos");
      }
    } else {
      console.log('No user is logged in.');
      this.aviso("NO existe el usuario");
    }
  }

  actualizaenlaravel(){
    this.formulario.controls["email"].disable();
    this.consultas.api_actualizaperfilvendedor(this.formulario).subscribe(resp=>{
      console.log("desde laravel: ",resp);
      if(resp.estado=="guardado"){
        this.aviso("Cambios GUARDADOS");
        datos.usuario=resp.vendedor[0];
        Preferences.set({key:'usuario',value:JSON.stringify(resp.vendedor[0])}).then(resp=>{
          console.log("usuario guardado en memoria: ",datos.usuario);
          this.ionViewDidEnter();
        });
      }
      else{
        this.aviso("NO se guardaron los cambios");
      }
    });
  }

  cerrarsesion(){
    datos.usuario={id:'',ciudad:'',rol:'',nombre:'',telefono:'',token:'',email:'',password:''};
    Preferences.remove({key:"usuario"});
    this.router.navigateByUrl("/ingreso",{replaceUrl:true});
  }
}

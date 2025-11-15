import { Component, OnInit, ViewChild } from '@angular/core';
import { IonContent, IonInput, IonList, ModalController, ToastController } from '@ionic/angular';
import { ServiceService } from '../servicios/service.service';
import { datos, urlimages,dominio } from '../global';
import { VeimagenPage } from '../veimagen/veimagen.page';

@Component({
  selector: 'app-saldoslink',
  templateUrl: './saldoslink.page.html',
  styleUrls: ['./saldoslink.page.scss'],
})
export class SaldoslinkPage implements OnInit {
  listaventa:any=[];
  listabusqueda:any=[];
  listabusquedaotrosdep:any=[];
  elegido="";
  urlimages=urlimages;
  linklargo="";
  @ViewChild("texto",{static:false}) texto:IonInput | undefined;
  @ViewChild("mislide",{static: true}) mislide:IonList | undefined;
  @ViewChild("contenido",{static: false}) contenido:IonContent | undefined;
  @ViewChild('link') link: HTMLInputElement | undefined;

  valortotal=0;
  buscar=false;
  depositos:any=[];
  deposito="";
  encriptado:any;
  constructor(private consultas:ServiceService,private modalCtrl:ModalController,private toast:ToastController) { }

  ngOnInit() {
    console.log("ngOninit ingresa");

  }
  ionViewDidEnter(){
    console.log(datos.usuario);
    this.obtienedepositos();
    
  }
  obtienedepositos(){
    this.consultas.obtienedepositos().subscribe(resp=>{
      this.depositos=resp;
      this.deposito=datos.usuario.ciudad;
      
      console.log("depositos y deposito: ",this.depositos,this.deposito);
    });
  }
  cambiadep(){
    this.listabusqueda=[];
    this.buscar=false;
    this.listaventa=[];
    this.listabusquedaotrosdep=[];
    this.texto!.value="";
    console.log("nuevoDep: ",this.deposito);
  }
  borrar(key: any){
    this.listaventa.splice(key,1);
    this.calculatotal();
  }
  calculatotal(){
    this.valortotal=0;
    for(let uno of this.listaventa){
      this.valortotal+=uno.precioventa*1;
      this.valortotal=parseFloat(this.valortotal.toFixed(2));
    }
    
  }
  cambiabusca(ev: any){
      // const pos=ev.target.getBoundingClientRect().top;
      // document.getElementById("divb")!.style.top=(pos*1 +30) + "px";
      this.linklargo="";
      if(this.texto!.value!.toString().length>=3){
        this.consultas.obtieneproductos(this.deposito,this.texto!.value!.toString()).subscribe(resp=>{
          console.log("resp",resp);
          this.listabusqueda=resp.filter((uno:any)=>uno.cantidad>0);
          this.buscar=true;
          this.encriptado = window.btoa(
            JSON.stringify({vendedor: datos.usuario.id, cupon: '',busqueda:this.texto!.value!.toString(),dep:this.deposito})
          );
          this.linklargo = dominio + 'tiendaunprod/' + this.encriptado;
          console.log("encriptado: ",this.encriptado);
        });
      }
      else{
        this.listabusqueda=[];
      }

    
  }
  eligebuscado(unprod: any){
    console.log("eneligebuscado: ",unprod);
    const agrupaprod=function(unprod: any){
      return function(unodelista: any){
        if(unprod.id==unodelista.id){
          unodelista.cuantos=unodelista.cuantos*1+1;
          unodelista.costo=unodelista.preciov*unodelista.cuantos;
          return unodelista;
        }
        else return unodelista;
      }
    }
    let bandera=this.listaventa.reduce((band: any,unodelista:any)=>unodelista.id==unprod.id?true:band,false);
    if(bandera){
      this.listaventa=this.listaventa.map(agrupaprod(unprod));
    }
    else{
      this.listaventa.push( {...unprod,cuantos:1,costo:unprod.preciov,precioriginal:unprod.preciov,cargadopor:'texto'});
    }
    // console.log("listaventa: ",this.listaventa);
    this.texto!.value="";
    this.listabusqueda=[];
    this.buscar=false;
    this.calculatotal();
    this.contenido?.scrollToBottom();
    this.texto?.setFocus();
    console.log(this.contenido);
    // console.log("altoContenido: ",);
    if(unprod.cantidad<=0){
      this.buscaenotrosdep(unprod);
    }
  }
  buscaenotrosdep(unprod: any){
    this.consultas.buscaenotrosdep(unprod.idprod).subscribe(resp=>{
      this.listabusquedaotrosdep=resp;

    });
  }
  cierrabuscar(){
    this.texto!.value="";
    this.listabusqueda=[];
    this.buscar=false;
  }
  async abrefoto(unprod:any){
    const fotox=await this.modalCtrl.create({
      component:VeimagenPage,
      componentProps:{
        unprod:unprod
      },
      cssClass:"cssmodalfoto",
      backdropDismiss:false
      
    });
      await fotox.present();
  }
  async verprod(unprod: any){
    const vefoto=await this.modalCtrl.create({
      component:VeimagenPage,
      componentProps:{
        unprod:unprod
      },
      cssClass:"cssmodalfoto",
      backdropDismiss:false
    });
    await vefoto.present();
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

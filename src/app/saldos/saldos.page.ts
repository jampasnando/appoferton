import { Component, OnInit, ViewChild } from '@angular/core';
import { IonContent, IonInput, IonList, ModalController } from '@ionic/angular';
import { ServiceService } from '../servicios/service.service';
import { datos } from '../global';
import { VeimagenPage } from '../veimagen/veimagen.page';
@Component({
  selector: 'app-saldos',
  templateUrl: './saldos.page.html',
  styleUrls: ['./saldos.page.scss'],
})
export class SaldosPage implements OnInit {
  listaventa:any=[];
  listabusqueda:any=[];
  listabusquedaotrosdep:any=[];
  elegido="";
  @ViewChild("texto",{static:false}) texto:IonInput | undefined;
  @ViewChild("mislide",{static: true}) mislide:IonList | undefined;
  @ViewChild("contenido",{static: false}) contenido:IonContent | undefined;

  valortotal=0;
  buscar=false;
  depositos:any=[];
  deposito="";

  constructor(private consultas:ServiceService,private modalCtrl:ModalController) { }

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
    console.log("nuevoDep: ",this.deposito);
    // if(this.deposito!=""){
    //   this.buscar=true;
    // }
  }
  borrar(key: any){
    // this.mislide.closeSlidingItems();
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
      const pos=ev.target.getBoundingClientRect().top;
      document.getElementById("divb")!.style.top=(pos*1 +30) + "px";
      if(this.texto!.value!.toString().length>=3){
        this.consultas.obtieneproductosconosinfoto(this.deposito,this.texto!.value!.toString()).subscribe(resp=>{
          console.log("resp",resp);
          this.listabusqueda=resp;
          this.buscar=true;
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
    // if(unprod.imagenes!=""){
      await fotox.present();
    // }
    
    // fotox.onDidDismiss().then((dato:any)=>{
    //   if(dato.data!="no"){
    //     this.anadir(unprod);
    //   }
    // });
  }
}

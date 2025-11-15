import { Component, Input, OnInit, ViewChild } from '@angular/core';
import {
  AlertController,
  ModalController,
  ToastController,
} from '@ionic/angular';
import { PagoPage } from '../pago/pago.page';
import { ServiceService } from '../servicios/service.service';
import { datos, tienda } from '../global';
import { doc, docData, Firestore, serverTimestamp, setDoc } from '@angular/fire/firestore';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-carrito',
  templateUrl: './carrito.page.html',
  styleUrls: ['./carrito.page.scss'],
})
export class CarritoPage implements OnInit {
  // @Input() carrito: any;
  @ViewChild('cupon') cupon!:HTMLInputElement;
  carrito=tienda.carrito;
  // carrito:any=[];
  total = 0;
  // cupon = '';
  session="";
  subs1?:Subscription;
  bandera=false;
  bandguardaenfs=true;
  vendedores:any=[];
  cliente:any;
  constructor(
    private modalx: ModalController,
    private alert: AlertController,
    private consultas: ServiceService,
    private toast: ToastController,
    private fs:Firestore
  ) {}

  ngOnInit() {
    console.log('init carrito.ts', this.carrito);
    this.session=datos.config.session;
    this.totaliza();
    this.cliente=datos.cliente;
    this.obtienevendedoresrandom();
  }
  totaliza() {
    this.total = this.carrito.reduce((suma: number, unitem: any) => suma + parseFloat(unitem.total),0);
    if(this.bandguardaenfs){
      this.guardaenfirestore();
      // this.recibedefirestore();

    }
    else{
      this.bandguardaenfs=true;
    }
    
    this.bandera=true;
  }
  cerrar() {
    this.modalx.dismiss();
  }
  pago() {}
  borrar(unitem: any, i: number) {
    console.log('borrará: ', unitem, i);
    this.carrito.splice(i, 1);
    console.log('carrito: ', this.carrito);
    this.totaliza();
   
  }
  async continuar() {
    const continua = await this.modalx.create({
      component: PagoPage,
      componentProps: {
        total: this.total,
        carrito: this.carrito,
        cupon: this.cupon,
      },
      cssClass: 'csspago',
      backdropDismiss: false,
    });
    console.log('continuará');
    await continua.present();
    continua.onDidDismiss().then((datos) => {
      console.log('datos: ', datos);
      if (datos.data) {
        if (datos.data === 'pagado') {
          this.carrito = [];
          this.modalx.dismiss('pagado');
        }
      }
    });
  }
  // async avisocupon() {
  //   const aplicacupon = await this.alert.create({
  //     inputs: [
  //       {
  //         type: 'text',
  //         name: 'cupon',
  //         placeholder: 'cupón',
  //       },
  //     ],
  //     buttons: [
  //       {
  //         text: 'Cancelar',
  //         role: 'cancel',
  //       },
  //       {
  //         text: 'Aplicar',
  //         handler: (datos) => {
  //           this.verificacupon(datos);
  //         },
  //       },
  //     ],
  //     mode: 'ios',
  //   });
  //   await aplicacupon.present();
  // }
  // verificacupon(datos: any) {
  //   console.log('verificara: ', datos);
  //   this.consultas.verificacupon(datos.cupon).subscribe((resp) => {
  //     console.log('resp: ', resp);
  //     if (resp) {
  //       this.carrito = this.carrito.map((unprod: any) => {
  //         if (unprod.id === resp.producto && unprod.cupon === undefined) {
  //           unprod.preciofinal = unprod.precioventa - resp.descuento;
  //           unprod.comision = unprod.comision - resp.descuento;
  //           unprod.cupon = resp;
  //         }
  //         return unprod;
  //       });
  //       this.aviso('Cupón aplicado exitosamente');
  //       console.log('carrito con cupon: ', this.carrito);
  //     } else {
  //       this.aviso('Ningúno de tus productos aplica para este cupón');
  //     }
  //   });
  // }
  async aviso(msg: string) {
    const avisar = await this.toast.create({
      message: msg,
      duration: 1300,
      mode: 'ios',
      position: 'middle',
    });
    await avisar.present();
  }
  menos(unprod: any) {
    if (unprod.cuantos > 1) {
      unprod.cuantos--;
      unprod.total = unprod.preciofinal * unprod.cuantos;
      this.totaliza();
      datos.qr.idQr=null;
    }
  }
  mas(unprod: any) {
    if (unprod.cuantos + 1 <= unprod.cantidad) {
      unprod.cuantos++;
      unprod.total = unprod.preciofinal * unprod.cuantos;
      this.totaliza();
      datos.qr.idQr=null;
    }
    else{
      this.aviso("De este producto SOLO tenemos " + unprod.cantidad + " unidades");
    }
  }
  guardaenfirestore(){
    let docRef=doc(this.fs,'carritos/'+this.session);
    this.subs1?.unsubscribe();
    setDoc(docRef,{productos:this.carrito,fechasession:serverTimestamp()}).then(resp=>{
      console.log("carrito.ts se guardó en firestore: ",resp);
        this.bandera=false;
        this.recibedefirestore();
      
    });
  }
  recibedefirestore(bandera:boolean=false){
    console.log("entra a recibedefirestore");
    const docRef=doc(this.fs,`carritos/${this.session}`);
    this.subs1=docData(docRef,{idField:"id"}).subscribe((fscarrito:any)=>{
      console.log("subscrito y carrito recibido de firestore: ",fscarrito);
      if(bandera){
        console.log("cambiará datos carrito");
        this.carrito=fscarrito.productos;
        tienda.carrito=fscarrito.productos;
        this.bandguardaenfs=false;
        this.totaliza();
      }
      else{
        bandera=true;
        console.log("no cambiará carrito");
      }
    });
  }

  obtienevendedoresrandom(refrescar=false){
    this.consultas.obtienevendedoresrandom(this.cliente.deposito).subscribe(resp=>{
          this.vendedores=resp;
          console.log("this.vendedores: ",this.vendedores);
    });
  
}
  ionViewDidLeave(){
    this.subs1?.unsubscribe();
    console.log("desubscripción");
  }
  entracupon(){
    console.log("cupon: ",this.cupon);
  }
}

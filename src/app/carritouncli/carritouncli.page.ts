import { Component, Input, OnInit } from '@angular/core';
import { doc, docData, Firestore, serverTimestamp, setDoc } from '@angular/fire/firestore';
import { ModalController } from '@ionic/angular';
import { Subscription } from 'rxjs';
import { datos } from '../global';
@Component({
  selector: 'app-carritouncli',
  templateUrl: './carritouncli.page.html',
  styleUrls: ['./carritouncli.page.scss'],
})
export class CarritouncliPage implements OnInit {
  @Input() uncarrito:any;
  subs1?:Subscription;
  productos:any=[];
  total=0;
  // session="";
  constructor(private modalcarrito:ModalController,private fs:Firestore) { }

  ngOnInit() {
    console.log("ini carritouncli: ",this.uncarrito);
    // this.session=datos.config.session;
    const docRef=doc(this.fs,`carritos/${this.uncarrito.docid}`);
    this.subs1=docData(docRef,{idField:"id"}).subscribe((carrito:any)=>{
      this.productos=carrito.productos;
      this.totaliza();
    });
  }
  cerrar(){
    this.modalcarrito.dismiss();
  }
  ionViewDidLeave(){
    this.subs1?.unsubscribe();
    console.log("desubscripción");
  }
  totaliza() {
    this.total = this.productos.reduce((suma: number, unitem: any) => suma + parseFloat(unitem.total),0);
    // this.guardaenfirestore();
  }
  cambiapreciofinal(unitem:any){
    console.log("precio cambiado: ",unitem);
    unitem.total=unitem.preciofinal * unitem.cuantos;
    this.totaliza();
    this.guardaenfirestore();
  }
  guardaenfirestore(){
    let docRef=doc(this.fs,'carritos/'+this.uncarrito.docid);
    setDoc(docRef,{productos:this.productos,fechasession:serverTimestamp()}).then(resp=>{
      console.log("se guardó en firestore: ",resp);
    });
  }
}

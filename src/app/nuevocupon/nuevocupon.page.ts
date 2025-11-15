import { Component, Input, OnInit } from '@angular/core';
import { ModalController, ToastController } from '@ionic/angular';

@Component({
  selector: 'app-nuevocupon',
  templateUrl: './nuevocupon.page.html',
  styleUrls: ['./nuevocupon.page.scss'],
})
export class NuevocuponPage implements OnInit {
  porcentaje=false;
  duracion: any='Una sola vez';
  descuento: number | undefined;
  @Input() unprod:any;
  constructor(private modalx: ModalController,private toastx:ToastController) { }

  ngOnInit() {
    console.log("ngOninit ingresa");

  }
  async generarcupon(){
    console.log('porcentaje y duración: ',this.porcentaje,this.duracion);
    if(this.duracion && this.descuento!>0 && this.descuento!<this.unprod.comision){
      this.modalx.dismiss({descuento:this.descuento,duracion:this.duracion,tipo:this.porcentaje});
    }
    else{
      const avisa=await this.toastx.create({
        message:"NO creado, revisa el Descuento",
        duration:1700,
        position:"middle"
      });
      await avisa.present();
    }
    
  }
  cancelar(){
    this.modalx.dismiss();
  }
}

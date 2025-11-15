import { Component, OnInit } from '@angular/core';
import { ServiceService } from '../servicios/service.service';
import { datos } from '../global';
@Component({
  selector: 'app-comisiones',
  templateUrl: './comisiones.page.html',
  styleUrls: ['./comisiones.page.scss'],
})
export class ComisionesPage implements OnInit {
  comisiones:any=[];
  total=0;
  constructor(private consultas:ServiceService) { }

  ngOnInit() {
    console.log("init");
  }
  ionViewDidEnter(){
    this.obtienecomisionesporcobrar(datos.usuario["id"]);
  }
  obtienecomisionesporcobrar(idusr: string){
    this.consultas.obtienecomisionesporcobrar(idusr).subscribe(resp=>{
      console.log(resp);
      this.comisiones=resp;
      this.total=this.comisiones.reduce((sum: number,unreg:any)=>sum+unreg.comision*unreg.cuantos,0);
    });
  }
}

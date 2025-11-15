import { Component, OnInit } from '@angular/core';
import { datos } from '../global';
import { ServiceService } from '../servicios/service.service';

@Component({
  selector: 'app-comcobradas',
  templateUrl: './comcobradas.page.html',
  styleUrls: ['./comcobradas.page.scss'],
})
export class ComcobradasPage implements OnInit {
  comisiones:any=[];
  total=0;
  constructor(private consultas:ServiceService) { }

  ngOnInit() {
    this.obtienecomisionescobradas(datos.usuario["id"]);
  }
  obtienecomisionescobradas(idusr: string){
    this.consultas.obtienecomisionescobradas(idusr).subscribe(resp=>{
      console.log(resp);
      this.comisiones=resp;
      this.total=this.comisiones.reduce((sum: number,unreg:any)=>sum+unreg.comision*unreg.cuantos,0);
    });
  }

}

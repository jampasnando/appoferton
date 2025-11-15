import { Component, Input, OnInit } from '@angular/core';
import { ModalController, Platform } from '@ionic/angular';
import { ServiceService } from '../servicios/service.service';
declare var google:any;

@Component({
  selector: 'app-mapa',
  templateUrl: './mapa.page.html',
  styleUrls: ['./mapa.page.scss'],
})
export class MapaPage implements OnInit {
  map:any=null;
  @Input() deposito:any;
  infodep:any={nombre:""};
  zoom=12;
  marker:any;
  mylatlng:any;
  constructor(private platform:Platform,private consultas:ServiceService,private modalx:ModalController) { }

  ngOnInit() {
    console.log("init");
    // this.platform.ready().then(()=>{
    //       this.cargamapa();
    // });

  }
  ionViewDidEnter(){
    this.consultas.obtieneundeposito(this.deposito).subscribe(resp=>{
      console.log("depo: ",resp);
      this.infodep=resp;
      this.mylatlng={lat:parseFloat(this.infodep.lat),lng:parseFloat(this.infodep.lng)};
      this.cargamapa();
    });
  }
  cargamapa(){
    var mapEle:HTMLElement=document.getElementById("map")!;
      this.map=new google.maps.Map(mapEle,{
        center:this.mylatlng,
        zoom:parseInt(this.infodep.zoom),
        mapId: "90f87356969d889c",
      });
      
    google.maps.event.addListenerOnce(this.map,'idle',()=>{
        // this.map?.setHeading(360);
        // this.map?.setTilt(48);
        this.marker=new google.maps.Marker({
          position:this.mylatlng,
          map:this.map,
          // icon:{
          //   url:'../../../assets/images/pincasa2.png',
          // }
        });
    });
  }
  cierra(){
    this.modalx.dismiss();
  }
}

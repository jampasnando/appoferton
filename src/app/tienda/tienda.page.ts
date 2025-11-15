import { Component, ElementRef, NgZone, OnInit, ViewChild } from '@angular/core';
import { ServiceService } from '../servicios/service.service';
import { SwiperContainer } from 'swiper/element';
import { ActionSheetController, IonIcon, IonSearchbar, IonSegment, LoadingController, ModalController, ToastController } from '@ionic/angular';
import { CarritoPage } from '../carrito/carrito.page';
import { tienda, datos,depositos,urlimages } from '../global';
import { ActivatedRoute, Router } from '@angular/router';
import { MapaPage } from '../mapa/mapa.page';
import Swiper from 'swiper';
import { Share } from '@capacitor/share';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { doc, Firestore, serverTimestamp, setDoc } from '@angular/fire/firestore';
import { Subscription } from 'rxjs';
import { Preferences } from '@capacitor/preferences';
import { Auth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from '@angular/fire/auth';

@Component({
  selector: 'app-tienda',
  templateUrl: './tienda.page.html',
  styleUrls: ['./tienda.page.scss'],
})
export class TiendaPage implements OnInit {
  lista:any=[];
  marcas:any=[];
  @ViewChild('swiper') swiperRef:ElementRef | undefined;
  swiper?:Swiper;
  @ViewChild("filtro") filtro:IonSegment | undefined;
  @ViewChild("txtbuscar",{static:true}) txtbuscar!:IonSearchbar;
  estilos:any;
  carrito:any=[];
  txtaserbuscado='';
  // nombressuc=['Todas las Sucursales','Cochabamba','','','','','',''];
  nombressuc:any=depositos;
  cliente:any;
  marca="Marca";
  depactual="";
  depcarrito="";
  nombredepactual="";
  urlimages=urlimages;
  vendedores:any[]=[];
  hrefwhats="";
  prodactual=0;
  usractual:any=datos.usuario;
  perPage=datos.config.perpage;
  page=0;
  total=0;
  session=datos.config.session;
  subs1?:Subscription;
  

  @ViewChild("linkwhats") linkwhats:ElementRef | undefined;

  constructor(private consultas:ServiceService,private toast:ToastController,private modal:ModalController,private sheet:ActionSheetController,private router:Router,private fs:Firestore,private auth:Auth,private cargando:LoadingController, private zona:NgZone,private route:ActivatedRoute) { }
 
  ngOnInit() {
    
    this.cliente=datos.cliente;
    const usuarioactual = this.auth.currentUser;
    if(!usuarioactual){
      Preferences.get({key:"cliente"}).then(resp=>{
        if(resp.value){
          const auxcliente=JSON.parse(resp.value);
          signInWithEmailAndPassword(this.auth,auxcliente.email,auxcliente.password).then(resp=>{
            console.log("cliente logueado con datos de Preferences: ",resp);
          });
        }
        else{
          const ahora=Date.now();
          const nuevocliemail="cliente_"+ahora+"@clientesoferton.com";
          const password=ahora;
          createUserWithEmailAndPassword(this.auth,nuevocliemail,password.toString()).then(resp=>{
            console.log("nuevocliente en Auth: ",resp);
            datos.cliente.email=nuevocliemail;
            datos.cliente.password=password.toString();
            Preferences.set({key:"cliente",value:JSON.stringify(datos.cliente)}).then(resp=>{
              console.log("nuevocliente guardado en Preferences: ",resp);
            });
          });

        }
      });
    }
    
    
    this.depactual=this.cliente.deposito;
    this.depcarrito=this.cliente.deposito;
    this.nombredepactual = this.nombressuc.find((undep:any)=>undep.data.dep==this.depactual).text;
    console.log("this.cliente: ",this.cliente);
  }
  ionViewDidEnter(){
    console.log("entra ionViewDidEnter Tienda");
    console.log("usuario en Tienda:", datos.usuario);
    this.usractual=datos.usuario;
   this.obtieneprodstienda();
   this.estilos=document.body.style;
   this.estilos.setProperty("--displayicon","none");
   this.estilos.setProperty("--coloricon","red");
   this.swiperReady();
   this.obtienevendedoresrandom();
  }
  swiperReady(){
    this.swiper=this.swiperRef?.nativeElement.swiper;
    this.swiper?.on('slideChange',(e)=>{
      console.log("cambia slide,activo: ",this.swiper?.activeIndex);
      this.prodactual=e.activeIndex;
      if((this.swiper!.activeIndex +2) % this.perPage == 0 && (this.swiper!.activeIndex + 2)==this.lista.length){
        console.log("pedirá mas prods al server");
          if(this.txtaserbuscado!=''){
            this.consultas.api_obtieneprodstienda(this.cliente.deposito, this.page+1,this.perPage,'',this.txtaserbuscado).subscribe(resp=>{
              console.log("más de la misma marca: ",this.marca);
              this.zona.run(()=>{
                this.lista.push(...resp.lista.data);
                this.swiper?.update();
              });
              
              this.page=resp.lista.current_page;
              this.total=resp.lista.total;
              console.log("lista: ",resp);
            });
          }
          else{
            if(this.marca=="Marca"){
              
              this.obtieneprodstienda();
              
            }
            else{
              if(this.lista.length>0){
                this.consultas.api_obtieneprodstienda(this.cliente.deposito, this.page+1,this.perPage,this.marca,'').subscribe(resp=>{
                console.log("más de la misma marca: ",this.marca);
                this.zona.run(()=>{
                  this.lista.push(...resp.lista.data);
                  this.swiper?.update();
                });
                
                console.log("page * perPage: ",this.page*this.perPage);
                // this.swiper?.slideTo((this.page * this.perPage));
                this.page=resp.lista.current_page;
                this.total=resp.lista.total;
                console.log("lista: ",resp);
              });
              }
              
            }
          }

      }
    });
    this.swiper?.on("slideNextTransitionStart",(e)=>{
      console.log("empieza transicion adelante:",e);
    });
  }
  obtieneprodstienda(){
    this.cliente=datos.cliente;
    this.avisocargando();
    this.consultas.api_obtieneprodstienda(this.cliente.deposito,this.page+1,this.perPage,'','').subscribe(resp=>{
      console.log("lista antes del push: ",this.lista);
      this.zona.run(()=>{
        this.lista.push(...resp.lista.data);
        console.log("lista despues del push: ",this.lista);
        this.swiper?.update();
      });
       
      this.page=resp.lista.current_page;
      this.total=resp.lista.total;
      this.marcas=resp.marcas;
      console.log("lista: ",resp);
      this.cargando.dismiss();
    });
  }
  obtienevendedoresrandom(refrescar=false){
      this.consultas.obtienevendedoresrandom(this.cliente.deposito).subscribe(resp=>{
            this.vendedores=resp;
            console.log("this.vendedores: ",this.vendedores);
      });
    
  }
  cambiafiltro(ev:any){
    console.log("filtro y ev: ",this.filtro,ev.detail.value);
    if(ev.detail.value=="mapa"){
      this.mapa();
    }
  }
  async anadir(unprod:any,e:any){
    console.log("anadir() unprod: ",unprod);
    let yaexiste=this.carrito.find((unitem:any) => unitem.idprod == unprod.idprod);
    console.log("yaexiste: ",yaexiste);
    if(yaexiste == undefined){
      console.log("carrito en anadir: ",this.carrito,parseInt(unprod.deposito),this.cliente.deposito);
      if(this.carrito.length==0 || unprod.deposito==this.depcarrito){
        this.estilos.setProperty("--displayicon","block");
        this.estilos.setProperty("--topicon",e.pageY + "px");
        this.estilos.setProperty("--righticon",(screen.width - e.pageX) + "px");
        setTimeout(() => {
          this.estilos.setProperty("--displayicon","none");
          unprod.cuantos=1;
          unprod.preciofinal=unprod.precioventa;
          unprod.total=unprod.preciofinal * unprod.cuantos;
          this.carrito.push(unprod);
          // tienda.carrito.push(unprod);
          tienda.carrito=this.carrito;
          this.guardaenfirestore();
          datos.qr.idQr=null;
        }, 2000);

        
        const aviso=await this.toast.create({
          message:"Añadido a tu carrito",
          duration:1200,
          mode:"ios",
          cssClass:"cssanadircarrito",
          position:"middle"
        });
        await aviso.present();
      }
      else{
        const aviso=await this.toast.create({
          message:"Tu carrito ya tiene productos de otra sucursal. Por favor elige productos de una misma sucursal ",
          duration:2000,
          mode:"ios",
          cssClass:"cssanadircarrito",
          position:"middle"
        });
        await aviso.present();
      }
    }
    else{
      const aviso=await this.toast.create({
        message:"Este producto YA EXISTE EN TU CARRITO",
        duration:1200,
        mode:"ios",
        cssClass:"cssanadircarrito",
        position:"middle"
      });
      await aviso.present();
    }
  }
  guardaenfirestore(){
    let docRef=doc(this.fs,'carritos/'+this.session);
    this.subs1?.unsubscribe();
    setDoc(docRef,{productos:this.carrito,fechasession:serverTimestamp()}).then(resp=>{
      console.log("tienda.ts se guardó en firestore: ",resp);
        // this.bandera=false;
        // this.recibedefirestore();
      
    });
  }
  async abrecarrito(){
    if(this.carrito.length>0){
      const carro=await this.modal.create({
        component:CarritoPage,
        componentProps:{
          // carrito:this.carrito
        },
        cssClass:"csscarrito"
      });
      await carro.present();
      carro.onDidDismiss().then(datos=>{
        console.log("en abrecarrito() ionDismiss tienda.carrito: ",tienda.carrito);
        this.carrito=tienda.carrito;
        if(datos.data){
          if(datos.data=="pagado"){
            this.carrito=[];
          }
        }
        if(this.carrito.length==0){
          this.depactual=this.cliente.deposito;
          this.depcarrito=this.cliente.deposito;
          this.nombredepactual = this.nombressuc.find((undep:any)=>undep.data.dep==this.depactual).text;
        }
      });
    }
    else{
      const carritovacio=await this.toast.create({
        message:"NO TIENES NADA AÚN EN TU CARRITO",
        duration: 1300,
        position:"middle"
      });
      await carritovacio.present();
    }
    
  }
  buscar(ev:any){
    console.log("txtbuscar y ev: ",this.txtbuscar,ev.target.value,ev);
    this.txtaserbuscado=ev.target.value;
    this.txtbuscar.getInputElement().then(inputx=>{
      inputx.blur();
    });
    this.lista=[];
    this.swiper?.slideTo(0);
    this.page=1;
    this.consultas.api_obtieneprodstienda(this.cliente.deposito,this.page,10,'',ev.target.value).subscribe(resp=>{
      console.log("entra a buscar: ",ev.target.value);
      this.zona.run(()=>{
        this.lista.push(...resp.lista.data);
        this.swiper?.update();
      });
      
      this.page=resp.lista.current_page;
      this.total=resp.lista.total;
      console.log("lista: ",resp);
      // this.txtbuscar.getInputElement().then(inputx=>{
      //   inputx.value="";
      // });
    });
  }
  async eligedep(){
    const elige=await this.sheet.create({
      header:"Elije Sucursal",
      mode:"ios",
      buttons:depositos,
      cssClass:"csseligedep"
    });
    await elige.present();
    elige.onDidDismiss().then(datosx=>{
      if(datosx.data.dep){
        console.log("dep: ",datosx.data.dep);
        datos.cliente.deposito=datosx.data.dep;
        this.cliente=datos.cliente;
        this.depactual=this.cliente.deposito;
        this.nombredepactual = this.nombressuc.find((undep:any)=>undep.data.dep==this.depactual).text;
        this.lista=[];
        this.page=0;
        this.obtieneprodstienda();
        this.txtbuscar.getInputElement().then(inputx=>{
          inputx.value="";
        });
    
      }
      else{
        console.log("noelegiodeposito");
      }
    });
  }
  filtramarca(unamarca:any){
    this.lista=[];
    this.swiper?.slideTo(0);
    this.marca=unamarca.marca;
    this.txtaserbuscado='';
    this.cliente=datos.cliente;
    this.page=0;
    this.consultas.api_obtieneprodstienda(this.cliente.deposito, 1,10,this.marca,'').subscribe(resp=>{
      console.log("entra a filtramarca: ",this.marca);
      this.zona.run(()=>{
        this.lista.push(...resp.lista.data);
        this.swiper?.update();
      });
      
      this.page=resp.lista.current_page;
      this.total=resp.lista.total;
      console.log("lista: ",resp);
    });
    this.txtbuscar.getInputElement().then(inputx=>{
      inputx.value="";
    });
  }
  async avisonada(){
    const avisonada=await this.toast.create({
      message:"NADA hallado para esta búsqueda en la marca elegida",
      duration:1300,
      mode:"ios",
      cssClass:"cssnadahallado",
      position:"middle"
    });
    await avisonada.present();
  }
  async mapa(){
    console.log("depositio para mapa: ",this.cliente.deposito);
    const ubicacion=await this.modal.create({
      component:MapaPage,
      componentProps:{
        deposito:this.cliente.deposito
      },
      cssClass:"csspago"
    });
    await ubicacion.present();
    ubicacion.onDidDismiss().then(resp=>{
      
    });
  }
  eligevendedor(unvendedor:any){
    console.log("unvendedor elegido: ",unvendedor,this.prodactual);
    this.hrefwhats="https://api.whatsapp.com/send?phone=591"+unvendedor.telefono + "&text=Consulta sobre "+this.lista[this.prodactual].idprod + " - " + this.lista[this.prodactual].descripcion;
    setTimeout(() => {
      this.linkwhats?.nativeElement.click();
    }, 500);
  }

  // copiarcod(codprod:string){
  //   navigator.clipboard.writeText(codprod).then(async resp=>{
  //     const aviso=await this.toast.create({
  //       message:"COPIADO",
  //       duration:1500,
  //       position:"middle",
  //       cssClass:"cssalerta1"
  //     });
  //     await aviso.present();
  //   });
  //  }
   onSlideChange(e:any){
    console.log("e: ",e);
   }
   irafacebook(){
      this.hrefwhats=datos.config.facebook;
      setTimeout(() => {
        this.linkwhats?.nativeElement.click();
      }, 500);
   }
   irainstagram(){
    this.hrefwhats=datos.config.instagram;
    setTimeout(() => {
      this.linkwhats?.nativeElement.click();
    }, 500);
  }
  iratiktok(){
    this.hrefwhats=datos.config.tiktok;
    setTimeout(() => {
      this.linkwhats?.nativeElement.click();
    }, 500);
  }
  async compartir(unprod: any) {
    const imageUrl = urlimages + unprod.imagenes; // URL of the image in ion-img
    this.consultas.api_obtieneimagenBase64(unprod.imagenes).subscribe(async resp=>{
      console.log("desde api_obtieneimagenBasee64: ",resp);
      try {
        const fileName = `saved-image-${Date.now()}.jpeg`;
        const savedFile = await Filesystem.writeFile({
          path: fileName,
          data: resp.base64,
          directory: Directory.Cache, // Use Directory.Data if External is not allowed
        });
    
        console.log('Imagen guardada en Directory.Cache:', savedFile.uri);
        try {
          await Share.share({
            title: 'Oferton comparte...',
            text: unprod.idprod + " - " + unprod.descripcion,
            url: savedFile.uri,
            dialogTitle: 'Ofertón comparte',
          });
        } catch (error) {
          console.error('Image sharing failed:', error);
        }
      } catch (error) {
        console.error('Error saving image', error);
        alert('No se pudo guardar imagen en disco');
      }
    });
  }
  async avisocargando(){
    const cargando = await this.cargando.create({
      message:"+ productos...",
      duration:10000,
      mode:"ios"
    });
    cargando.present();
  }
  cancelabusqueda(){
    console.log("cancela busqueda");
    this.obtieneprodstienda();
  }
}

import { Component, Input, OnInit, ViewChild } from '@angular/core';
// import { SocialSharing } from '@awesome-cordova-plugins/social-sharing/ngx';
import {
  AlertController,
  LoadingController,
  ModalController,
  ToastController,
} from '@ionic/angular';
import { ServiceService } from '../servicios/service.service';
import { datos, urlimages, dominio } from '../global';
import { NuevocuponPage } from '../nuevocupon/nuevocupon.page';
import { Directory, Encoding, Filesystem, WriteFileResult } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { Media } from '@capacitor-community/media';

@Component({
  selector: 'app-veimagen',
  templateUrl: './veimagen.page.html',
  styleUrls: ['./veimagen.page.scss'],
})
export class VeimagenPage implements OnInit {
  @ViewChild('link') link: HTMLInputElement | undefined;
  @Input() unprod: any;
  @Input() mitienda:any;
  tiempo = '0';
  cliente = '';
  celular = '';
  comentarios = '';
  cupongenerado = '';
  descuento = 0;
  fotomarco = '';
  urlimages = urlimages;
  linkcorto="";
  linklargo="";
  linkcortomascupon="";
  constructor(
    private modalCtrl: ModalController,
    // private socialSharing: SocialSharing,
    private consultas: ServiceService,
    private toast: ToastController,
    private modal2: ModalController,
    private loading: LoadingController,
    private alerta:AlertController
  ) {}
  ngOnInit() {
    console.log('verimagen: ', this.unprod);
    console.log('usr: ', datos.usuario);
    this.fotomarco = urlimages + this.unprod.imagenes;
    if(this.mitienda){
      console.log("llega a mitienda: ",this.mitienda);
    }
    else{
      console.log("no llega nada a mitienda: ",this.mitienda);
    }
  }
  ionViewDidEnter() {
    // this.link.value="cocacola";
    const encriptado = window.btoa(
      JSON.stringify({ id: this.unprod.id, vendedor: datos.usuario.id, cupon: '' })
    );
    if(this.mitienda){
      this.linklargo = dominio + 'v/x/'+datos.usuario.id+'/' + encriptado;
    }
    else{
      this.linklargo = dominio + 'tiendaunprod/' + encriptado;
    }
    // this.linkcorto="AAAAAAAA";
    
  }
  apiacortalink(){
    this.consultas.api_acortalink(this.linklargo).subscribe((acortado) => {
      console.log("acortado: ",acortado);
      this.linkcorto=acortado.short;
    });
  }
  cierra() {
    this.modalCtrl.dismiss('no');
  }
  // pide() {
  //   this.modalCtrl.dismiss(this.unprod);
  // }
  async compartir(fotomarco: any, unprod: any) {
    const imageUrl = this.fotomarco; // URL of the image in ion-img
    this.consultas.api_obtieneimagenBase64(this.unprod.imagenes).subscribe(async resp=>{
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
            text: this.unprod.descripcion +" -> "+ this.linkcorto,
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
  copiarprecio(unprod:any){
      this.link?.focus;
      this.link?.select;
      navigator.clipboard.writeText(unprod.precioventa).then(async (resp) => {
        console.log('copiado al clipboard', resp);
        this.avisar('PRECIO COPIADO');
      });
  }
  copiardesc(unprod:any){
    this.link?.focus;
    this.link?.select;
    navigator.clipboard.writeText(unprod.descripcion).then(async (resp) => {
      console.log('copiado al clipboard', resp);
      this.avisar('DESCRIPCION COPIADA');
    });
  }
  copiarlink(link: any) {
      this.link?.focus;
      this.link?.select;
      navigator.clipboard.writeText(link).then(async (resp) => {
        console.log('copiado al clipboard', resp);
        this.avisar('Link COPIADO');
      });
  }
  copiarlinknormal(){
      this.link?.focus;
      this.link?.select;
      navigator.clipboard.writeText(this.linklargo).then(async (resp) => {
        console.log('copiado al clipboard', resp);
        this.avisar('Link normal COPIADO');
      });
  }
  async cupon() {
    const generacupon = await this.modal2.create({
      component: NuevocuponPage,
      componentProps: {
        unprod: this.unprod,
      },
      cssClass: 'csscupon',
      backdropDismiss: false,
      initialBreakpoint: 0,
      backdropBreakpoint: 0.75,
      handleBehavior: 'cycle',
      // showBackdrop:false
    });
    await generacupon.present();
    generacupon.onDidDismiss().then(async (cupon) => {
      if (cupon.data) {
        console.log(
          'enviará: ',
          cupon.data.descuento,
          this.unprod.id,
          datos.usuario.id,
          cupon.data.tipo,
          cupon.data.duracion
        );
        this.consultas
          .registracupon(
            cupon.data.descuento,
            this.unprod.id,
            datos.usuario.id,
            cupon.data.tipo,
            cupon.data.duracion
          )
          .subscribe(async (resp) => {
            console.log('resp: ', resp);
            if (resp == 'noregistrado') {
              this.avisar('No se generó Cupón, intenta nuevamente');
            } 
            else {
              this.cupongenerado = resp;
              const encriptado = window.btoa(
                JSON.stringify({
                  id: this.unprod.id,
                  vendedor: datos.usuario.id,
                  cupon: this.cupongenerado,
                })
              );
              const linkmascupon = dominio + 'tiendaunprod/' + encriptado;
              this.consultas.api_acortalink(linkmascupon).subscribe((acortado) => {
                console.log("acortado: ",acortado);
                this.linkcortomascupon=acortado.short;
                
              });
            }
          });
        console.log(cupon);
      }
    });
  }
  copiarlinkcuponcorto(){
    this.link?.focus;
    this.link?.select;
    navigator.clipboard.writeText(this.linkcortomascupon).then(async (resp) => {
      console.log('linkmascupon copiado al clipboard', resp);
      this.avisar('Link + cupón COPIADO');
    });
  }
  async creandocupon() {
    const creando = await this.loading.create({
      message: 'Creando cupon...',
    });
    await creando.present();
  }
  copiarcupon(unprod: any) {
    
    
    
    // navigator.clipboard.writeText(this.cupongenerado).then(async resp=>{
    //   const aviso=await this.toast.create({
    //     message:"Cupón copiado",
    //     duration:1500,
    //     position:"middle"
    //   });
    //   await aviso.present();
    // });
  }
  async avisar(msg:string){
    const aviso = await this.toast.create({
      message: msg,
      duration: 1500,
      position: 'middle',
    });
    await aviso.present();
  }
  marketplace(){
    this.consultas.api_textomarketplace(datos.usuario.telefono,this.linkcorto).subscribe(resp=>{
      console.log("marketplace: ",resp);
      this.link?.focus;
      this.link?.select;
      navigator.clipboard.writeText(resp).then(async (market) => {
        console.log('copiado al clipboard', market);
        this.avisar('Para MARKETPLACE COPIADO');
      });
    });
  }
  async anadiramitienda(){
    const alertar=await this.alerta.create({
      message:"Añadir a tu tienda?",
      buttons:[
        {
          text:"No",
          role:"cancel"
        },
        {
          text:"Si",
          handler:()=>{
            this.consultas.anadiramitienda(datos.usuario.id,this.unprod.id).subscribe(resp=>{
              console.log("resp: ",resp);
              if(resp=="registrado"){ this.avisar("Añadido a tu TIENDA");}
              else{ this.avisar("NO se añadió");}
            });
          }
        }
      ],
      mode:"ios"
    });
    alertar.present();
  }

  ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  async guardaimagen() {
    let { albums } = await Media.getAlbums();
    let albumoferton = undefined;
    let albumsPath = (await Media.getAlbumsPath()).path
        albumoferton = albums.find(a => a.name === "Oferton" && a.identifier.startsWith(albumsPath));
        console.log("albumoferton existente?: ",albumoferton);

    if (!albumoferton) {
      await Media.createAlbum({ name: 'Oferton' }).then(resp=>{
        console.log("Media.createAlbum resp: ",resp);
      });
       let  { albums } = await Media.getAlbums();
       let  albumsPath = (await Media.getAlbumsPath()).path
        albumoferton = albums.find(a => a.name === "Oferton" && a.identifier.startsWith(albumsPath));
        console.log("albumoferton creado: ",albumoferton);
      Media.savePhoto({path:this.fotomarco,albumIdentifier:albumoferton?.identifier}).then(resp=>{
        console.log("imagen guardada con savePhoto?: ",resp);
        this.avisar("GUARDADO en tu Galería de Fotos");
      });
    }
    else{
      Media.savePhoto({path:this.fotomarco,albumIdentifier:albumoferton?.identifier}).then(resp=>{
        console.log("imagen guardada con savePhoto?: ",resp);
        this.avisar("GUARDADO en tu Galería de Fotos");
      });
    }
    // console.log("entrará a consutas.api_obtieneimagenBase64,albumfoerton: ",albumoferton);
    // this.consultas.api_obtieneimagenBase64(this.unprod.imagenes).subscribe(async resp=>{
    //   console.log("desde api_obtieneimagenBasee64: ",resp);
    //   try {
    //     const fileName = `saved-image-${Date.now()}.jpeg`;
    //     const savedFile = await Filesystem.writeFile({
    //       path: fileName,
    //       data: resp.base64,
    //       directory: Directory.Documents, // Use Directory.Data if External is not allowed
    //     });
    
    //     console.log('Image saved to:', savedFile.uri);
    //     this.avisar("Guardado en DOCUMENTS");
        
    //     Media.savePhoto({path:this.fotomarco,albumIdentifier:albumoferton?.identifier}).then(resp=>{
    //       console.log("imagen guardada con savePhoto?: ",resp);
    //     });
    //   } catch (error) {
    //     console.error('Error saving image', error);
    //     alert('No guardado en disco');
    //   }
    // });
  }

  
}

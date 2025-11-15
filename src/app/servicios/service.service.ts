import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders } from "@angular/common/http";
import { urlserver } from '../global';
import { ModalController, ToastController } from '@ionic/angular';
import { VentananotificacionPage } from '../ventananotificacion/ventananotificacion.page';
import { Directory, Filesystem } from '@capacitor/filesystem';
export interface Marca{
  id?:string;
  marca:string;
  fecha:any;
};
@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  url=urlserver;
  params:any;
  api="https://ferreteriaoferton.com/api/";
  api2="http://localhost:8000/api/";
  apin9="https://n9.cl/en/api/short";
  httpOptions = {
    headers: new HttpHeaders({
       'Accept': 'application/json ',
       'Content-Type': 'application/json',
       'responseType': 'text',
       'Authorization': 'Basic '+ window.btoa("adminxxl:OfertonXXL")
    })
  };

  constructor(private http:HttpClient,private toast:ToastController,private modalx:ModalController
    // private firestore:Firestore,
    // private storage:Storage
    ) {


      
     }
  // fire_obtienemarcas():Observable<Marca[]>{
  //   const resp=collection(this.firestore,'misdatos');
  //   return collectionData(resp,{idField:'id'}) as Observable<Marca[]>;
  // }
  // fire_obtieneunamarca(id):Observable<Marca>{
  //   const resp=doc(this.firestore,"misdatos/"+id);
  //   return docData(resp,{idField:'id'}) as Observable<Marca>;
  // }
  // fire_registramarca(marca:Marca){
  //   const resp=collection(this.firestore,'misdatos');
  //   return addDoc(resp,marca);
  // }
  // fire_borramarca(marca:Marca){
  //   const resp= doc(this.firestore,'misdatos/'+marca.id);
  //   return deleteDoc(resp);
  // }
  // fire_actualizamarca(marca:Marca){
  //   const resp=doc(this.firestore,'misdatos/'+marca.id);
  //   return updateDoc(resp,{marca:marca.marca,fecha:marca.fecha});
  // }
  // async fire_subearchivo(foto:Photo,idmarca){
  //   const destino="imagenes/"+idmarca+"/foto.jpg";
  //   const donde=ref(this.storage,destino);
  //   try {
  //     await uploadString(donde,foto.base64String,'base64');
  //     const urlimgsubida=await getDownloadURL(donde);
  //     console.log("subido a: ",urlimgsubida);
  //     return urlimgsubida;
  //   } catch (error) {
  //     return null;
  //   }
  // }
  obtieneusuario(login: string,password: string){
    this.params=new FormData();
    this.params.append("consulta","obtieneusuario");
    this.params.append("login",login);
    this.params.append("password",password);
    return this.http.post<any>(this.url,this.params);
  }
  obtienedepositos(){
    this.params=new FormData();
    this.params.append("consulta","obtienedepositos");
    return this.http.post<any>(this.url,this.params);
  }
  obtieneproductos(deposito: string,texto: string){
    
    this.params=new FormData();
    this.params.append("consulta","obtieneproductos");
    this.params.append("deposito",deposito);
    this.params.append("texto",texto);

    return this.http.post<any>(this.url,this.params);
  }
  obtieneproductosconosinfoto(deposito: string,texto: string){
    
    this.params=new FormData();
    this.params.append("consulta","obtieneproductosconosinfoto");
    this.params.append("deposito",deposito);
    this.params.append("texto",texto);

    return this.http.post<any>(this.url,this.params);
  }
  obtienecomisionesporcobrar(idusr: string){
    this.params=new FormData();
    this.params.append("consulta","obtienecomisionesporcobrar");
    this.params.append("idusr",idusr);
      return this.http.post<any>(this.url,this.params);
  }
  obtienecomisionescobradas(idusr: string){
    this.params=new FormData();
    this.params.append("consulta","obtienecomisionescobradas");
    this.params.append("idusr",idusr);
      return this.http.post<any>(this.url,this.params);
  }
  obtieneventassinvendedor(){
    this.params=new FormData();
    this.params.append("consulta","obtieneventassinvendedor");
      return this.http.post<any>(this.url,this.params);
  }
  listacarpeta(){
    this.params=new FormData();
    this.params.append("consulta","listacarpeta");
      return this.http.post<any>(this.url,this.params);
  }
  buscaenotrosdep(idprod: string){
    this.params=new FormData();
    this.params.append("consulta","buscaenotrosdep");
    this.params.append("idprod",idprod);
      return this.http.post<any>(this.url,this.params);
  }
  registrapreventa(unprod: any,vendedor: string,tiempo: string,cliente: string,celular: string,comentarios: string){
    this.params=new FormData();
    this.params.append("consulta","registrapreventa");
    this.params.append("unprod",JSON.stringify(unprod));
    this.params.append("vendedor",vendedor);
    this.params.append("tiempo",tiempo);
    this.params.append("cliente",cliente);
    this.params.append("celular",celular);
    this.params.append("comentarios",comentarios);
    return this.http.post<any>(this.url,this.params);
  }
  async alerta1(msg: any,tiempo?: number,boton?: any){
    const alerta1=await this.toast.create({
      header:msg,
      position:'middle',
      cssClass:"cssalerta1"
    });
    if(tiempo){
      alerta1.duration=tiempo;
    }
    if(boton){
      alerta1.buttons=[
        {
          text:boton,
          role:"cancel"
        }
      ]
    }
    await alerta1.present();
  }
  obtienereservas(vendedor: string){
    this.params=new FormData();
    this.params.append("consulta","obtienereservas");
    this.params.append("vendedor",vendedor);
      return this.http.post<any>(this.url,this.params);
  }
  eliminareserva(idres: string){
    this.params=new FormData();
    this.params.append("consulta","eliminareserva");
    this.params.append("idres",idres);
      return this.http.post<any>(this.url,this.params);
  }
  obtieneclientes(vendedor: string){
    this.params=new FormData();
    this.params.append("consulta","obtieneclientes");
    this.params.append("vendedor",vendedor);
      return this.http.post<any>(this.url,this.params);
  }
  obtienemarcas(){
    this.params=new FormData();
    this.params.append("consulta","obtienemarcas");
      return this.http.post<any>(this.url,this.params);
  }
  obtienelistaunamarca(marca: string,deposito:string){
    this.params=new FormData();
    this.params.append("consulta","obtienelistaunamarca");
    this.params.append("marca",marca);
    this.params.append("deposito",deposito);
      return this.http.post<any>(this.url,this.params);
  }
  obtienetopcomisionimg(deposito:string){
    this.params=new FormData();
    this.params.append("consulta","obtienetopcomisionimg");
    this.params.append("deposito",deposito);
      return this.http.post<any>(this.url,this.params);
  }
  obtienetopcomisionsinimg(deposito:string){
    this.params=new FormData();
    this.params.append("consulta","obtienetopcomisionsinimg");
    this.params.append("deposito",deposito);
      return this.http.post<any>(this.url,this.params);
  }
  registrarventa(datosventa: any){
    this.params=new FormData();
    this.params.append("consulta","registrarventa");
    this.params.append("datosventa",JSON.stringify(datosventa));
      return this.http.post<any>(this.url,this.params);
  }
  buscarvendedores(textov: any){
    this.params=new FormData();
    this.params.append("consulta","buscarvendedores");
    this.params.append("textov",textov);
      return this.http.post<any>(this.url,this.params);
  }
  buscarclientes(textov: any){
    this.params=new FormData();
    this.params.append("consulta","buscarclientes");
    this.params.append("textov",textov);
      return this.http.post<any>(this.url,this.params);
  }
  listaimagenes(){
    this.params=new FormData();
    this.params.append("consulta","listaimagenes");
      return this.http.post<any>(this.url,this.params);
  }
  registrarimagen(idprod: string,imagen: string){
    this.params=new FormData();
    this.params.append("consulta","registrarimagen");
    this.params.append("idprod",idprod);
    this.params.append("imagen",imagen);
    this.params.append("clave","soyeditor");
      return this.http.post<any>(this.url,this.params);
  }
  subir(archivo: { rawFile: Blob; name: string | undefined; }){
    this.params=new FormData();
    this.params.append("consulta","subeimagen");
    this.params.append("clave","soyeditor");
    this.params.append("file",archivo.rawFile,archivo.name);
    return this.http.post<any>(this.url,this.params);
  }
  guardanuevocliente(nombre: string,telefono: string,nit: string){
    this.params=new FormData();
    this.params.append("consulta","guardanuevocliente");
    this.params.append("nombre",nombre);
    this.params.append("telefono",telefono);
    this.params.append("nit",nit);
      return this.http.post<any>(this.url,this.params);
  }
  actualizacliente(nombre: string,telefono: string,nit: string,idcli: string){
    this.params=new FormData();
    this.params.append("consulta","actualizacliente");
    this.params.append("nombre",nombre);
    this.params.append("telefono",telefono);
    this.params.append("nit",nit);
    this.params.append("idcli",idcli);
      return this.http.post<any>(this.url,this.params);
  }
  registracobro(idcliente: string,idusr: string,pago: string,formapago: string,comentario: string){
    this.params=new FormData();
    this.params.append("consulta","registracobro");
    this.params.append("idcliente",idcliente);
    this.params.append("idusr",idusr);
    this.params.append("pago",pago);
    this.params.append("formapago",formapago);
    this.params.append("comentario",comentario);
      return this.http.post<any>(this.url,this.params);
  }
  kardexcliente(idcliente: string){
    this.params=new FormData();
    this.params.append("consulta","kardexcliente");
    this.params.append("idcliente",idcliente);
      return this.http.post<any>(this.url,this.params);
  }
  obtieneventadetalle(id: string){
    this.params=new FormData();
    this.params.append("consulta","obtieneventadetalle");
    this.params.append("id",id);
      return this.http.post<any>(this.url,this.params);
  }
  obtieneunpago(id: string){
    this.params=new FormData();
    this.params.append("consulta","obtieneunpago");
    this.params.append("id",id);
      return this.http.post<any>(this.url,this.params);
  }
  registracupon(descuento: string,producto: string,vendedor: string,tipo: string,duracion: string){
    this.params=new FormData();
    this.params.append("consulta","registracupon");
    // this.params.append("cupon",cupon);
    this.params.append("descuento",descuento);
    this.params.append("producto",producto);
    this.params.append("vendedor",vendedor);
    this.params.append("tipo",tipo);
    this.params.append("duracion",duracion);
    return this.http.post<any>(this.url,this.params);
  }
  obtienecupones(idvendedor:string){
    this.params=new FormData();
    this.params.append("consulta","obtienecupones");
    this.params.append("idvendedor",idvendedor);
      return this.http.post<any>(this.url,this.params);

  }
  eliminacupon(id:string){
    this.params=new FormData();
    this.params.append("consulta","eliminacupon");
    this.params.append("id",id);
      return this.http.post<any>(this.url,this.params);

  }
  obtieneprodstienda(deposito:number){
    this.params=new FormData();
    this.params.append("consulta","obtieneprodstienda");
    this.params.append("deposito",deposito);
      return this.http.post<any>(this.url,this.params);

  }
  buscaprodstienda(txtbuscar:string,deposito:number,marca:string){
    this.params=new FormData();
    this.params.append("consulta","buscaprodstienda");
    this.params.append("txtbuscar",txtbuscar);
    this.params.append("deposito",deposito);
    this.params.append("marca",marca);
      return this.http.post<any>(this.url,this.params);
  }
  verificacupon(cupon:string){
    this.params=new FormData();
    this.params.append("consulta","verificacupon");
    this.params.append("cupon",cupon);
      return this.http.post<any>(this.url,this.params);

  }
  guardatiendapreventa(datos:any){
    this.params=new FormData();
    this.params.append("consulta","guardatiendapreventa");
    this.params.append("datos",JSON.stringify(datos));
      return this.http.post<any>(this.url,this.params);

  }
  obtieneconfig(){
    this.params=new FormData();
    this.params.append("consulta","obtieneconfig");
      return this.http.post<any>(this.url,this.params);
  }
  buscamarcatienda(deposito:string,marca:string){
    this.params=new FormData();
    this.params.append("consulta","buscamarcatienda");
    this.params.append("marca",marca);
    this.params.append("deposito",deposito);
      return this.http.post<any>(this.url,this.params);

  }
  obtienemiscompras(celular:string){
    this.params=new FormData();
    this.params.append("consulta","obtienemiscompras");
    this.params.append("celular",JSON.stringify(celular));
      return this.http.post<any>(this.url,this.params);

  }
  obtieneundeposito(deposito:number){
    this.params=new FormData();
    this.params.append("consulta","obtieneundeposito");
    this.params.append("deposito",deposito);
      return this.http.post<any>(this.url,this.params);

  }
  obtienesaludo(){
    // this.params=new FormData();
    return this.http.post<any>(this.api2+"saludo",null);
  }
  obtieneqr(carrito:any){
      return this.http.post<any>(this.api+'obtieneqr',carrito);
  }
  comprobarpago(datos:any){
      return this.http.post<any>(this.api+'verificapagoqr',datos);
  }
  obtienevendedoresrandom(deposito:number){
    this.params=new FormData();
    this.params.append("consulta","obtienevendedoresrandom");
    this.params.append("deposito",deposito);
      return this.http.post<any>(this.url,this.params);

  }
  anadiramitienda(idvendedor:string,idprod:string){
    this.params=new FormData();
    this.params.append("consulta","anadiramitienda");
    this.params.append("idvendedor",idvendedor);
    this.params.append("idprod",idprod);
      return this.http.post<any>(this.url,this.params);
  }
  borrardemitienda(idvendedor:string,idprod:string){
    this.params=new FormData();
    this.params.append("consulta","borrardemitienda");
    this.params.append("idvendedor",idvendedor);
    this.params.append("idprod",idprod);
      return this.http.post<any>(this.url,this.params);
  }
  obtieneprodsmitienda(id:string){
    this.params=new FormData();
    this.params.append("consulta","obtieneprodsmitienda");
    this.params.append("id",id);
      return this.http.post<any>(this.url,this.params);

  }
  guardaordenprodmitienda(id:string,orden:string){
    this.params=new FormData();
    this.params.append("consulta","guardaordenprodmitienda");
    this.params.append("id",id);
    this.params.append("orden",orden);
      return this.http.post<any>(this.url,this.params);
  }
  actualizaperfil(formulario:any){
    this.params=new FormData();
    this.params.append("consulta","actualizaperfil");
    this.params.append("formulario",JSON.stringify(formulario.value));
      return this.http.post<any>(this.url,this.params);
  }

  async abreventananotificacion(listanotificaciones:any){
    const notif= await this.modalx.create({
      component:VentananotificacionPage,
      mode:"ios",
      cssClass:"cssInfo",
      componentProps:{
        listanotificaciones:listanotificaciones,
      }
    });
    notif.present();
  }

  async descargafotourl(url:string){
    return await Filesystem.downloadFile({
      url:url,
      responseType:'blob' as 'json',
      path:Directory.Cache
    });
    
  }

  api_registravendedor(formulario:any){
    
    return this.http.post<any>(this.api+'registravendedor',JSON.stringify(formulario.value),this.httpOptions);
  }
  api_actualizaperfilvendedor(formulario:any){
    console.log("enviará a laravel: ",formulario.value);
    return this.http.post<any>(this.api+'actualizaperfilvendedor',JSON.stringify(formulario.value),this.httpOptions);
  }
  api_obtieneunvededor(id:string){
    this.params=new FormData();
    this.params.append("id",id);
    return this.http.post<any>(this.api+'obtieneunvendedor',this.params,this.httpOptions);
  }
  api_obtieneunvededorcorreo(email:any){
    console.log("email en servicio:",email);
    this.params=new FormData();
    this.params.append("email",email);
    return this.http.post<any>(this.api+'obtieneunvendedorcorreo',this.params);
  }
  api_actualizatimestampusr(id:string){
    this.params=new FormData();
    this.params.append("id",id);
    return this.http.post<any>(this.api + "actualizatimestampusr",this.params);
  }
  api_acortalink(link:string){
    this.params=new FormData();
    this.params.append("link",link);
    return this.http.post<any>(this.api + "linkcorto",this.params);
  }
  api_textomarketplace(celular:string,linkcorto:string){
    this.params=new FormData();
    this.params.append("celular",celular);
    this.params.append("linkcorto",linkcorto);
    return this.http.post<any>(this.api+'textomarketplace',this.params);
  }
  api_obtieneimagenBase64(nombrearch:string){
    this.params=new FormData();
    this.params.append("nombrearch",nombrearch);
    return this.http.post<any>(this.api+'obtieneimagenBase64',this.params);
  }
  api_obtieneprodstienda(deposito:string,page:number,perPage:number,marca?:string,txtbuscar?:string){
    this.params=new FormData();
    this.params.append("deposito",deposito);
    this.params.append("page",page);
    this.params.append("perPage",perPage);
    if(marca!=''){
      this.params.append("marca",marca);
    }
    if(txtbuscar!=''){
      this.params.append("txtbuscar",txtbuscar);
    }
    return this.http.post<any>(this.api+'obtieneprodstienda',this.params);
  }
  api_avisoalertaradmins(title:string,body:string){
    this.params=new FormData();
    this.params.append("title",title);
    this.params.append("body",body);
    return this.http.post<any>(this.api+'avisoalertaradmins',this.params,this.httpOptions);
  }
}

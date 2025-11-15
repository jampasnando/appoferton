export  var urlserver="https://ferreteriaoferton.com/public/serverferreteria/consultasA.php";
export var urlimages="https://ferreteriaoferton.com/public/images/";
export var urlimagenes="https://ferreteriaoferton.com/public/imagenes/";
export var dominio="https://ferreteriaoferton.com/";
export var dominiopublic="https://ferreteriaoferton.com/public/";
// export var depositos=[{text:"Santa Cruz",data:{dep:2}},{text:"La Paz",data:{dep:4}},{text:"Oruro",data:{dep:3}}];
export var depositos:any=[];
// export  var urlserver="https://oferton.work/public/serverferreteria/consultas.php";
// export var urlimages="https://oferton.work/public/images/";
// export var urlimagenes="https://oferton.work/public/imagenes/";
// export var dominio="https://oferton.work/";
// export var dominiopublic="https://oferton.work/public/";
// export var depositos=[{text:"Cochabamba",data:{dep:1}}];
export var datos={
    usuario:{id:'',ciudad:'',rol:'',nombre:'',telefono:'',token:'',email:'',password:''},
    cliente:{deposito:'',nombre:'',telefono:'',nit:'',email:'',password:''},
    config:{nombrewhatsapp:'',whatsapp:'',facebook:'',instagram:'',tiktok:'',session:'',perpage:0},
    qr:{idQr:null,imagenqr:""},
    fcmtoken:''
};
export var imagenesserver={
    listai:[]
}
export var tienda={
    carrito:<any>[]
};
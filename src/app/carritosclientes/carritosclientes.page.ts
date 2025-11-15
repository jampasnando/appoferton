import { Component, OnInit } from '@angular/core';
import {
  collection,
  deleteDoc,
  doc,
  Firestore,
  getDocs,
  getDocsFromServer,
  onSnapshot,
  query,
  where,
} from '@angular/fire/firestore';
import { ModalController } from '@ionic/angular';
import { CarritouncliPage } from '../carritouncli/carritouncli.page';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-carritosclientes',
  templateUrl: './carritosclientes.page.html',
  styleUrls: ['./carritosclientes.page.scss'],
})
export class CarritosclientesPage implements OnInit {
  listacarritos: any = [];
  ev?: Event;
  unsubscribe1:any;
  constructor(private fs: Firestore, private modalcarrito: ModalController) {}

  ngOnInit() {
    console.log('init carritosclientes');
    this.cargalistacarritos(this.ev);
  }
  cargalistacarritos(event?: any) {
    if (event) {
      console.log('event: ', event);
      setTimeout(() => {
        // Any calls to load data go here
        event.target.complete();
      }, 1500);
    }

    const today = new Date();
    const startOfToday = new Date(today.setHours(0, 0, 0, 0));
    const endOfToday = new Date(today.setHours(23, 59, 59, 999));
    const colRef = collection(this.fs, 'carritos');
    const todayQuery = query(
      colRef,
      where('fechasession', '>=', startOfToday),
      where('fechasession', '<=', endOfToday)
    );
    this.unsubscribe1 = onSnapshot(todayQuery, (snapshot) => {
      this.listacarritos = [];
      snapshot.forEach((doc) => {
        const fechaTimestamp = doc.data()['fechasession']; // Assuming `fecha` is a Firestore Timestamp
        const fechaDate = fechaTimestamp.toDate();
        const formattedDate = fechaDate.toLocaleString('es-ES', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: 'numeric',
          minute: 'numeric',
          second: 'numeric',
        });

        this.listacarritos.push({
          ...doc.data(),
          docid: doc.id,
          fecha: formattedDate,
        });
      });

      // Now `updatedDocuments` contains the latest list of documents that match the query
      console.log('lista actualizada:', this.listacarritos);
    });
  }
  async abrecarrito(uncarrito: any) {
    this.unsubscribe1();
    const carritocli = await this.modalcarrito.create({
      component: CarritouncliPage,
      componentProps: {
        uncarrito: uncarrito,
      },
      cssClass: 'cssmodalfoto',
    });
    carritocli.present();
    carritocli.onDidDismiss().then(datos=>{
      this.cargalistacarritos();
    });
  }

  borrarcarritospasados() {
    const today = new Date();
    const startOfToday = new Date(today.setHours(0, 0, 0, 0));

    // Reference to the collection
    const colRef = collection(this.fs, 'carritos');

    // Query for documents with `fecha` less than the start of today
    const oldDocumentsQuery = query(colRef, where('fechasession', '<', startOfToday));

    // Fetch and delete each document
    getDocs(oldDocumentsQuery)
      .then((snapshot) => {
        snapshot.forEach(async (docSnapshot) => {
          // Delete each document
          await deleteDoc(doc(this.fs, 'carritos', docSnapshot.id));
          console.log(`Deleted document with ID: ${docSnapshot.id}`);
        });
      })
      .catch((error) => {
        console.error('Error deleting documents: ', error);
      });
  }
  ionViewDidLeave(){
    console.log("unsubscribe1 de lista de docs");
    this.unsubscribe1();
  }
}

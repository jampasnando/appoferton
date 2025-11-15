import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-deeplink',
  templateUrl: './deeplink.page.html',
  styleUrls: ['./deeplink.page.scss'],
})
export class DeeplinkPage implements OnInit {
  id:any;
  constructor(private router:Router,private route:ActivatedRoute) { }

  ngOnInit() {
    
    console.log("init deeplink.");
   
  }
  async ionViewDidEnter(){
    this.id=  await this.route.snapshot.paramMap.get("id");
    console.log("llegó id: ",this.id);
  }
}

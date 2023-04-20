import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollCustomEvent, IonicModule, LoadingController, ToastController } from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router';
import { Http } from '@capacitor-community/http';

@Component({
  selector: 'app-nouveau',
  templateUrl: './nouveau.page.html',
  styleUrls: ['./nouveau.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class NouveauPage implements OnInit {
  mydata:any[]=[];
  enretard:any[]=[];
  intime:any[]=[];
  addtime:any[]=[];
  
  constructor(public loadingCtrl : LoadingController,private toastController: ToastController,private _router: Router) { }
  details(id:any)
  {
    this._router.navigateByUrl(`/details/${id}`);
  }
  changeStatut(statut:any,id:any)
  {
    const options = {
      url: 'https://allocomoresto.fr/apirest/produits/'+id,
      headers: { 'Content-Type': 'application/json','Access-Control-Allow-Origin':'*'},
      data: { stat: statut },
    };
    Http.put(options).then(data=>{
      console.log(data)
      this.statutToast(data.data.status_message)
    })
    this.enretard=[];
    this.intime=[];
    this.addtime=[];
  }
  async statutToast(text:string) {
    const toast = await this.toastController.create({
      message: text,
      duration: 1500,
      position: 'top'
    });
    
    this. refresh()
    await toast.present();
  }
  refresh(): void {
    // window.location.reload()
    this.loadingCtrl.create({ message: 'Loading....'  }).then((loading) => {   
        loading.present();
        {
      } 
      this.initData()
       setTimeout(() => {   
         loading.dismiss();  
       }, 2000 );   
      });
	}
  initData()
  {
    type data = {
      Id: number;
      qty: number;
      pId: number;
      pName:string;
      Total:number;
      Status:string;
      Level:string;
      Printer:string;
      Menu:string;
      MenuLevel:string;
    };
    const opt:any = {
      url: 'https://allocomoresto.fr/apirest/produits',
      headers: { 'Content-Type': 'application/json','Access-Control-Allow-Origin':'*'}
    }
    const data=Http.get(opt).then(data=>{
      // console.log(data.data)
      data.data.map((element:any) =>{
        element.order=JSON.parse(element.order) as data[]
        if(element.type=='takeoff'){
          element.type="Recuperer"
        }
        if(element.type=='delivery'){
          element.type="Livrer"
        }
        if(element.type=='inside'){
          element.type="Consommer sur place"
        }
        if(element.statut=='done'){
          element.statut="Fini"

        }
        if(element.statut=='new'){
          this.urgence(element)
          element.statut="Nouveau"
          // this.mydata.push(element)
        }
        // this.mydata.push(element)
      })
      console.log(this.enretard)
    })
  }
  urgence(element:any)
  {
    // if()
    var today = new Date();
    var pickup= new Date(element.pickup);
    console.log(today)
    console.log("element date:"+pickup)
    let dans=(pickup.getTime()-today.getTime())/(1000*60);
    if(dans<15)
    {
      this.enretard.push(element)
    }
    if(dans<=15.9 && dans>=15)
    {
      this.intime.push(element)
    }
    if(dans>15.9)
    {
      this.addtime.push(element)
    }
     console.log(dans)
  }
  ngOnInit() {
    // setInterval(() =>{
    //   // this.initData()
    // },1000)
    this.initData()
    
  }
}

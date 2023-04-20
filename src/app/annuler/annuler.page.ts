import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollCustomEvent, IonicModule, LoadingController, ToastController } from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router';
import { Http } from '@capacitor-community/http';

@Component({
  selector: 'app-annuler',
  templateUrl: './annuler.page.html',
  styleUrls: ['./annuler.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AnnulerPage implements OnInit {

  mydata:any[]=[];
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
        console.log(element)
        if(element.type=='takeoff'){
          element.type="Recuperer"
        }
        if(element.type=='delivery'){
          element.type="Livrer"
        }
        if(element.type=='inside'){
          element.type="Consommer sur place"
        }
        if(element.statut=='canceled'){
          element.statut="Fini"
          this.mydata.push(element)
          
          
        }
        // this.mydata.push(element)
      })
      // console.log(this.mydata)

    })
  }

  ngOnInit() {
    this.initData()
  }

}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollCustomEvent, IonicModule, LoadingController, ToastController } from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router';
import { Http } from '@capacitor-community/http';

@Component({
  selector: 'app-fini',
  templateUrl: './fini.page.html',
  styleUrls: ['./fini.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class FiniPage implements OnInit {
  datacomp:any[]=[];
  mydata:any[]=[];
  isloading:boolean=false;
  constructor(public loadingCtrl : LoadingController,private toastController: ToastController,private _router: Router) { }
  details(id:any)
  {
    this._router.navigateByUrl(`home/details/${id}`);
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
  isset(data1:any,data2:any)
   {
    for(let i=0;i<data1.length;i++)
    {
      if(JSON.stringify(data1[i])==JSON.stringify(data2))
      {
        return true;
      }
    }
    return false;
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
        if(element.statut=='done'){
          element.statut="Fini"
          this.mydata.push(element)
          
        }
        // this.mydata.push(element)
      })
      // console.log(this.mydata)
      // this.mydata=data.data

    })
  }

  ngOnInit() {
    this.initData()
    const opt:any = {
      url: 'https://allocomoresto.fr/apirest/produits',
      headers: { 'Content-Type': 'application/json','Access-Control-Allow-Origin':'*'}
    };

    const data=Http.get(opt).then(data=>{
      this.datacomp=data.data;
    })
    setInterval(() =>{
      const data=Http.get(opt).then(data=>{
      data.data.map((element:any) =>{
        if(this.isset(this.datacomp,element)==false)
        {
          this.isloading=true;
        }
      });
      this.datacomp=data.data;
      if(this.isloading)
      {
        this.mydata=[]
        this.initData();
        this.isloading=false;
      }
    }
    
    )
    
    },5000)
  }

}

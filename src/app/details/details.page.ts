import { Component, OnInit } from '@angular/core';
import { CommonModule,Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { Http } from '@capacitor-community/http';
import { ToastController } from '@ionic/angular';
import { LoadingController} from '@ionic/angular';

@Component({
  selector: 'app-details',
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class DetailsPage implements OnInit {
  mydata:any;
  total:number=0;
  isnew:boolean=true;
  isfinished:boolean=false;
  constructor(private route: ActivatedRoute,private _router: Router,public loadingCtrl : LoadingController,public _location: Location,private toastController: ToastController) { 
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
  changeStatut(statut:any)
  {
    const id = this.route.snapshot.paramMap.get("id");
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
  refresh(): void {
    // window.location.reload()
    this.loadingCtrl.create({ message: 'Loading....'  }).then((loading) => {   
        loading.present();{
          this.initData()
      } 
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
    const id = this.route.snapshot.paramMap.get("id");
    const opt:any = {
      url: 'https://allocomoresto.fr/apirest/produits/'+id,
      headers: { 'Content-Type': 'application/json','Access-Control-Allow-Origin':'*'}
    };
    console.log(id)
    const data=Http.get(opt).then(data=>{
      data.data.map((element:any) =>{
        element.order=JSON.parse(element.order) as data[]
        
        element.order.map((donne:any) =>{
          this.total=this.total+donne.Total
        })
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
          this.isnew=false
          this.isfinished=true
        }
        if(element.statut=='new'){
          element.statut="Nouveau"
        }
        if(element.statut=='ongoing'){
          element.statut="En cours"
          this.isnew=false
        }
        if(element.statut=='canceled'){
          element.statut="Annuler"
          this.isnew=false
          this.isfinished=true
        }
        console.log(element)
        this.mydata=element
      })
    })
  }
  ngOnInit() {
    this.initData()
  }

}

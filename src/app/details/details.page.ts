import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { Http } from '@capacitor-community/http';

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
  constructor(private route: ActivatedRoute) { 
  }

  ngOnInit() {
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
        }
        if(element.statut=='new'){
          element.statut="Nouveau"
        }
        if(element.statut=='ongoing'){
          element.statut="En cours"
        }
        if(element.statut=='canceled'){
          element.statut="Annuler"
        }
        console.log(element)
        this.mydata=element
      })
    
    })
  }

}

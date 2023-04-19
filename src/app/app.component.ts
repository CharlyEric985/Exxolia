import { Component,OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { Http } from '@capacitor-community/http';
import { LocalNotifications,ScheduleOptions } from '@capacitor/local-notifications';
import { Router } from '@angular/router';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [IonicModule],
})
export class AppComponent implements OnInit {
  mydata:any;
  constructor(private router: Router) {}
  notifNouvelleCommande(id:number,num:string,type:string)
  {

    let options:ScheduleOptions = {
      notifications:[{
          id:id,
          title:"Nouvelle Commande à "+type,
          body:"La commande numero :"+num+" viens d'etre arriver. C'est une commande à "+type
      }]
    };
    LocalNotifications.schedule(options);
    LocalNotifications.addListener(
      'localNotificationActionPerformed',
      async () => {
        this.router.navigateByUrl(`/details/${id}`);
      }
    );
    // console.log(options)
  }
   ngOnInit(){
    const opt:any = {
      url: 'https://allocomoresto.fr/apirest/produits',
      headers: { 'Content-Type': 'application/json','Access-Control-Allow-Origin':'*'}
    };

    const data=Http.get(opt).then(data=>{
      this.mydata=data.data;
    })
    setInterval(() =>{
      const data=Http.get(opt).then(data=>{
      data.data.map((element:any) =>{
        if(this.isset(this.mydata,element)==false)
        {
          console.log('nouveau:'+JSON.stringify(element));
          if(element.type=='takeoff'){
            this.notifNouvelleCommande(element.id,element.nc,"recuperer")
          }
          if(element.type=='delivery'){
            this.notifNouvelleCommande(element.id,element.nc,"livrer")
          }
          if(element.type=='inside'){
            this.notifNouvelleCommande(element.id,element.nc,"consommer sur place")
          }
        }
      });
      this.mydata=data.data;
    }
    
    )
    
    },5000)
   }
   isset(data1:any,data2:any)
   {
    for(let i=0;i<data1.length;i++)
    {
      if(data1[i].id==data2.id)
      {
        return true;
      }
    }
    return false;
   }
}

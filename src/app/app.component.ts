import { Component,OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { Http } from '@capacitor-community/http';
import { LocalNotifications,ScheduleOptions } from '@capacitor/local-notifications';
import { Router } from '@angular/router';
// import { Insomnia } from '@ionic-native/insomnia';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [IonicModule],
})
export class AppComponent implements OnInit {
  mydata:any;
  constructor(private router: Router) {
  }
  notifNouvelleCommande(id:number,num:string,type:string)
  {
    LocalNotifications.createChannel({
      id: 'CurrencyAlerts',
      name: 'CurrencyAlerts',
      importance: 5,
      description: 'Currency alerts',
      sound: 'notif.wav',
      visibility: 1,
      vibration: true,
      });
    // const sound='notif.wav'
    let options:ScheduleOptions = {
      notifications:[{
          id:id,
          title:"Nouvelle Commande à "+type,
          body:"La commande numero :"+num+" viens d'arriver. C'est une commande à "+type,
          channelId: 'CurrencyAlerts',
          // sound:`file://assets/sounds/${sound}`
          // sound:'android.resource://io.rest.com/raw/notif.wav'
      }]
    };
    console.log(options)
    // LocalNotifications.createChannel()
    LocalNotifications.schedule(options)
    // Insomnia.keepAwake()
    // const music = new Audio('../../assets/sound/notif.wav');
    // music.play();
    // setTimeout(()=>{
    //   music.pause()
    // },10)

    // .then((data) =>{
    //   const music = new Audio('../../sound/iPhone-Firestone.mp3');
    //   music.play();
    //   music.loop =true;
    //   music.playbackRate = 2;
    //   music.pause();
    // });
    LocalNotifications.addListener(
      'localNotificationActionPerformed',
      async () => {
        this.router.navigateByUrl(`home/details/${id}`);
      }
    );
    // console.log(options)
  }
   ngOnInit(){
    const opt:any = {
      url: 'https://allocomoresto.fr/apirest/produits',
      headers: { 'Content-Type': 'application/json','Access-Control-Allow-Origin':'*'}
    };
    // const music = new Audio('../../assets/sound/notif.wav');
    // console.log(music)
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

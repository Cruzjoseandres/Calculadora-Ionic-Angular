import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonMenu,IonMenuButton } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonButtons, IonHeader, IonToolbar, IonTitle, IonContent, IonMenu, IonMenuButton, RouterLink],
})
export class HomePage {
  constructor() {}
}

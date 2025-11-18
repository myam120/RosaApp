import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-otros',
  standalone: true,
  templateUrl: './otros.page.html',
  styleUrls: ['./otros.page.scss'],
  imports: [IonicModule, CommonModule]
})
export class OtrosPage {
  constructor(private router: Router) {}

  volver() {    
    window.history.back();
  }
}

import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nutricion',
  standalone: true,
  templateUrl: './nutricion.page.html',
  styleUrls: ['./nutricion.page.scss'],
  imports: [IonicModule, CommonModule]
})
export class NutricionPage {
  constructor(private router: Router) {}

  volver() {    
    window.history.back();
  }
}

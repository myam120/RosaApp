import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ejercicio',
  standalone: true,
  templateUrl: './ejercicio.page.html',
  styleUrls: ['./ejercicio.page.scss'],
  imports: [IonicModule, CommonModule]
})
export class EjercicioPage {
  constructor(private router: Router) {}

  volver() {    
    window.history.back();
  }
}

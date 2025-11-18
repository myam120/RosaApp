import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-consejos',
  standalone: true,
  templateUrl: './consejos.page.html',
  styleUrls: ['./consejos.page.scss'],
  imports: [IonicModule, CommonModule]
})
export class ConsejosPage {
  constructor(private router: Router) {}

  volver() {    
    window.history.back();
  }
}

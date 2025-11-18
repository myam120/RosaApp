import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tips',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
  templateUrl: './tips.page.html',
  styleUrls: ['./tips.page.scss'],
})
export class TipsPage implements OnInit {
  nombreUsuario: string = 'Invitada';

  constructor(private router: Router) {}

  ngOnInit(): void {
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    this.nombreUsuario = usuario?.nombre || 'Invitada';
  }
    volver() {
      window.history.back();
    }
    chatbot() {
      this.router.navigate(['/chatbot']);
    }
}

import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
@Component({
  selector: 'app-resultados',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
  templateUrl: './resultados.page.html',
  styleUrls: ['./resultados.page.scss'],
})
export class ResultadosPage implements OnInit {
  nombreUsuario: string = 'Invitada';
  constructor(private router: Router) {}
  ngOnInit(): void {
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    this.nombreUsuario = usuario?.nombre || 'Invitada';
  }
    volver() {
      window.history.back();
    }
    recordatorio() {
        this.router.navigate(['/recordatorios']);
    }
}

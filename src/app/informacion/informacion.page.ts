// src/app/informacion/informacion.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-informacion',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
  templateUrl: './informacion.page.html',
  styleUrls: ['./informacion.page.scss'],
})
export class InformacionPage implements OnInit {
  nombreUsuario: string = 'Invitada';

  constructor(private router: Router) {}

  ngOnInit(): void {
    try {
      const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
      this.nombreUsuario = usuario?.nombre || 'Invitada';
    } catch (e) {
      console.warn('No se pudo leer el usuario desde localStorage', e);
      this.nombreUsuario = 'Invitada';
    }
  }

  irTutorial(): void {
    this.router.navigate(['/tutorial']);
  }

  regresarHome(): void {
    this.router.navigate(['/home']);
  }

  async compartirPagina(): Promise<void> {
    const url = window.location.href;
    const title = 'Detección temprana del cáncer de mama - RosaApp';
    const text = 'Lee esta guía para aprender a realizar el autoexamen mamario correctamente.';

    try {
      if ((navigator as any).share) {
        await (navigator as any).share({ title, text, url });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        const alert = document.createElement('ion-toast');
        alert.message = 'Enlace copiado al portapapeles';
        alert.duration = 1500;
        document.body.appendChild(alert);
        (alert as any).present?.();
      } else {
        window.prompt('Copia este enlace:', url);
      }
    } catch (err) {
      console.error('Error al compartir:', err);
    }
  }
  volver() {
    window.history.back();
  }
}

import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tutorial',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './tutorial.page.html',
  styleUrls: ['./tutorial.page.scss'],
})
export class TutorialPage implements OnInit {

  pasos = [
    {
      numero: 1,
      titulo: 'Observación frente al espejo',
      descripcion:
        'Párese frente a un espejo con los brazos a los lados. Observe el tamaño, forma y color de sus mamas. Busque hundimientos, arrugas o secreciones en los pezones.',
      imagen: '../../assets/Paso1.jpeg',
    },
    {
      numero: 2,
      titulo: 'Palpación acostada',
      descripcion:
        'Acuéstese y coloque una mano detrás de la cabeza. Con la otra mano, use los dedos para presionar suavemente con movimientos circulares toda la mama.',
      imagen: '../../assets/Paso2.png',
    },
    {
      numero: 3,
      titulo: 'Revisión de axilas',
      descripcion:
        'Palpe la zona de las axilas, ya que el tejido mamario se extiende hacia esa área. Busque bultos o endurecimientos.',
      imagen: '../../assets/Paso3.png',
    },
    {
      numero: 4,
      titulo: 'Presión del pezón',
      descripcion:
        'Presione suavemente los pezones para verificar si hay secreción o cambios en su forma.',
      imagen: '../../assets/Paso4.jpg',
    },
    {
      numero: 5,
      titulo: 'Ducha',
      descripcion:
        'Puedes hacer tu auto-chequeo bajo la ducha. A veces es más fácil cuando el seno está mojado y jabonoso. Observe cualquier cambio en la piel o en la forma de sus senos.',
      imagen: '../../assets/Paso5.jpg',
    },
  ];

  constructor() { }

  ngOnInit() { }
  volver() {
    window.history.back();
  }
  configurarRecordatorio() {
    window.location.href = '/recordatorios';
  }
  resultados() {
    window.location.href = '/resultados';
  }
}

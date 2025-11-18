declare var google: any;

import { Component, OnInit, AfterViewInit } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { dir } from 'console';

@Component({
  selector: 'app-centros-diagnostico',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './centros-diagnostico.page.html',
  styleUrls: ['./centros-diagnostico.page.scss'],
})
export class CentrosDiagnosticoPage implements OnInit, AfterViewInit {
  centros = [
    {
      nombre: 'Hospital Regional de Alta Especialidad de la Península de Yucatán',
      direccion: 'C. 20 119, Col. Altabrisa, 97130 Mérida, Yuc., México',
      telefono: '+529999427600',
      lat: 21.01969403603767, 
      lng: -89.58197677632468,
    },
    {
      nombre: 'IMSS Unidad de Detección y Diagnóstico de Cáncer de Mama No. 1',
      direccion: 'Calle 13, Residencial Pensiones III, 97217 Mérida, Yuc., México',
      telefono: '+529999214735',
      lat: 20.996259791293504, 
      lng: -89.65378253905628,
    },
    {
      nombre: 'Hospital Faro del Mayab Grupo Christus Muguerza',
      direccion: 'Calle 24 S/N, Temozon Norte, Santa Gertrudis Copo, 97305 Mérida, Yuc., México',
      telefono: '+529996894500',
      lat: 21.043915934572727, 
      lng: -89.60178845593023,
    },
    {
      nombre: 'Ginecóloga en Mérida - Dra. Mariana Domínguez',
      direccion: 'Hospital de Gracia, C. 20 221-Consultorio 34, entre 25, Limones, 97219 Mérida, Yuc., México',
      telefono: '+529995848090',
      lat: 21.00618835553398,  
      lng: -89.64528228538617,
    },
    {
      nombre: 'Cegoin centro ginecología y obstetricia integral Mérida',
      direccion: 'Av. 7 #215 A x 32 y 34 Interior del estacionamiento Pensiones, Consultorio 211, segundo piso, García Ginerés, 97070 Mérida, Yuc., México',
      telefono: '+529991323014',
      lat: 20.9970514702885,   
      lng: -89.63927552755861,
    },
    {
      nombre: 'Abrazo Mamá',
      direccion: 'C. 4 Diag. 136, entre 19 y 21, Montecristo, 97133 Mérida, Yuc., México',
      telefono: '+529991190002',
      lat: 21.01871575657947,  
      lng: -89.60003996529477,
    },
    { nombre: 'Centro De Atención Medica A La Mujer',
      direccion: 'Emiliano Zapata Sur L, 97297 Mérida, Yuc., México',
      telefono: '+529994296653',
      lat: 20.936232286108115, 
      lng: -89.65074881419004,       
    },
    {
      nombre: 'Hospital General Agustín O Horan',
      direccion: 'Av. Itzáes s/n, entre Av Centro, Jacinto Canek, 97000 Mérida, Yuc., México',
      telefono: '+529999303320',
      lat: 20.98228368330841, 
      lng: -89.64192824076319, 
    },
    { nombre: 'Hospital T1 IMSS Mérida',
      direccion: 'Calle 41 101, Fénix, 97155 Mérida, Yuc., México',
      telefono: 'Calle 41 101, Fénix, 97155 Mérida, Yuc., México',
      lat: 20.97958156222622,  
      lng: -89.60301845497361,
    },
    {
      nombre: 'Clínica Médica Madero Hospital',
      direccion: 'Calle 31 185C, Francisco I. Madero, 97240 Mérida, Yuc., México',
      telefono: '+529999850286',
      lat: 20.997649635015396, 
      lng: -89.61430552105452,
    },
    { nombre: 'CMA Hospital (Centro Médico de las Américas)',
      direccion: 'Calle 54 365, Zona Paseo Montejo, Centro, 97000 Mérida, Yuc., México',
      telefono: '+529999262111',
      lat: 20.993362619831565, 
      lng: -89.61674439370537, 
    },
    {
      nombre: 'Hospital Juárez',
      direccion: 'Av Miguel Hidalgo 216 Colonia, García Ginerés, 97070 Mérida, Yuc., México',
      telefono: '+529999250831',
      lat: 20.9887752806573, 
      lng: -89.63990527207503, 
    },
    {
      nombre: 'Hospital Regional ISSSTE PENSIONES MÉRIDA',
      direccion: 'C. 7 #240-X 34, Pensiones, 97219 Mérida, Yuc., México',
      telefono: '+529999250402',
      lat: 20.99622774299431, 
      lng: -89.63990456403722, 
    },
    {
      nombre: 'Hospital Star Médica Mérida',
      direccion: 'C. 26 199, Col. Altabrisa, 97130 Mérida, Yuc., México',
      telefono: '+529999302880',
      lat: 21.021675670563127,
      lng:  -89.58620301283042 
    },
    { nombre: 'Hospital MAC Mérida',
      direccion: 'Av. Correa Rachó 34, Sin Nombre de Col 3, 97133 Mérida, Yuc., México',
      telefono: '+525541698514',
      lat: 21.018143989543535,
      lng: -89.58242636719363 ,  
    },
    {
      nombre: 'Hospital Merida',
      direccion: 'C. 60 329, Centro, 97000 Centro, Yuc., México',
      telefono: 'Sin Información',
      lat: 20.986373678701405, 
      lng: -89.62028114499344, 
    },
    {
      nombre: 'Hospital Amerimed Mérida',
      direccion: '149 ext. tablaje catastral 27790, Lote Comisaria, Chichí Suárez, 97306 Mérida, Yuc., México',
      telefono: '+529998382719',
      lat: 20.98453604119975,
      lng: -89.5547030155428, 
    },
    {
      nombre: 'Centro Médico Caucel - Matriz Hacienda',
      direccion: 'por la 106 Y 108, C. 39 NO 827, Cd Caucel, 97314 Yuc., México',
      telefono: '+529992523442',
      lat: 21.01909087118531, 
      lng: -89.71700442138953, 
    },
  ];

  mapa: any;

  constructor(private toastCtrl: ToastController) {}

  ngOnInit() {}

  ngAfterViewInit() {
    this.cargarMapa();
  }

  async cargarMapa() {
    const mapElement = document.getElementById('map') as HTMLElement;
    if (!mapElement) return;

    // ✅ Evitar múltiples cargas del script de Google Maps
    if (!document.querySelector('script[src*="maps.googleapis.com"]')) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyAzkpVnxcz3c0YUd6Yd8UnJ56GlWyYHjAs`;
      document.head.appendChild(script);
      script.onload = () => this.obtenerUbicacion(mapElement);
    } else {
      this.obtenerUbicacion(mapElement);
    }
  }

  async obtenerUbicacion(mapElement: HTMLElement) {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const userLat = pos.coords.latitude;
          const userLng = pos.coords.longitude;
          this.inicializarMapa(mapElement, userLat, userLng, true);
        },
        (err) => {
          console.warn('No se pudo obtener la ubicación del usuario:', err);
          this.inicializarMapa(mapElement, 20.97, -89.62, false);
          this.mostrarToast('No se pudo obtener tu ubicación. Mostrando mapa de Mérida.');
        }
      );
    } else {
      this.inicializarMapa(mapElement, 20.97, -89.62, false);
      this.mostrarToast('La geolocalización no está disponible en este dispositivo.');
    }
  }

  inicializarMapa(mapElement: HTMLElement, lat: number, lng: number, mostrarUsuario: boolean) {
    this.mapa = new google.maps.Map(mapElement, {
      center: { lat, lng },
      zoom: 12,
      styles: [
        { featureType: 'poi.business', stylers: [{ visibility: 'off' }] },
        { featureType: 'transit', elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
      ],
    });

    // 🩷 Marcadores de los centros Rosa
    const iconoRosa = {
      scaledSize: new google.maps.Size(40, 40),
    };

    this.centros.forEach((centro) => {
      const marcador = new google.maps.Marker({
        position: { lat: centro.lat, lng: centro.lng },
        map: this.mapa,
        title: centro.nombre,
        icon: iconoRosa,
      });

      const info = new google.maps.InfoWindow({
        content: `
          <div style="max-width: 200px;">
            <h3 style="color:#d63384; font-weight:bold;">${centro.nombre}</h3>
            <p><strong>Dirección:</strong> ${centro.direccion}</p>
            <p><strong>Tel:</strong> ${centro.telefono}</p>
          </div>
        `,
      });

      marcador.addListener('click', () => info.open(this.mapa, marcador));
    });

    // 💙 Marcador de la ubicación del usuario
    if (mostrarUsuario) {
      new google.maps.Marker({
        position: { lat, lng },
        map: this.mapa,
        title: 'Tu ubicación actual',
        icon: {
          url: '../../assets/ubicacion.png',
          scaledSize: new google.maps.Size(60, 65),
        },
      });
    }
  }

  async mostrarToast(mensaje: string) {
    const toast = await this.toastCtrl.create({
      message: mensaje,
      duration: 2500,
      color: 'medium',
    });
    await toast.present();
  }
  volver() {
    window.history.back();
  }
}

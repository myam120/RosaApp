// recordatorios.page.ts
import { Component, OnInit } from '@angular/core';
import { IonicModule, ToastController, AlertController, Platform } from '@ionic/angular';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SupabaseService } from '../../services/supabase.service';
import { LocalNotifications } from '@capacitor/local-notifications';

@Component({
  selector: 'app-recordatorios',
  standalone: true,
  templateUrl: './recordatorios.page.html',
  styleUrls: ['./recordatorios.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule, DatePipe],
})
export class RecordatoriosPage implements OnInit {
  usuarioId: string = '';
  ultimaFecha: Date | null = null;
  proximaFecha: Date | null = null;
  mostrarCalendario = false;
  diasRestantes: number | null = null;
  progreso: number = 0;
  historial: any[] = [];

  constructor(
    private toastCtrl: ToastController,
    private alertCtrl: AlertController,
    private supabaseService: SupabaseService,
    private platform: Platform
  ) {}

  async ngOnInit() {
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    this.usuarioId = usuario?.id;

    await this.requestPermisosNotificaciones();
    await this.cargarRecordatorios();
  }

  // ✅ Solicita permisos al usuario
  async requestPermisosNotificaciones() {
    if (this.platform.is('hybrid')) {
      const permission = await LocalNotifications.requestPermissions();
      if (permission.display !== 'granted') {
        const alert = await this.alertCtrl.create({
          header: 'Permiso necesario',
          message: 'Activa las notificaciones para recibir recordatorios importantes',
          buttons: ['OK'],
        });
        await alert.present();
      }
    }
  }

  // ✅ Maneja la fecha seleccionada
  async onFechaSeleccionada(event: any) {
    const valor = event.detail.value;
    if (!valor) return;

    const seleccion = new Date(valor);
    seleccion.setHours(12, 0, 0, 0);

    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    // Evitar fechas pasadas
    if (seleccion < hoy) {
      const alert = await this.alertCtrl.create({
        header: 'Fecha no válida',
        message: 'No puedes seleccionar una fecha anterior al día de hoy.',
        buttons: ['Entendido'],
      });
      await alert.present();
      return;
    }

    this.proximaFecha = seleccion;
    await this.guardarNuevaFecha();
  }

  // 🩷 Carga todos los recordatorios del usuario
async cargarRecordatorios() {
  const { data, error } = await this.supabaseService.getRecordatorios(this.usuarioId);
  if (error) {
    console.error('Error cargando recordatorios:', error);
    return;
  }

  if (data && data.length > 0) {
    this.historial = data.sort(
      (a: any, b: any) =>
        new Date(b.fecha_recordatorio).getTime() - new Date(a.fecha_recordatorio).getTime()
    );

    // ✅ Recordatorio activo (próximo autoexamen)
    const recordatorioActivo = this.historial.find((r: any) => r.activo);
    this.proximaFecha = recordatorioActivo
      ? new Date(recordatorioActivo.fecha_recordatorio)
      : null;

    // ✅ Último autoexamen (el más reciente con activo = false)
    const ultimoExamen = this.historial
      .filter((r: any) => !r.activo)
      .sort(
        (a: any, b: any) =>
          new Date(b.creado_en || b.fecha_recordatorio).getTime() -
          new Date(a.creado_en || a.fecha_recordatorio).getTime()
      )[0];

    if (ultimoExamen) {
      const fecha = new Date(ultimoExamen.fecha_recordatorio);
      this.ultimaFecha = new Date(fecha.getTime() + fecha.getTimezoneOffset() * 60000);
    }

    this.calcularDiasRestantes();
  }
}


  // 📆 Calcula días restantes y progreso
  calcularDiasRestantes() {
    if (!this.proximaFecha) return;

    const hoy = new Date();
    const diffMs = this.proximaFecha.getTime() - hoy.getTime();
    this.diasRestantes = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    const totalPeriodo = Math.max(this.diasRestantes, 30);
    this.progreso = Math.min(100, ((totalPeriodo - this.diasRestantes) / totalPeriodo) * 100);
  }

  // 💾 Guarda nueva fecha con creado_en automático
  async guardarNuevaFecha() {
    if (!this.proximaFecha) return;

     const fechaActual = new Date().toISOString(); // Fecha actual del registro

    await this.supabaseService.crearRecordatorio({
      usuario_id: this.usuarioId,
      fecha_recordatorio: this.proximaFecha.toISOString(),
      activo: true,
      mensaje: 'No olvides tu autoexploración mamaria',
      creado_en: fechaActual, // ✅ se guarda el momento de creación
    });


    await this.programarNotificacion(this.proximaFecha);

    const toast = await this.toastCtrl.create({
      message: 'Nueva fecha y notificación guardadas',
      duration: 2000,
      color: 'tertiary',
    });
    toast.present();

    this.mostrarCalendario = false;
    this.calcularDiasRestantes();
    await this.cargarRecordatorios();
  }

  // 🕒 Programa notificación local
  async programarNotificacion(fecha: Date) {
    const horaNotificacion = new Date(fecha);
    horaNotificacion.setHours(9, 0, 0);

    await LocalNotifications.schedule({
      notifications: [
        {
          title: 'Recordatorio de RosaApp',
          body: 'Hoy es tu día de autoexamen mamario. ¡Cuida de ti!',
          id: new Date().getTime(),
          schedule: { at: horaNotificacion },
          sound: 'default',
        },
      ],
    });
  }

  // 🧍 Registrar examen con creado_en actual
  async registrarExamen() {
    this.ultimaFecha = new Date();

    const fechaActual = new Date().toISOString(); // ✅ Fecha de creación exacta

    const { error } = await this.supabaseService.crearRecordatorio({
      usuario_id: this.usuarioId,
      fecha_recordatorio: this.ultimaFecha.toISOString(),
      activo: false,
      mensaje: 'Autoexamen registrado correctamente',
      creado_en: fechaActual, // ✅ también se guarda aquí
    });

    if (error) console.error(error);

    const toast = await this.toastCtrl.create({
      message: 'Autoexamen registrado con éxito',
      duration: 2000,
      color: 'success',
    });
    toast.present();

    await this.cargarRecordatorios();
  }

  volver() {
    window.history.back();
  }
}

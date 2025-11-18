import { Component } from '@angular/core';
import { IonicModule, NavController, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SupabaseService } from '../../services/supabase.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule],
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
})
export class RegisterPage {
  nombre = '';
  correo = '';
  contrasena = '';

  constructor(
    private supabaseService: SupabaseService,
    private navCtrl: NavController,
    private alertCtrl: AlertController
  ) {}

  async registrar() {
    // 🔹 Validación de campos vacíos
    if (!this.nombre.trim() || !this.correo.trim() || !this.contrasena.trim()) {
      this.mostrarAlerta('Campos vacíos', 'Por favor, completa todos los campos antes de continuar.');
      return;
    }

    // 🔹 Validar formato de correo
    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.correo);
    if (!correoValido) {
      this.mostrarAlerta('Correo inválido', 'Por favor, ingresa un correo electrónico válido.');
      return;
    }

    // 🔹 Validar longitud mínima de contraseña
    if (this.contrasena.length < 6) {
      this.mostrarAlerta('Contraseña insegura', 'La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    // 🔹 Registrar en Supabase
    const { data, error } = await this.supabaseService.registrarUsuario(
      this.nombre,
      this.correo,
      this.contrasena
    );

    if (error) {
      this.mostrarAlerta('Error al registrar', error.message);
    } else {
      this.mostrarAlerta('Registro exitoso', 'Tu cuenta ha sido creada correctamente.');
      this.navCtrl.navigateRoot('/login');
    }
  }

  // 🔹 Función reutilizable para mostrar alertas bonitas
  async mostrarAlerta(titulo: string, mensaje: string) {
    const alert = await this.alertCtrl.create({
      header: titulo,
      message: mensaje,
      buttons: ['Aceptar'],
    });
    await alert.present();
  }
}

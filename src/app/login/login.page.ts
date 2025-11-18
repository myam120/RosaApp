import { Component } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SupabaseService } from '../../services/supabase.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule],
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {
  correo = '';
  contrasena = '';

  constructor(
    private router: Router,
    private alertCtrl: AlertController,
    private supabaseService: SupabaseService
  ) {}

  async login() {
    if (!this.correo || !this.contrasena) {
      this.mostrarAlerta('Campos vacíos', 'Por favor, completa todos los campos.');
      return;
    }

    const { data, error } = await this.supabaseService.loginUsuario(this.correo, this.contrasena);

    if (error || !data) {
      this.mostrarAlerta('Error de acceso', 'Correo o contraseña incorrectos.');
      return;
    }

    // ✅ Si la respuesta viene como array, tomamos el primer elemento
    const usuario = Array.isArray(data) ? data[0] : data;

    // Guarda el usuario completo
    localStorage.setItem('usuario', JSON.stringify(usuario));

    // Mostrar alerta antes de navegar
    //await this.mostrarAlerta('Inicio de sesión exitoso', `¡Bienvenida de nuevo, ${usuario.nombre || 'usuaria'}!`);
    this.router.navigate(['/home']);
  }

  register() {
    this.router.navigate(['/register']);
  }

  async recuperarContrasena() {
    if (!this.correo) {
      this.mostrarAlerta('Campo requerido', 'Por favor, ingresa tu correo para recuperar la contraseña.');
      return;
    }

    const { error } = await this.supabaseService.recuperarContrasena(this.correo);

    if (error) {
      console.error('Error al solicitar recuperación:', error);
      this.mostrarAlerta('Error', 'No se pudo enviar el correo de recuperación. Inténtalo más tarde.');
    } else {
      this.mostrarAlerta('Correo enviado', '📩 Se ha enviado un enlace de recuperación a tu correo (revisa la bandeja de spam).');
    }
  }

  // 🔹 Función para mostrar alertas bonitas
  async mostrarAlerta(titulo: string, mensaje: string) {
    const alert = await this.alertCtrl.create({
      header: titulo,
      message: mensaje,
      buttons: ['Aceptar'],
    });
    await alert.present();
  }
}

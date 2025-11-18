import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SupabaseService } from '../../services/supabase.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './reset-password.page.html',
  styleUrls: ['./reset-password.page.scss'],
})
export class ResetPasswordPage {
  nuevaContrasena = '';
  confirmarContrasena = '';

  constructor(private router: Router, private supabase: SupabaseService) {}

  async actualizarContrasena() {
    if (!this.nuevaContrasena || !this.confirmarContrasena) {
      alert('Por favor completa ambos campos.');
      return;
    }

    if (this.nuevaContrasena !== this.confirmarContrasena) {
      alert('Las contraseñas no coinciden.');
      return;
    }

    try {
      const { data: userData, error: userError } = await this.supabase.obtenerUsuarioActual();
      if (userError || !userData?.user?.email) {
        alert('Error al obtener el usuario actual.');
        return;
      }

      const correo = userData.user.email;

      // Actualiza en el sistema Auth
      const { error: updateError } = await this.supabase.actualizarContrasena(this.nuevaContrasena);
      if (updateError) {
        alert('Error al actualizar la contraseña en Supabase.');
        return;
      }

      // Actualiza en tu tabla personalizada
      const { error: tablaError } = await this.supabase.actualizarContrasenaUsuarioTabla(
        correo,
        this.nuevaContrasena
      );
      if (tablaError) console.error('Error al actualizar tabla usuarios:', tablaError);

      alert('✅ Contraseña actualizada correctamente.');
      this.router.navigate(['/login']);
    } catch (err) {
      console.error(err);
      alert('Error inesperado al actualizar la contraseña.');
    }
  }

  volver() {
    this.router.navigate(['/login']);
  }
}

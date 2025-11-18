import { Component, OnInit } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SupabaseService } from '../../services/supabase.service';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
})
export class PerfilPage implements OnInit {
  usuario: any = { id: '', nombre: '', correo: '' };
  editando: boolean = false; // Estado para alternar entre vista/edición

  constructor(
    private router: Router,
    private supabaseService: SupabaseService,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    const usuarioGuardado = localStorage.getItem('usuario');
    if (usuarioGuardado) {
      this.usuario = JSON.parse(usuarioGuardado);
    } else {
      alert('No se encontró el usuario. Inicia sesión nuevamente.');
      this.router.navigate(['/login']);
    }
  }

  volver() {
    this.router.navigate(['/home']);
  }

async editarPerfil() {
  if (this.editando) {
    try {
      const { error } = await this.supabaseService.actualizarUsuario(
        this.usuario.id,
        this.usuario.nombre,
        this.usuario.correo
      );

      if (error) throw error;

      // Actualizar localStorage
      localStorage.setItem('usuario', JSON.stringify(this.usuario));

      const alert = await this.alertCtrl.create({
        header: 'Perfil actualizado',
        message: 'Los datos se guardaron correctamente',
        buttons: ['OK'],
      });
      await alert.present();

      // Esperar a que cierre el alert y recargar la vista automáticamente
      await alert.onDidDismiss();
      window.location.reload(); // 👈 o usa la opción con router si prefieres

      this.editando = false;
    } catch (err: any) {
      console.error('Error al actualizar perfil:', err.message || err);

      const alert = await this.alertCtrl.create({
        header: 'Error',
        message: 'No se pudieron guardar los cambios. ' + (err.message || ''),
        buttons: ['OK'],
      });
      await alert.present();
    }
  } else {
    this.editando = true;
  }
}

}

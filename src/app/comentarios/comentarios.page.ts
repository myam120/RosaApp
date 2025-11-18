import { Component, OnInit } from '@angular/core';
import { IonicModule, AlertController, ToastController, LoadingController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://rjvtnkxmwkjrbyqqrgno.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJqdnRua3htd2tqcmJ5cXFyZ25vIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA0NjgyODAsImV4cCI6MjA3NjA0NDI4MH0.9hNyMAwFG9c5qzg7WJopI3MPTQ7YU2nk67baA405ysg';
const supabase = createClient(supabaseUrl, supabaseKey);

@Component({
    selector: 'app-comentarios',
    standalone: true,
    templateUrl: './comentarios.page.html',
    styleUrls: ['./comentarios.page.scss'],
    imports: [IonicModule, CommonModule, FormsModule],
})
export class ComentariosPage implements OnInit {
    comentarios: any[] = [];
    nuevoComentario = '';
    calificacion = 0;
    usuarioId = '';
    cargando = false;

    constructor(
        private alertCtrl: AlertController,
        private toastCtrl: ToastController,
        private loadingCtrl: LoadingController
    ) { }

    async ngOnInit() {
        const user = JSON.parse(localStorage.getItem('usuario') || '{}');
        this.usuarioId = user.id || '';
        await this.cargarComentarios();
    }

    // 🔄 Cargar comentarios con animación
    async cargarComentarios() {
        this.cargando = true;

        const { data, error } = await supabase
            .from('feedback')
            .select('*, usuarios(nombre)')
            .order('creado_en', { ascending: false });

        if (!error && data) {
            this.comentarios = data.map((item: any) => ({
                ...item,
                usuario_nombre: item.usuarios?.nombre || 'Anónimo',
            }));
        }

        this.cargando = false;
    }

    calificar(star: number) {
    this.calificacion = star;
    }

    // 📝 Guardar comentario
    async guardarComentario() {
        if (!this.nuevoComentario.trim()) return;

        const fechaActual = new Date().toISOString() as string;

        const { error } = await supabase.from('feedback').insert([
            {
                usuario_id: this.usuarioId,
                mensaje: this.nuevoComentario,
                calificacion: this.calificacion,
                creado_en: fechaActual
            },
        ]);

        if (!error) {
            this.nuevoComentario = '';
            this.calificacion = 0;
            await this.mostrarToast('Comentario agregado');
            await this.cargarComentarios();
        }
    }


    // ✏️ Editar comentario con refresco automático
    async editarComentario(item: any) {
        const alert = await this.alertCtrl.create({
            header: 'Editar comentario',
            inputs: [{ name: 'mensaje', type: 'text', value: item.mensaje }],
            buttons: [
                { text: 'Cancelar', role: 'cancel' },
                {
                    text: 'Guardar',
                    handler: async (data) => {
                        const loading = await this.loadingCtrl.create({
                            message: 'Actualizando...',
                            spinner: 'circles',
                        });
                        await loading.present();

                        const { error } = await supabase
                            .from('feedback')
                            .update({ mensaje: data.mensaje })
                            .eq('id', item.id);

                        await loading.dismiss();

                        if (!error) {
                            await this.editarToast('Comentario actualizado');
                            await this.cargarComentarios();
                        }
                    },
                },
            ],
        });
        await alert.present();
    }

    // 🗑️ Eliminar comentario con refresco inmediato
    async eliminarComentario(id: string) {
        const alert = await this.alertCtrl.create({
            header: 'Eliminar comentario',
            message: '¿Seguro que deseas eliminar este comentario?',
            buttons: [
                { text: 'Cancelar', role: 'cancel' },
                {
                    text: 'Eliminar',
                    handler: async () => {
                        const loading = await this.loadingCtrl.create({
                            message: 'Eliminando...',
                            spinner: 'bubbles',
                        });
                        await loading.present();

                        const { error } = await supabase.from('feedback').delete().eq('id', id);
                        await loading.dismiss();

                        if (!error) {
                            await this.eliminarToast('Comentario eliminado');
                            await this.cargarComentarios();
                        }
                    },
                },
            ],
        });
        await alert.present();
    }

    // 🔔 Toast reutilizable
    async mostrarToast(mensaje: string) {
        const toast = await this.toastCtrl.create({
            message: mensaje,
            duration: 1800,
            color: 'primary',
            position: 'bottom',
        });
        await toast.present();
    }
    //editar
    async editarToast(mensaje: string) {
        const toast = await this.toastCtrl.create({
            message: mensaje,
            duration: 1800,
            color: 'success',
            position: 'bottom',
        });
        await toast.present();
    }

    //eliminar
    async eliminarToast(mensaje: string) {
        const toast = await this.toastCtrl.create({
            message: mensaje,
            duration: 1800,
            color: 'danger',
            position: 'bottom',
        });
        await toast.present();
    }

    // 📅 Fecha formateada
    formatearFecha(fecha: string) {
        const date = new Date(fecha);
        return date.toLocaleString('es-ES', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
        });
    }

    volver() {
        window.history.back();
    }
}

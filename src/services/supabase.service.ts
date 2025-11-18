import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {
  private supabase: SupabaseClient;

  constructor() {
    const supabaseUrl = 'https://rjvtnkxmwkjrbyqqrgno.supabase.co';
    const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJqdnRua3htd2tqcmJ5cXFyZ25vIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA0NjgyODAsImV4cCI6MjA3NjA0NDI4MH0.9hNyMAwFG9c5qzg7WJopI3MPTQ7YU2nk67baA405ysg'; // <-- reemplaza
    this.supabase = createClient(supabaseUrl, supabaseKey);
  }

  // Registrar usuario
  async registrarUsuario(nombre: string, correo: string, contrasena: string) {
    const { data, error } = await this.supabase
      .from('usuarios')
      .insert([{ nombre, correo, contrasena }]);
    return { data, error };
  }

  // Iniciar sesión (validar correo y contraseña)
  async loginUsuario(correo: string, contrasena: string) {   
    const { data, error } = await this.supabase
      .from('usuarios')
      .select('*')
      .eq('correo', correo)
      .eq('contrasena', contrasena)
      .single();
    return { data, error };
  }
  // 🔹 Recuperar contraseña
  async recuperarContrasena(correo: string) {
    const { error } = await this.supabase.auth.resetPasswordForEmail(correo, {
      redirectTo: 'http://localhost:8100/reset-password',
    });
    return { error };
  }
  // 🔹 Obtener datos del usuario logueado
    async obtenerUsuarioActual() {
      const { data, error } = await this.supabase.auth.getUser();
      return { data, error };
    }
  // Actualizar contraseña (requiere sesión válida — Supabase normalmente crea sesión al llegar desde el enlace)
  async actualizarContrasena(nuevaContrasena: string) {
    const { data, error } = await this.supabase.auth.updateUser({
      password: nuevaContrasena
    });
    return { data, error };
  }
  // 🔹 Actualizar contraseña en la tabla personalizada "usuarios"
  async actualizarContrasenaUsuarioTabla(correo: string, nuevaContrasena: string) {
    const { data, error } = await this.supabase
      .from('usuarios')
      .update({ contrasena: nuevaContrasena })
      .eq('correo', correo);
    return { data, error };
  }

  // 🔹 Obtener nombre del usuario por correo
  async obtenerNombrePorCorreo(correo: string) {
    const { data, error } = await this.supabase
      .from('usuarios')
      .select('nombre')
      .eq('correo', correo)
      .single();

    return { data, error };
  }
  // Actualizar usuario
  async actualizarUsuario(id: number, nombre: string, correo: string) {
    const { data, error } = await this.supabase
      .from('usuarios')
      .update({ nombre, correo })
      .eq('id', id);
    return { data, error };
  }

  async cerrarSesion() {
    return await this.supabase.auth.signOut();
  }
  // Obtener todos los recordatorios de un usuario
  async getRecordatorios(usuarioId: string) {
    const { data, error } = await this.supabase
      .from('recordatorios')
      .select('*')
      .eq('usuario_id', usuarioId)
      .order('fecha_recordatorio', { ascending: false });

    return { data, error };
  }
  // Crear nuevo recordatorio
  async crearRecordatorio(recordatorio: {
    usuario_id: string;
    fecha_recordatorio: string;
    activo: boolean;
    mensaje: string;
    creado_en?: string; // ✅ Permite incluir creado_en opcionalmente
  }) {
    return this.supabase.from('recordatorios').insert([recordatorio]);
  }


  //Actualizar recordatorio existente
  async actualizarRecordatorio(id: string, cambios: any) {
    const { data, error } = await this.supabase
      .from('recordatorios')
      .update(cambios)
      .eq('id', id)
      .select();

    return { data, error };
  }

  // Eliminar recordatorio
  async eliminarRecordatorio(id: string) {
    const { error } = await this.supabase
      .from('recordatorios')
      .delete()
      .eq('id', id);
    return { error };
  }
  // Guardar resultado del quiz
  async guardarResultadoQuiz(usuarioId: string, puntaje: number, totalPreguntas: number) {
    const { data, error } = await this.supabase
      .from('resultados_quiz')
      .insert([
        { usuario_id: usuarioId, puntaje: puntaje, total_preguntas: totalPreguntas }
      ]);

    return { data, error };
  }
  async obtenerResultadosQuiz(usuarioId: string) {
  const { data, error } = await this.supabase
    .from('resultados_quiz')
    .select('*')
    .eq('usuario_id', usuarioId)
    .order('creado_en', { ascending: false });
  return { data, error };
}

}


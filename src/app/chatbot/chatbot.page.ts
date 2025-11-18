import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './chatbot.page.html',
  styleUrls: ['./chatbot.page.scss'],
})
export class ChatbotPage {

  mensaje = '';
  mensajes: any[] = [];

  constructor() {}

  async enviarMensaje() {
    if (!this.mensaje.trim()) return;

    const texto = this.mensaje;

    // Mostrar mensaje del usuario
    this.mensajes.push({
      remitente: 'usuario',
      texto
    });

    this.mensaje = '';

    try {
      const respuesta = await fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mensaje: texto })
      });

      const data = await respuesta.json();
      const reply = data?.choices?.[0]?.message?.content || "No pude responder en este momento.";

      this.mensajes.push({
        remitente: "bot",
        texto: reply
      });

    } catch (error) {
      console.error(error);
      this.mensajes.push({
        remitente: "bot",
        texto: "Hubo un error al conectar con Rosa. Intenta más tarde."
      });
    }
  }

  volver() {
    window.history.back();
  }
}

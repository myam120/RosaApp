import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SupabaseService } from '../../services/supabase.service';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
  templateUrl: './quiz.page.html',
  styleUrls: ['./quiz.page.scss'],
})
export class QuizPage implements OnInit {
  todasLasPreguntas = [
    {
      pregunta: '¿Con qué frecuencia se recomienda realizar el autoexamen de mama?',
      opciones: ['Cada semana', 'Cada mes', 'Cada seis meses', 'Una vez al año'],
      respuestaCorrecta: 1,
    },
    {
      pregunta: '¿Cuál de los siguientes puede ser un signo de alerta?',
      opciones: [
        'Dolor de cabeza',
        'Cambio en la forma del pezón o secreción',
        'Cansancio general',
        'Sudoración nocturna',
      ],
      respuestaCorrecta: 1,
    },
    {
      pregunta: '¿A partir de qué edad se recomienda la mastografía preventiva?',
      opciones: [
        'Desde los 18 años',
        'Desde los 25 años',
        'Desde los 40 años',
        'Solo si hay síntomas',
      ],
      respuestaCorrecta: 2,
    },
    {
      pregunta: '¿Qué factor ayuda a reducir el riesgo de cáncer de mama?',
      opciones: [
        'Fumar regularmente',
        'Mantener una dieta equilibrada y hacer ejercicio',
        'Dormir menos de 5 horas',
        'Evitar revisiones médicas',
      ],
      respuestaCorrecta: 1,
    },
    {
      pregunta: '¿Qué parte del ciclo menstrual es ideal para realizar el autoexamen?',
      opciones: [
        'Durante la menstruación',
        'Una semana después de la menstruación',
        'En cualquier momento',
        'Solo cuando hay dolor',
      ],
      respuestaCorrecta: 1,
    },
    {
      pregunta: '¿Qué se debe hacer si se detecta un bulto durante el autoexamen?',
      opciones: [
        'Ignorarlo y esperar',
        'Aplicar calor',
        'Consultar al médico inmediatamente',
        'Masajear el área',
      ],
      respuestaCorrecta: 2,
    },
    {
      pregunta: '¿Qué tipo de alimentación ayuda a reducir el riesgo de cáncer?',
      opciones: [
        'Rica en frutas, verduras y fibra',
        'Alta en grasas saturadas',
        'Solo proteínas animales',
        'Basada en comida rápida',
      ],
      respuestaCorrecta: 0,
    },
    {
      pregunta: '¿El cáncer de mama puede presentarse en hombres?',
      opciones: ['No, solo en mujeres', 'Sí, pero es poco común', 'Depende de la edad', 'Nunca'],
      respuestaCorrecta: 1,
    },
    {
      pregunta: '¿Cuál de los siguientes factores aumenta el riesgo de cáncer de mama?',
      opciones: [
        'Hacer ejercicio regular',
        'Tener antecedentes familiares de cáncer',
        'Dormir bien',
        'No consumir alcohol',
      ],
      respuestaCorrecta: 1,
    },
    {
      pregunta: '¿Qué herramienta se utiliza para detectar tumores en etapas tempranas?',
      opciones: [
        'Radiografía de tórax',
        'Ultrasonido abdominal',
        'Mastografía',
        'Electrocardiograma',
      ],
      respuestaCorrecta: 2,
    },
    {
      pregunta: '¿Qué hormona está relacionada con algunos tipos de cáncer de mama?',
      opciones: ['Insulina', 'Estrógeno', 'Adrenalina', 'Melatonina'],
      respuestaCorrecta: 1,
    },
    {
      pregunta: '¿Qué tipo de ropa se recomienda para el autoexamen?',
      opciones: [
        'Ropa ajustada',
        'Sin ropa frente al espejo',
        'Con sostén deportivo',
        'Con camiseta ligera',
      ],
      respuestaCorrecta: 1,
    },
    {
      pregunta: '¿Cuál es el objetivo principal de RosaApp?',
      opciones: [
        'Promover el autocuidado y detección temprana',
        'Vender productos médicos',
        'Hacer seguimiento médico profesional',
        'Entretenimiento y ocio',
      ],
      respuestaCorrecta: 0,
    },
    {
      pregunta: '¿Cuánto tiempo suele durar un autoexamen de mama?',
      opciones: ['1 hora', '10 minutos', '30 minutos', 'Depende del día'],
      respuestaCorrecta: 1,
    },
    {
      pregunta: '¿Qué se debe observar frente al espejo durante el autoexamen?',
      opciones: [
        'Cambio de color, tamaño o forma en los senos',
        'Solo el pezón',
        'La parte inferior del abdomen',
        'Las manos y brazos',
      ],
      respuestaCorrecta: 0,
    },
    {
      pregunta: 'Las mujeres blancas son ligeramente más propensas a tener cáncer de mama',
      opciones: [
        'Verdadero',
        'Falso',
      ],
      respuestaCorrecta: 0,
    },
  ];

  preguntas: any[] = [];
  indiceActual = 0;
  respuestaSeleccionada: number | null = null;
  mostrarRespuesta = false;
  puntaje = 0;
  quizTerminado = false;
  mensajeFinal = '';
  usuarioId: string | null = null;

  constructor(private supabaseService: SupabaseService) {}

  ngOnInit() {
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
    if (usuario && usuario.id) {
      this.usuarioId = usuario.id;
    }

    this.generarPreguntasAleatorias();
  }

  generarPreguntasAleatorias() {
    // Mezclamos todas las preguntas y seleccionamos las primeras 10
    const mezcladas = this.todasLasPreguntas.sort(() => Math.random() - 0.5);
    this.preguntas = mezcladas.slice(0, 10);
  }

  seleccionarRespuesta(indice: number) {
    if (!this.mostrarRespuesta) {
      this.respuestaSeleccionada = indice;
      this.mostrarRespuesta = true;

      if (indice === this.preguntas[this.indiceActual].respuestaCorrecta) {
        this.puntaje++;
      }
    }
  }

  siguientePregunta() {
    if (this.indiceActual < this.preguntas.length - 1) {
      this.indiceActual++;
      this.mostrarRespuesta = false;
      this.respuestaSeleccionada = null;
    } else {
      this.terminarQuiz();
    }
  }

  async terminarQuiz() {
    this.quizTerminado = true;

    if (this.puntaje === this.preguntas.length) {
      this.mensajeFinal = '¡Increíble! Has respondido todo correctamente. ¡Eres un ejemplo Rosa!';
    } else if (this.puntaje >= 7) {
      this.mensajeFinal = '¡Muy bien! Conoces mucho sobre autocuidado.';
    } else if (this.puntaje >= 4) {
      this.mensajeFinal = 'Buen intento sigue aprendiendo con RosaApp.';
    } else {
      this.mensajeFinal = 'No te desanimes, inténtalo de nuevo y mejora tu conocimiento.';
    }

    if (this.usuarioId) {
      const { error } = await this.supabaseService.guardarResultadoQuiz(
        this.usuarioId,
        this.puntaje,
        this.preguntas.length
      );
      if (error) console.error('Error al guardar resultado:', error.message);
    }
  }

  reiniciarQuiz() {
    this.indiceActual = 0;
    this.puntaje = 0;
    this.quizTerminado = false;
    this.mostrarRespuesta = false;
    this.respuestaSeleccionada = null;
    this.generarPreguntasAleatorias(); // 🔁 Nuevas preguntas aleatorias
  }
  volver() {
    window.history.back();
  }
}

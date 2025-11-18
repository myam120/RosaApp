import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('../app/login/login.page').then(m => m.LoginPage)
  },
  {
    path: 'register',
    loadComponent: () => import('../app/register/register.page').then(m => m.RegisterPage)
  },
  {
    path: 'reset-password',
    loadComponent: () => import('../app/reset-password/reset-password.page').then(m => m.ResetPasswordPage)
  },
  {
    path: 'home',
    loadComponent: () => import('../app/home/home.page').then(m => m.HomePage)
  },
  {
    path: 'tutorial',
    loadComponent: () => import('../app/tutorial/tutorial.page').then(m => m.TutorialPage)
  },
  {
    path: 'recordatorios',
    loadComponent: () => import('../app/recordatorios/recordatorios.page').then(m => m.RecordatoriosPage)
  },
  {
    path: 'perfil',
    loadComponent: () => import('../app/perfil/perfil.page').then(m => m.PerfilPage)
  },
  {
  path: 'informacion',
  loadComponent: () => import('../app/informacion/informacion.page').then(m => m.InformacionPage)
  },
  {
    path: 'tips',
    loadComponent: () => import('../app/tips/tips.page').then(m => m.TipsPage)
  },
  {
    path: 'chatbot',
    loadComponent: () => import('../app/chatbot/chatbot.page').then(m => m.ChatbotPage)
  },
  {
    path: 'consejos',
    loadComponent: () => import('../app/consejos/consejos.page').then(m => m.ConsejosPage)
  },
  {
    path: 'nutricion',
    loadComponent: () => import('../app/nutricion/nutricion.page').then(m => m.NutricionPage)
  },
  {
    path: 'ejercicio',
    loadComponent: () => import('../app/ejercicio/ejercicio.page').then(m => m.EjercicioPage)
  },
  {
    path: 'quiz',
    loadComponent: () => import('../app/quiz/quiz.page').then(m => m.QuizPage)
  },
  {
    path: 'otros',
    loadComponent: () => import('../app/otros/otros.page').then(m => m.OtrosPage)
  },
  {
    path: 'comentarios',
    loadComponent: () => import('../app/comentarios/comentarios.page').then(m => m.ComentariosPage)
  },
  {
    path: 'resultados',
    loadComponent: () => import('../app/resultados/resultados.page').then(m => m.ResultadosPage)
  },
  {
    path: 'centros-diagnostico',
    loadComponent: () => import('../app/centros-diagnostico/centros-diagnostico.page').then(m => m.CentrosDiagnosticoPage)
  }

];

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {
  title = 'portafolio-matias';
  
  // Variable para saber si estamos en modo oscuro o no
  isDarkMode = false;

  // Esta función se ejecuta automáticamente al cargar la página
  ngOnInit() {
    // Revisa si el usuario ya había elegido modo oscuro antes
    const theme = localStorage.getItem('theme');
    if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      this.isDarkMode = true;
      document.documentElement.classList.add('dark');
    }
  }

  // Función que se ejecuta al hacer clic en el botón
  toggleTheme() {
    this.isDarkMode = !this.isDarkMode; // Cambia de true a false o viceversa
    
    if (this.isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark'); // Guarda la preferencia
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light'); // Guarda la preferencia
    }
  }
}
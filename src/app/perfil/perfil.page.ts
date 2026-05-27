import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: false,
})
export class PerfilPage implements OnInit {

  usuario: any = null; // Aquí guardamos los datos del usuario

  constructor(private router: Router) {}

  ngOnInit() {
    // Traer usuario desde localStorage
    const user = localStorage.getItem('usuarioActivo');
    if (user) {
      this.usuario = JSON.parse(user);
    }
  }

  // 🔒 Cerrar sesión
  logout() {
    localStorage.removeItem('sesionActiva');
    localStorage.removeItem('usuarioActivo');
    localStorage.removeItem('usuarioVerificado'); // si usas verificación 2FA
    this.router.navigate(['/login']); // redirige al login
  }
}
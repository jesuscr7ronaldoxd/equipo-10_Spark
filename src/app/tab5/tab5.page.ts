import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tab5',
  templateUrl: './tab5.page.html',
  styleUrls: ['./tab5.page.scss'],
  standalone: false,
})
export class Tab5Page implements OnInit {

  usuario: string = '';
  correo: string = '';
  fotoPerfil: string = 'https://i.pravatar.cc/150?img=12';

  @ViewChild('fileInput') fileInput!: ElementRef;

  constructor(private router: Router) {}

  ngOnInit() {

    const usuarioGuardado = localStorage.getItem('usuarioActivo');

    if (usuarioGuardado) {

      const datos = JSON.parse(usuarioGuardado);

      this.usuario = datos.nombre;
      this.correo = datos.correo;

      if (datos.foto) {
        this.fotoPerfil = datos.foto;
      }

    }

  }

  // abrir selector de imagen
  seleccionarFoto() {
    this.fileInput.nativeElement.click();
  }

  // cargar foto
  cargarFoto(event: any) {

    const archivo = event.target.files[0];

    if (!archivo) return;

    const lector = new FileReader();

    lector.onload = () => {

      this.fotoPerfil = lector.result as string;

      const usuarioGuardado = JSON.parse(localStorage.getItem('usuarioActivo') || '{}');

      usuarioGuardado.foto = this.fotoPerfil;

      localStorage.setItem('usuarioActivo', JSON.stringify(usuarioGuardado));

    };

    lector.readAsDataURL(archivo);

  }

  // cerrar sesión
  logout(){

    localStorage.removeItem('sesionActiva');
    localStorage.removeItem('usuarioActivo');

    this.router.navigate(['/login']);

  }

}
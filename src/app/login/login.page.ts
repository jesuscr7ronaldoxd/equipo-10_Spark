import { Component } from '@angular/core';
import { Router } from '@angular/router';

// 🔥 Firebase
import { getAuth, GoogleAuthProvider, signInWithCredential } from 'firebase/auth';
import { SocialLogin } from '@capgo/capacitor-social-login';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage {

  esRegistro: boolean = false;
  verPassword: boolean = false;

  // 🧑 DATOS
  primerNombre = '';
  segundoNombre = '';
  apellidoPaterno = '';
  apellidoMaterno = '';
  correo = '';
  password = '';
  edad = '';
  sexo = '';

  // 🔐 MFA
  mostrarMFA: boolean = false;
  codigoMFA: string = '';

  constructor(private router: Router) { }

  // 👁 PASSWORD
  togglePassword() {
    this.verPassword = !this.verPassword;
  }

  // 🔁 CAMBIAR LOGIN / REGISTRO
  toggleModo() {
    this.esRegistro = !this.esRegistro;
  }

  // 🧪 SOLO LETRAS
  validarNombre(event: any) {
    const input = event.target.value.replace(/[^a-zA-Z ]/g, '');
    event.target.value = input;
  }

  // 🧪 SOLO NÚMEROS
  validarEdad(event: any) {
    const input = event.target.value.replace(/[^0-9]/g, '');
    event.target.value = input;
  }

  // 🔐 LOGIN + 2FA
  async login() {
    if (!this.correo || !this.password) {
      alert('Completa los campos ❌');
      return;
    }

    try {
      const res = await fetch('http://localhost:3000/api/send-2fa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },

        // 🔥 IMPORTANTE: backend usa email
        body: JSON.stringify({ email: this.correo })
      });

      const data = await res.json();

      if (data.ok) {
        alert('Código enviado 📧');
        this.mostrarMFA = true;
      } else {
        alert('Error al enviar código ❌');
      }

    } catch (error) {
      console.error(error);
      alert('Error de conexión con el servidor ❌');
    }
  }

  // 📲 VERIFICAR 2FA
  async verificarMFA() {
    if (!this.codigoMFA) {
      alert('Ingresa el código ❌');
      return;
    }

    try {
      const res = await fetch('http://localhost:3000/api/verify-2fa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },

        body: JSON.stringify({
          email: this.correo,
          codigo: this.codigoMFA
        })
      });

      const data = await res.json();

      if (data.ok) {

        const usuario = {
          nombre: 'Usuario',
          correo: this.correo
        };

        localStorage.setItem('usuarioActivo', JSON.stringify(usuario));
        localStorage.setItem('sesionActiva', 'true');

        alert('Login exitoso ✅');
        this.router.navigate(['/']);

      } else {
        alert('Código incorrecto ❌');
      }

    } catch (error) {
      console.error(error);
      alert('Error de conexión al verificar código ❌');
    }
  }

  // ❌ CANCELAR MFA
  cancelarMFA() {
    this.mostrarMFA = false;
    this.codigoMFA = '';
  }

  // 📝 REGISTRO (GUARDA DATOS EN BD)
  async registrar() {
    if (this.correo && this.password) {

      const datosUsuario = {
        primerNombre: this.primerNombre,
        segundoNombre: this.segundoNombre,
        apellidoPaterno: this.apellidoPaterno,
        apellidoMaterno: this.apellidoMaterno,
        correo: this.correo,
        password: this.password,
        edad: this.edad,
        sexo: this.sexo
      };

      try {
        const res = await fetch('http://localhost:3000/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(datosUsuario)
        });
        const data = await res.json();

        if (data.ok) {
          alert('¡Usuario registrado correctamente en la base de datos! ✅');
          
          // Guardar localmente también para persistencia rápida
          localStorage.setItem('usuarioActivo', JSON.stringify({
            nombre: this.primerNombre || 'Usuario',
            correo: this.correo
          }));

          // Cambiar a pantalla de login
          this.esRegistro = false;
        } else {
          alert('Error: ' + data.message + ' ❌');
        }
      } catch (error) {
        console.error(error);
        alert('Error de conexión al registrar ❌');
      }

    } else {
      alert('Completa los campos obligatorios ❌');
    }
  }

  // 🔴 LOGIN GOOGLE (MODIFICADO PARA APK/NATIVO)
  async loginGoogle() {
    const auth = getAuth();

    try {
      // 1. Iniciar sesión con el plugin nativo
      const result = await SocialLogin.login({
        provider: 'google',
        options: {
          scopes: ['email', 'profile']
        }
      });

      if ((result.result as any).idToken) {
        // 2. Crear credencial de Firebase con el token recibido
        const credential = GoogleAuthProvider.credential((result.result as any).idToken);
        
        // 3. Autenticar en Firebase
        const userCredential = await signInWithCredential(auth, credential);
        const user = userCredential.user;

        const usuario = {
          nombre: user.displayName || 'Usuario Google',
          correo: user.email
        };

        localStorage.setItem('usuarioActivo', JSON.stringify(usuario));
        localStorage.setItem('sesionActiva', 'true');

        alert('Login con Google nativo exitoso 🔥');
        this.router.navigate(['/']);
      } else {
        alert('No se obtuvo el token de Google ❌');
      }

    } catch (error: any) {
      console.error(error);
      alert('Error con Google Nativo ❌: ' + error.message);
    }
  }
}
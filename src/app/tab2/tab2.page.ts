import { Component } from '@angular/core';

@Component({
  selector: 'app-tab2',
  templateUrl: './tab2.page.html',
  styleUrls: ['./tab2.page.scss'],
  standalone: false
})
export class Tab2Page {

  // Mostrar / ocultar formulario
  showNewCitas: boolean = false;

  // Opciones de especialidad
  specialties: string[] = [
    'Cardiología',
    'Medicina General',
    'Neurología'
  ];

  // Opciones de doctores
  doctors: string[] = [
    'Dra. Carmen Silva',
    'Dr. Roberto Méndez'
  ];

  // Horarios disponibles
  times: string[] = [
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '02:00 PM',
    '03:30 PM'
  ];

  // Tipo de cita
  types: string[] = [
    'Videollamada',
    'Consultorio'
  ];

  // Lista de citas
  citas: any[] = [];

  // Modelo de nueva cita
  newAppointment = {
    specialty: '',
    doctor: '',
    date: '',
    time: '',
    type: ''
  };

  constructor() {}

  // Guardar cita
  addAppointment() {

    // Validación simple
    if (
      !this.newAppointment.specialty ||
      !this.newAppointment.doctor ||
      !this.newAppointment.date ||
      !this.newAppointment.time ||
      !this.newAppointment.type
    ) {
      alert('Por favor completa todos los campos');
      return;
    }

    // Guardar en lista
    this.citas.push({ ...this.newAppointment });

    console.log('Cita guardada:', this.citas);

    // Limpiar formulario
    this.newAppointment = {
      specialty: '',
      doctor: '',
      date: '',
      time: '',
      type: ''
    };

    // Cerrar formulario
    this.showNewCitas = false;
  }

  // Cancelar
  cancelNewAppointment() {
    this.showNewCitas = false;
  }

}
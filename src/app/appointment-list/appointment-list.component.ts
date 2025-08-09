import { Component, OnInit } from '@angular/core';
import { Appointment } from '../models/appointment';

@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css'],
})
export class AppointmentListComponent implements OnInit {
  appointmentDate = new Date();
  appointmentTitle = '';

  appointment: Appointment[] = [];

  ngOnInit(): void {
    const saveAppointment = localStorage.getItem('appointment');
    this.appointment = saveAppointment?.length
      ? JSON.parse(saveAppointment)
      : [];
  }

  onAdd() {
    if (this.appointmentTitle.trim().length && this.appointmentDate) {
      const newAppointment: Appointment = {
        id: Date.now(),
        title: this.appointmentTitle,
        date: this.appointmentDate,
      };
      this.appointment.push(newAppointment);
      localStorage.setItem('appointment', JSON.stringify(this.appointment));
      this.appointmentTitle = '';
      this.appointmentDate = new Date();
    }
  }

  onDelete(index: number) {
    this.appointment.splice(index, 1);
    localStorage.setItem('appointment', JSON.stringify(this.appointment));
  }
}

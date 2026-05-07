import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../services/admin';

@Component({
  selector: 'app-get-bookings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './get-bookings.html',
  styleUrls: ['./get-bookings.css']
})
export class GetBookingsComponent {

  isSpinning = false;
  bookedCars: any;

  constructor(private service: AdminService) {
    this.getBookings();
  }

  getBookings() {
    this.isSpinning = true;
    this.service.getBookings().subscribe((res) => {
      this.bookedCars = res;
      this.isSpinning = false;
    });
  }

  changeBookingStatus(bookingId: number, status: string) {
    this.isSpinning = true;
    this.service.changeStatus(bookingId, status).subscribe(
      () => {
        this.isSpinning = false;
        this.getBookings();
        alert("Status changed successfully");
      },
      () => {
        this.isSpinning = false;
        alert("Something went wrong");
      }
    );
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomerService } from '../../services/customer';

@Component({
  selector: 'app-get-bookings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './get-bookings.html',
  styleUrls: ['./get-bookings.css']
})
export class GetBookingsComponent {

  isSpinning = false;
  bookedCars: any[] = [];

  constructor(private service: CustomerService) {
    this.getBookings();
  }

  getBookings() {
    this.isSpinning = true;
    this.service.getBookingsByUserId().subscribe(
      (res) => {
        this.bookedCars = res;
        this.isSpinning = false;
      },
      () => {
        this.isSpinning = false;
        alert("Failed to fetch bookings. Please try again.");
      }
    );
  }
}

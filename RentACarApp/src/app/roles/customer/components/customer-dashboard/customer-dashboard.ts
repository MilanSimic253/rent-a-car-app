import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomerService } from '../../services/customer';
import { RouterModule } from '@angular/router';
import { Car } from '../../../../auth/model/car';

@Component({
  selector: 'app-customer-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './customer-dashboard.html',
  styleUrls: ['./customer-dashboard.css']
})
export class CustomerDashboardComponent {

  cars: Car[] = [];

  constructor(private customerService: CustomerService) {
    this.getAllCars();
  }

  getAllCars() {
    this.cars = [];
    this.customerService.getAlCars().subscribe((res: Car[]) => {
      res.forEach((element: Car) => {
        element.processedImg = 'data:image/jpeg;base64,' + element.returnedImage;
        this.cars.push(element);
      });
    });
  }
}

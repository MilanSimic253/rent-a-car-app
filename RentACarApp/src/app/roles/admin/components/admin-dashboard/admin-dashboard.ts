import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../services/admin';
import { Car } from '../../../../auth/model/car';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css']
})
export class AdminDashboardComponent {

  cars: Car[] = [];

  constructor(private adminService: AdminService) {
    this.getAllCars();
  }

  getAllCars() {
    this.cars = [];
    this.adminService.getAlCars().subscribe((res: Car[]) => {
      res.forEach((element: Car) => {
        element.processedImg = 'data:image/jpeg;base64,' + element.returnedImage;
        this.cars.push(element);
      });
    });
  }

  deleteCar(id: number) {
    if (!confirm("Are you sure you want to delete this car?")) {
      return;
    }

    this.adminService.deleteCar(id).subscribe(
      () => {
        alert("Car deleted successfully!");
        this.getAllCars();
      },
      () => alert("Error while deleting the car.")
    );
  }
}

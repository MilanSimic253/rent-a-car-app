import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomerService } from '../../services/customer';
import { ActivatedRoute } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StorageService } from '../../../../auth/services/storage/storage';


@Component({
  selector: 'app-book-car',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './book-car.html',
  styleUrls: ['./book-car.css']
})
export class BookCarComponent {

  car: any;
  carId: number;
  bookACarForm: FormGroup;
  isSpinning = false;

  constructor(
    private customerService: CustomerService,
    private activated: ActivatedRoute,
    private fb: FormBuilder
  ) {
    this.carId = Number(this.activated.snapshot.params['id']);
    this.bookACarForm = this.fb.group({
      fromDate: [null, Validators.required],
      toDate: [null, Validators.required]
    });
    this.getCarById();
  }

  getCarById() {
    this.customerService.getCarById(this.carId).subscribe((res) => {
      res.processedImg = 'data:image/jpeg;base64,' + res.returnedImage;
      this.car = res;
    });
  }

  bookCar(formData: any) {
    if (!formData.fromDate || !formData.toDate) {
      alert("Please select both From and To dates.");
      return;
    }

    this.isSpinning = true;
    const obj = {
      fromDate: formData.fromDate,
      toDate: formData.toDate,
      userId: StorageService.getUserId()
    };

    this.customerService.bookACar(this.carId, obj).subscribe(
      (res) => {
        this.isSpinning = false;
        alert("Car booked successfully!");
      },
      () => {
        this.isSpinning = false;
        alert("Something went wrong. Please try again.");
      }
    );
  }
}

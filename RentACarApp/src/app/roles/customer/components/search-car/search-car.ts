import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { CustomerService } from '../../services/customer';

@Component({
  selector: 'app-search-car',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './search-car.html',
  styleUrls: ['./search-car.css']
})
export class SearchCarComponent {

  cars: any[] = [];
  isSpinning = false;
  validateForm: FormGroup;

  listOfBrands = ["BMW", "AUDI", "FERRARI", "TESLA", "VOLVO", "TOYOTA", "HONDA", "FORD", "NISSAN", "HYUNDAI", "LEXUS", "KIA"];
  listOfType = ["Petrol", "Hybrid", "Diesel", "Electric", "CNG"];
  listOfColor = ["Red", "White", "Blue", "Black", "Orange", "Grey", "Silver"];
  listOfTransmission = ["Manual", "Automatic"];

  constructor(private fb: FormBuilder, private customerService: CustomerService) {
    this.validateForm = this.fb.group({
      brand: [null],
      type: [null],
      color: [null],
      transmission: [null],
    });
  }

  searchCar() {
    this.isSpinning = true;
    this.cars = [];
    this.customerService.searchCar(this.validateForm.value).subscribe(
      (res: any) => {
        res.carDtoList.forEach((element: any) => {
          element.processedImg = 'data:image/jpeg;base64,' + element.returnedImage;
          this.cars.push(element);
        });
        this.isSpinning = false;
      },
      () => {
        this.isSpinning = false;
        alert("Error while searching cars!");
      }
    );
  }
}

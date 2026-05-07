import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../services/admin';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-car',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './update-car.html',
  styleUrls: ['./update-car.css']
})
export class UpdateCarComponent implements OnInit {

  carId!: number;
  updateForm!: FormGroup;

  isSpinning = false;
  listOfBrands = ["BMW", "AUDI", "FERRARI", "TESLA", "VOLVO", "TOYOTA", "HONDA", "FORD", "NISSAN", "HYUNDAI", "LEXUS", "KIA"];
  listOfType = ["Petrol", "Hybrid", "Diesel", "Electric", "CNG"];
  listOfColor = ["Red", "White", "Blue", "Black", "Orange", "Grey", "Silver"];
  listOfTransmission = ["Manual", "Automatic"];

  selectedFile: File | null = null;
  imagePreview: string | ArrayBuffer | null = null;
  imageChanged = false;
  existingImage: string | null = null;

  constructor(
    private service: AdminService,
    private activatedRoute: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit() {
    this.carId = Number(this.activatedRoute.snapshot.params['id']);

    this.updateForm = this.fb.group({
      name: [null, Validators.required],
      brand: [null, Validators.required],
      type: [null, Validators.required],
      transmission: [null, Validators.required],
      color: [null, Validators.required],
      price: [null, Validators.required],
      description: [null, Validators.required],
      modelYear: [null, Validators.required],
    });

    this.getCarById();
  }

  getCarById() {
    this.service.getCarById(this.carId).subscribe((res) => {
      this.existingImage = 'data:image/jpeg;base64,' + res.returnedImage;
      this.updateForm.patchValue(res);
    });
  }

  updateCar() {
    this.isSpinning = true;
    const formData = new FormData();

    if (this.imageChanged && this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    formData.append('brand', this.updateForm.get('brand')!.value);
    formData.append('name', this.updateForm.get('name')!.value);
    formData.append('type', this.updateForm.get('type')!.value);
    formData.append('color', this.updateForm.get('color')!.value);
    formData.append('modelYear', this.updateForm.get('modelYear')!.value);
    formData.append('transmission', this.updateForm.get('transmission')!.value);
    formData.append('description', this.updateForm.get('description')!.value);
    formData.append('price', this.updateForm.get('price')!.value);

    this.service.updateCar(this.carId, formData).subscribe(
      () => {
        this.isSpinning = false;
        alert("Success: Car updated successfully!");
        this.router.navigateByUrl("/admin/dashboard");
      },
      () => {
        this.isSpinning = false;
        alert("Error while updating the car.");
      }
    );
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
    this.imageChanged = true;
    this.existingImage = null;
    this.previewImage();
  }

  previewImage() {
    const reader = new FileReader();
    reader.onload = () => (this.imagePreview = reader.result);
    reader.readAsDataURL(this.selectedFile!);
  }
}

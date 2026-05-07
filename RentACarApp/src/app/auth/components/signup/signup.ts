import { Component } from '@angular/core';
import { FormBuilder, Validators, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth/auth';

@Component({
  selector: 'app-signup',
  standalone: true,
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'],
  imports: [ReactiveFormsModule, RouterLink]
})
export class SignupComponent {

  isSpinning: boolean = false;
  signupForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.signupForm = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      name: [null, [Validators.required]],
      password: [null, [Validators.required]],
      confirmPassword: [
        null,
        [Validators.required, this.confirmationValidate.bind(this)]
      ]
    });
  }

  confirmationValidate(control: FormControl): { [s: string]: boolean } | null {
    if (!control.value) {
      return { required: true };
    } else if (control.value !== this.signupForm.controls['password']!.value) {
      return { confirm: true };
    }
    return null;
  }

  signup() {
    console.log(this.signupForm.value);
    this.isSpinning = true;

    this.authService.register(this.signupForm.value).subscribe({
      next: (res) => {
        console.log(res);
        this.isSpinning = false;
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error(err);
        this.isSpinning = false;
      }
    });
  }
}

import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CustomerService } from '../customerService';
import { Customer } from '../Models/customer';
import { MATERIAL_IMPORTS } from '../../material';

@Component({
  selector: 'app-customer-form',
  imports: [MATERIAL_IMPORTS, ReactiveFormsModule],
  templateUrl: './customer-form.html',
  styleUrl: './customer-form.css',
})
export class CustomerForm {
  @Output() created = new EventEmitter<void>();
  form: FormGroup;

  constructor(private fb: FormBuilder, private svc: CustomerService) {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required, Validators.pattern(/^\+?[1-9]\d{1,14}$/)],
      address: ['', Validators.required],
    });
  }

  submit() {
    if (!this.form.valid) return;
    const emp: Customer = this.form.value;
    this.svc.create(emp).subscribe(() => {
      this.form.reset();
      this.created.emit();
    });
  }
}

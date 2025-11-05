import { Component } from '@angular/core';
import { MATERIAL_IMPORTS } from '../../material';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Customer } from '../Models/customer';
import { CustomerService } from '../customerService';
import { OnInit } from '@angular/core';
import { CustomerForm } from '../customer-form/customer-form';

@Component({
  selector: 'app-customer-list',
  imports: [MATERIAL_IMPORTS, CustomerForm],
  templateUrl: './customer-list.html',
  styleUrl: './customer-list.css',
})
export class CustomerList implements OnInit {
  customers: Customer[] = [];
  filtered: Customer[] = [];
  search: string = '';
  sortColumn: keyof Customer | '' = '';
  sortAsc: boolean = true;
  editingId: number | null = null;
  editForm!: FormGroup;
  displayedColumns: string[] = [
    'firstName',
    'lastName',
    'email',
    'phone',
    'address',
    'actions',
  ];

  constructor(private fb: FormBuilder, private customerService: CustomerService) {}

  ngOnInit() {
    this.load();
    this.editForm = this.fb.group({
      firstName: [''],
      lastName: [''],
      email: [''],
      phone: [''],
      address: [''],
    });
  }

  load() {
    this.customerService.list().subscribe((list) => {
      this.customers = list;
      this.applyFilterAndSort();
    });
  }

    applyFilterAndSort() {
    const q = this.search.toLowerCase();
    this.filtered = this.customers.filter((e) =>
      `${e.firstName} ${e.lastName}`.toLowerCase().includes(q)
    );
    if (this.sortColumn) {
      this.filtered.sort((a: any, b: any) => {
        const av = a[this.sortColumn] ?? '';
        const bv = b[this.sortColumn] ?? '';
        if (av < bv) return this.sortAsc ? -1 : 1;
        if (av > bv) return this.sortAsc ? 1 : -1;
        return 0;
      });
    }
  }

    onSearchChange() {
    this.applyFilterAndSort();
  }

  toggleSort(col: keyof Customer) {
    if (this.sortColumn === col) this.sortAsc = !this.sortAsc;
    else {
      this.sortColumn = col;
      this.sortAsc = true;
    }
    this.applyFilterAndSort();
  }

  deleteCustomer(id?: number) {
    if (!id) return;
    if (!confirm('Delete this customer?')) return;
    this.customerService.delete(id).subscribe(() => this.load());
  }

  startEdit(customer: Customer) {
    this.editingId = customer.id ?? null;
    this.editForm.patchValue(customer);
  }

  cancelEdit() {
    this.editingId = null;
  }

  saveEdit() {
    const val = this.editForm.value as Customer;
    if (!val.id) return;
    this.customerService.update(val).subscribe(() => {
      this.editingId = null;
      this.load();
    });
  }

}

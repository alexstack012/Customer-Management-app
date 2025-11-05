import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Customer } from './Models/customer';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private base = 'http://localhost:3001/customers';

  constructor(private http: HttpClient) {}

  list(): Observable<Customer[]> {
    return this.http.get<Customer[]>(this.base);
  }
  get(id: number) {
    return this.http.get<Customer>(`${this.base}/${id}`);
  }
  create(customer: Customer) {
    return this.http.post<Customer>(this.base, customer);
  }
  update(customer: Customer) {
    return this.http.put<Customer>(`${this.base}/${customer.id}`, customer);
  }
  delete(id: number) {
    return this.http.delete(`${this.base}/${id}`);
  }
}

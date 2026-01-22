import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Car_API_Response, CarModel } from '../models/car';

@Injectable({
  providedIn: 'root',
})
export class Vehicle {
  private http= inject(HttpClient);
  private apiUrl= "https://freeapi.miniprojectideas.com/api/CarRentalApp/";

  getCar(){
    return this.http.get<Car_API_Response>(`${this.apiUrl}GetCars`);
  }
  createCar(car: CarModel){
    return this.http.post<Car_API_Response>(`${this.apiUrl}CreateNewCar`,car);
  }
  updateCar(car: CarModel){
    return this.http.put<Car_API_Response>(`${this.apiUrl}UpdateCar`,car);
  }
  deleteCarById(cardId: number){
    return this.http.delete<Car_API_Response>(`${this.apiUrl}DeleteCarByCarId?carId=${cardId}`);
  }
  
}

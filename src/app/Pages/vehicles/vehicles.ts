import { Component, inject, OnInit } from '@angular/core';
import { Car_API_Response, CarModel } from '../../models/car';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-vehicles',
  imports: [FormsModule],
  templateUrl: './vehicles.html',
  styleUrl: './vehicles.css',
})
export class Vehicles implements OnInit {
  newCarObject: CarModel;
  http = inject(HttpClient);
  carList: CarModel[] = [];

  constructor() {
    this.newCarObject = new CarModel();
  }
  ngOnInit(): void {
    this.getCallCars();
  }
  getCallCars() {
    this.http.get<Car_API_Response>('https://freeapi.miniprojectideas.com/api/CarRentalApp/GetCars').subscribe((res: Car_API_Response) => {
      this.carList = res.data;
    });
  }

  onSaveCar() {
    this.http.post<Car_API_Response>('https://freeapi.miniprojectideas.com/api/CarRentalApp/CreateNewCar', this.newCarObject).subscribe((res: Car_API_Response) => {
      if (res.result) {
        alert('Car Saved Successfully');
        this.newCarObject = new CarModel();
        this.getCallCars();
      }
      else {
        alert(res.message);
      }
    });
  }
  onUpdateCar() {
    this.http.put<Car_API_Response>('https://freeapi.miniprojectideas.com/api/CarRentalApp/UpdateCar'
      , this.newCarObject).subscribe((res: Car_API_Response) => {
        if (res.result) {
          alert('Car Updated Successfully');
          this.newCarObject = new CarModel();
          this.getCallCars();
        }
        else {
          alert(res.message);
        }
      });
  }
    onDeleteCarById(id: number) {
    this.http.delete<Car_API_Response>('https://freeapi.miniprojectideas.com/api/CarRentalApp/DeleteCarbyCarId?carid='+id).subscribe((res: Car_API_Response) => {
        if (res.result) {
          alert('Car Deleted Successfully');
          this.newCarObject = new CarModel();
          this.getCallCars();
        }
        else {
          alert(res.message);
        }
      });
  }
  onEdit(data: CarModel) {
    this.newCarObject = data;
  }
}

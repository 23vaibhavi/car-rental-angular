import { Component, inject } from '@angular/core';
import { Car_API_Response, CarModel } from '../../models/car';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-vehicles',
  imports: [FormsModule],
  templateUrl: './vehicles.html',
  styleUrl: './vehicles.css',
})
export class Vehicles {
  newCarObject: CarModel;
  constructor() {
    this.newCarObject = new CarModel();
  }

  http = inject(HttpClient);

  onSaveCar() {
    debugger;
    this.http.post<Car_API_Response>('https://freeapi.miniprojectideas.com/api/CarRentalApp/CreateNewCar', this.newCarObject).subscribe((res: Car_API_Response) => {
      debugger;
      if (res.result) {
        alert('Car Saved Successfully');
      }
      else {
        alert(res.message);
      }
    });
  }
}

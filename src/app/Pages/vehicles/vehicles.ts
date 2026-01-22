import { Component, inject, OnInit } from '@angular/core';
import { Car_API_Response, CarModel } from '../../models/car';
import { FormsModule } from '@angular/forms';
import { Vehicle } from '../../services/vehicle';
declare var bootstrap: any;
@Component({
  selector: 'app-vehicles',
  imports: [FormsModule],
  templateUrl: './vehicles.html',
  styleUrl: './vehicles.css',
})

export class Vehicles implements OnInit {
  newCarObject: CarModel;
  carList: CarModel[] = [];

  private vehicleService = inject(Vehicle);

  constructor() {
    this.newCarObject = new CarModel();
  }
  ngOnInit(): void {
    this.loadCars();
  }

  loadCars() {
    this.vehicleService.getCar().subscribe((res: Car_API_Response) => {
      this.carList = res.data ?? [];
    });
  }

  onSaveCar() {
    this.vehicleService.createCar(this.newCarObject).subscribe((res: Car_API_Response) => {
      if (res.result) {
        alert('Car Created Successfully');
        this.resetForm();
        this.loadCars();
        this.closeModal();
      }
      else {
        alert(res.message);
      }
    });
  }
  onUpdateCar() {
    this.vehicleService.updateCar(this.newCarObject).subscribe((res: Car_API_Response) => {
      if (res.result) {
        alert('Car Updated Succesfully');
        this.resetForm();
        this.loadCars();
        this.closeModal();
      }
      else {
        alert(res.message);
      }
    });
  }
  onDeleteCarById(id: number) {
    this.vehicleService.deleteCarById(id).subscribe((res: Car_API_Response)=>{
      if(res.result){
        alert('Car Deleted Successfully');
        this.loadCars();
      }
      else{
        alert(res.message);
      }
    });
  }
  resetForm(){
    this.newCarObject = new CarModel();
  }
  onEdit(data: CarModel) {
 this.newCarObject = { ...data };
  }

 closeModal() {
    const modalEl = document.getElementById('vehicleModal');
    if (modalEl) {
      const modalInstance = bootstrap.Modal.getInstance(modalEl);
      modalInstance?.hide();
    }
  }
}

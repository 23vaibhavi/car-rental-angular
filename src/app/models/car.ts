export class CarModel{
  "carId": 0;
  "brand": String;
  "model": String;
  "year": 0;
  "color": String;
  "dailyRate": 0;
  "carImage": String;
  "regNo": String

  constructor(){
    this.carId=0;
    this.brand='';
    this.model='';
    this.year=0;
    this.color='';
    this.dailyRate=0;
    this.carImage='';
    this.regNo='';
  }
}

export interface Car_API_Response{
    message: String;
    result: boolean;
    data: any;
}
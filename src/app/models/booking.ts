export class BookingModel {
    customerName: string;
    customerCity: string;
    mobileNo: string;
    email: string;
    bookingId: 0;
    carId: 0;
    bookingDate: string;
    discount: 0;
    totalBillAmount: 0;

    constructor() {
        this.customerName = '';
        this.customerCity = '';
        this.mobileNo = '';
        this.email = '';
        this.bookingId = 0;
        this.carId = 0;
        this.bookingDate = '';
        this.discount = 0;
        this.totalBillAmount = 0;
    }
}

export interface Booking_API_Response {
    message: string;
    result: boolean;
    data: string;
}

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginObject: any = {
    userName: '',
    password:''
  }
  router = inject(Router);
  onLogin(){
    if(this.loginObject.userName==="admin@gmail.com" && this.loginObject.password === 'admin123'){
      this.router.navigateByUrl('/dashboard');
    }else{
      alert("Wrong Credentials");
    }
  }
}

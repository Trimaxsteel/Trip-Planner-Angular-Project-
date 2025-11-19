import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-component-a',
  templateUrl: './component-a.component.html',
  styleUrls: ['./component-a.component.css']
})
export class ComponentAComponent implements OnInit {
  //object to hold login data
logindata ={
  username:"",
  password:""
}

  constructor(
    private route:Router
  ) { }

  ngOnInit(): void {
  }
  //function to handle login
  loginuser()
  {
    if(this.logindata.username==="admin" && this.logindata.password==="admin123"){
      this.route.navigate(['home'])
     
    }
    else{
      alert("Invalid Credentials")
    }
  }
}

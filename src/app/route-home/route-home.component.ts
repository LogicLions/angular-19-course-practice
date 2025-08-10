import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-route-home',
  imports: [RouterLink],
  templateUrl: './route-home.component.html',
  styleUrl: './route-home.component.css'
})
export class RouteHomeComponent {

  constructor(private router:Router){};

  users = [
    {
      id:1,
      name:'Amar',
      age:45
    },
    {
      id:2,
      name:'Akbar',
      age:40
    },
    {
      id:3,
      name:'Anthony',
      age:35
    }
  ];

  // pass data from button
  // goToProfile(){
  //   this.router.navigate(['profile'], {queryParams:{name:'abc'}});
  // }
}

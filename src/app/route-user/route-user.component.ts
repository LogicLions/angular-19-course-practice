import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-route-user',
  imports: [],
  templateUrl: './route-user.component.html',
  styleUrl: './route-user.component.css'
})
export class RouteUserComponent {
  constructor(private route:ActivatedRoute){}
  name:string|null = "";

  ngOnInit()
  {
    this.route.params.subscribe( params =>{
      console.log(params);
      this.name = params['name'];
    });
  }
}

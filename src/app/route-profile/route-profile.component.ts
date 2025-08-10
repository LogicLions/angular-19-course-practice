import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-route-profile',
  imports: [],
  templateUrl: './route-profile.component.html',
  styleUrl: './route-profile.component.css'
})
export class RouteProfileComponent {
  constructor(private route:ActivatedRoute){};
  userName:string|null="";
  ngOnInit()
  {
    // Passed data from router link of route-home component
    // this.userName = this.route.snapshot.paramMap.get('name');
    // console.log(this.userName);

    // Passed data from button of route-home component
    // this.route.queryParams.subscribe(
    //   params => 
    //     {
    //       this.userName = params['name'];
    //     });   
    
    // Passed Data from route.ts - profile route
    this.route.data.subscribe(data=>{
      this.userName = data['name'];
      console.log(this.userName);
      
    })
  }
}

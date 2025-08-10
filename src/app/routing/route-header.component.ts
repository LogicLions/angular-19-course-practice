import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-router-header',
  imports: [RouterLink, RouterOutlet, RouterLinkActive],
  templateUrl: './router-header.component.html',
  styleUrl: './router-header.component.css'
})
export class RouterHeaderComponent {

}

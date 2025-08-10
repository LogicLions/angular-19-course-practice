import { Component } from '@angular/core';
import { ChildComponent } from '../child/child.component';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-parent',
  imports: [ChildComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {
  users:string[] = ['Amar', 'Akbar', 'Anthony'];
}

import { Component, EventEmitter, Output} from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {
  @Output() getUsers=new EventEmitter();
  users:string[] = ['Amar', 'Akbar', 'Anthony'];

  ngOnInit()
  {
    this.getUsers.emit(this.users);
  }

  changeUsers()
  {
    this.users = ['Ed', 'Edd', 'Eddy'];
    this.getUsers.emit(this.users);
  }
}

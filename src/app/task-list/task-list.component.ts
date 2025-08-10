import { isNgTemplate } from '@angular/compiler';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-list',
  imports: [FormsModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {
  task:string = "";
  taskList:{id:number,name:string}[] = [];

  addTask()
  {
    this.taskList.push({id:this.taskList.length+1, name:this.task});
    console.log(this.taskList);
    this.task = "";
  }

  deleteTask(id:number)
  {
    this.taskList = this.taskList.filter((item)=>item.id != id);
    console.log(this.taskList);    
  }
}

import { Component } from '@angular/core';

@Component({
  selector: 'app-events',
  imports: [],
  templateUrl: './events.component.html',
  styleUrl: './events.component.css'
})
export class EventsComponent {
  handleClick(event:MouseEvent)
  {    
    console.log("Mouse Event Type:", event.type);
    console.log("Element Class:", (event.target as Element).classList);
  }

  handleMouseEnter(event:MouseEvent)
  {
    // For green div - mouse enter event
    console.log("Mouse Event Type:", event.type);   
  }

  handleMouseLeave(event:MouseEvent)
  {
    // For blue area - mouse leave event
    console.log("Mouse Event Type:", event.type);
  }

  handleInput(event:Event)
  {
    console.log("Input Event Type:", event.type);
    console.log("Input Value: ", (event.target as HTMLInputElement).value);
  }
}

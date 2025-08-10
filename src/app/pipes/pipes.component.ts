import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CurrencyConverterPipe } from './currency-converter.pipe';

@Component({
  selector: 'app-pipes',
  imports: [CommonModule, CurrencyConverterPipe],
  templateUrl: './pipes.component.html',
  styleUrl: './pipes.component.css'
})
export class PipesComponent {
  // Custom Pipes
  amount:number = 1;

  // built in pipes
  title:string = "batman & robin";
  myDate:Date = new Date;
  money:number = 200;
  decimalNumber:number = 100.123345;
}

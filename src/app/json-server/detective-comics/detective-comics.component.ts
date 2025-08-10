import { Component } from '@angular/core';
import { SuperheroesService } from '../services/superheroes.service';
import { superhero } from '../interfaces/superhero';
import { FormsModule, NgForm } from '@angular/forms';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-detective-comics',
  imports: [FormsModule],
  templateUrl: './detective-comics.component.html',
  styleUrl: './detective-comics.component.css',
})
export class DetectiveComicsComponent {
  superheroes: superhero[] = [];
  selectedHero: superhero | undefined;

  constructor(private superheroesService: SuperheroesService) {}

  ngOnInit() {
    this.getSuperheroes();
  }

  getSuperheroes() {
    this.superheroesService.getSuperheroesList().subscribe((data: superhero[]) => {
      console.log(data);
      this.superheroes = data;
    });
  }

  getHeroById(id: string) {
    this.superheroesService
      .getSuperHeroById(id)
      .subscribe((data: superhero) => {
        console.log(data);
        this.selectedHero = data;
      });
  }

  addOrUpdateHero(val: superhero) {
    if (!this.selectedHero) {
      this.superheroesService.addSuperhero(val).subscribe((data: superhero) => {
        console.log('Component', data);
        if (data) {
          this.getSuperheroes();
        }
      });
    } else {
      console.log(this.selectedHero);
      const hero = {...val, id: this.selectedHero.id};
      
      this.superheroesService.updateSuperhero(hero).subscribe((data:superhero)=>
        {
          console.log('Component', data);
          if (data) {
            this.getSuperheroes();
          }
        });
    }
  }

  deleteHero(id: string) {
    this.superheroesService.deleteSuperhero(id).subscribe((data: superhero) => {
      console.log('deleted:', data);
      if (data) {
        this.getSuperheroes();
      }
    });
  }
}

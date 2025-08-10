import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { superhero } from '../interfaces/superhero';

@Injectable({
  providedIn: 'root'
})
export class SuperheroesService {
  url:string = "http://localhost:3000/superheroes";

  constructor(private http: HttpClient) { }

  getSuperheroesList():Observable<superhero[]>
  {
    console.log("Calling JSON server...");
    return this.http.get<superhero[]>(this.url);
  }

  getSuperHeroById(id:string):Observable<superhero>
  {
    return this.http.get<superhero>(this.url + "/" + id);
  }

  addSuperhero(val:superhero):Observable<superhero>
  {
    return this.http.post<superhero>(this.url, val);
  }

  updateSuperhero(hero:superhero):Observable<superhero>
  {
    return this.http.put<superhero>(this.url + "/" + hero.id, hero);
  }

  deleteSuperhero(id:string):Observable<superhero>
  {
    return this.http.delete<superhero>(this.url + "/" + id);
  }
}


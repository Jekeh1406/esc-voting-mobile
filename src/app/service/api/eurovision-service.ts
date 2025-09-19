import { Injectable } from '@angular/core';
import {Observable, of} from "rxjs";
import { Music } from "../../models/music";

@Injectable({
  providedIn: 'root'
})
export class EurovisionService {
  private musiquesMocks = [
    {
      id: 3,
      titre: "Voilà",
      artiste: "Barbara Pravi",
      pays: "France",
      image: "assets/img/barbara_pravi.png",
      order: 1,
      codePays: 'fr',
      isVoted: true,
    },
    {
      id: 1,
      titre: "Space Man",
      artiste: "Sam Ryder",
      pays: "Royaume-Uni",
      image: "assets/img/sam_ryder.jfif",
      order: 2,
      codePays: 'gb',
      isVoted: true,
    },
    {
      id: 2,
      titre: "Zitti e buoni",
      artiste: "Måneskin",
      pays: "Italie",
      image: "assets/img/maneskin.jfif",
      order: 3,
      codePays: 'it',
      isVoted: false,
    },
  ];

  constructor() { }

  getMusiques(): Observable<Music[]> {
    const musiquesTriees = [...this.musiquesMocks];

    musiquesTriees.sort((a, b) => a.order - b.order);

    return of(musiquesTriees);
  }
}

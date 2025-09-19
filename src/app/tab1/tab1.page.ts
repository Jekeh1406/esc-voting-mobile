import {Component, inject, OnInit} from '@angular/core';
import { EurovisionService } from "../service/api/eurovision-service";
import {Music} from "../models/music";
import { Router } from '@angular/router'; // Import Router

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page implements OnInit{
  musiques : Music[] = [];
  private eurovisionService: EurovisionService = inject(EurovisionService)
  private router: Router = inject(Router)

  ngOnInit() {
    this.eurovisionService.getMusiques().subscribe(data => {
      this.musiques = data;
    })
  }

  goToVote(musiqueId: number) { // Add this method
    this.router.navigate(['/vote-detail', musiqueId]);
  }

}

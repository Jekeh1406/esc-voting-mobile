import {Component, inject, OnInit} from '@angular/core';
import {IonicModule} from "@ionic/angular";
import {ActivatedRoute, Route, Router} from "@angular/router";
import {EurovisionService} from "../../service/api/eurovision-service";
import {Music} from "../../models/music";
import {FormBuilder, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";

@Component({
  selector: 'app-vote-detail',
  templateUrl: './vote-detail.page.html',
  styleUrls: ['./vote-detail.page.scss'],
  imports: [
    IonicModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class VoteDetailPage implements OnInit {
  musique: Music | undefined;
  noteVoix = 1;
  noteMusique = 1;
  noteInterpretation = 1;
  noteMiseEnScene = 1;

  isUpdating: boolean = false;

  private route: ActivatedRoute = inject(ActivatedRoute)
  private eurovisionService: EurovisionService = inject(EurovisionService)
  private router: Router = inject(Router)
  private fb: FormBuilder = inject(FormBuilder)

  constructor(
  ) {}

  voteForm = this.fb.group({
    noteVoix: [1, [Validators.required, Validators.min(0), Validators.max(5)]],
    noteMusique: [1, [Validators.required, Validators.min(0), Validators.max(5)]],
    noteInterpretation: [1, [Validators.required, Validators.min(0), Validators.max(5)]],
    noteMiseEnScene: [1, [Validators.required, Validators.min(0), Validators.max(5)]]
  });

  ngOnInit() {
    const musiqueId = +(this.route.snapshot.paramMap.get('id') ?? '');
    this.eurovisionService.getMusiques().subscribe(musiques => {
      this.musique = musiques.find(m => m.id === musiqueId);
    });
    this.voteForm.disable();
  }

  changeStatusIsUpdating(): void{
    if (this.isUpdating) {
      this.voteForm.enable();
    } else {
      this.voteForm.disable();
    }
    this.isUpdating = !this.isUpdating;
  }

}

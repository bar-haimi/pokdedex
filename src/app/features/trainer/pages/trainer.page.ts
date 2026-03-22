import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-trainer-page',
  templateUrl: './trainer.page.html',
  styleUrl: './trainer.page.scss',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
})
export class TrainerPage {}

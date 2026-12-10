import { Component, inject } from '@angular/core';
import { GuideService } from '../../services/guide.service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-home-page',
  styleUrl: './home-page.css',
  templateUrl: './home-page.html',
})
export class HomePage {
  guideService = inject(GuideService);
  categories = this.guideService.getCategories();
  guides = this.guideService.getGuides();
}

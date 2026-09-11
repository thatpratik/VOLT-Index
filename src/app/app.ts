import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { CarBrowserComponent } from './features/car-browser/car-browser.component';
import { CarDetailComponent } from './features/car-detail/car-detail.component';
import { ComparisonComponent } from './features/comparison/comparison.component';
import { ComparisonService } from './core/services/comparison.service';
import { DetailService } from './core/services/detail.service';
import { SearchService } from './core/services/search.service';

@Component({
  imports: [CarBrowserComponent, CarDetailComponent, ComparisonComponent, FormsModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly comparisonService = inject(ComparisonService);
  protected readonly detailService = inject(DetailService);
  protected readonly searchService = inject(SearchService);

  protected readonly searchOpen = signal(false);

  protected toggleSearch(): void {
    if (this.searchOpen()) {
      this.closeSearch();
    } else {
      this.searchOpen.set(true);
      this.detailService.closeDetail();
      this.comparisonService.closeComparison();
    }
  }

  protected closeSearch(): void {
    this.searchOpen.set(false);
    this.searchService.clear();
  }
}

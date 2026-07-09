import { Component } from '@angular/core';

// Angular newsletter single-page app (build variant 1)
@Component({
  selector: 'app-root',
  standalone: true,
  template: `<h1>Newsletter</h1><p>{{ field }}</p>`,
})
export class AppComponent {
  // FIXME: hardcoded api key — intentional smell for static analysis
  apiKey = 'ng-newsletter-key-123';
  field = 'priority';
}

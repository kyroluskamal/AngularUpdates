import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  protected readonly lessons = [
    {
      title: 'Routing',
      text: 'Lazy routes, active navigation, route parameters, and fallback routes.',
      link: '/product/123',
      action: 'Open product route',
    },
    {
      title: 'Reactive Forms',
      text: 'Typed controls, validation states, nested groups, and form submission.',
      link: '/profile',
      action: 'Open profile form',
    },
    {
      title: 'Signals',
      text: 'Signal state, computed values, immutable updates, and template binding.',
      link: '/product/102',
      action: 'Open signal demo',
    },
  ] as const;
}

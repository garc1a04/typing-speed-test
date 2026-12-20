import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BrowserWarningBanner } from './shared/components/browser-warning-banner/browser-warning-banner';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BrowserWarningBanner],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly title = signal('typing-speed-test');
}

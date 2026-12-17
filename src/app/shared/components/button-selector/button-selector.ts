import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-button-selector',
  imports: [],
  templateUrl: './button-selector.html',
  styleUrl: './button-selector.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonSelector {
  readonly isActive = input<boolean>(false);
} 
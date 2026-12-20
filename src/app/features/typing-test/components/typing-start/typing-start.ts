import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ButtonAction } from '../../../../shared/components/button-action/button-action';

@Component({
  selector: 'app-typing-start',
  imports: [ButtonAction],
  templateUrl: './typing-start.html',
  styleUrl: './typing-start.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TypingStart {
  readonly isStarted = input<boolean>(false);
  readonly countdown = input<number>(0);
  readonly started = output<void>();
}

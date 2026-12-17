import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Metric } from '../../../../shared/components/metric/metric';

@Component({
  selector: 'app-typing-metrics',
  imports: [Metric],
  templateUrl: './typing-metrics.html',
  styleUrl: './typing-metrics.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TypingMetrics {
  readonly wpm = input<number>(0);
  readonly accuracy = input<number>(100);
  readonly time = input<string | number>('00:00');
}

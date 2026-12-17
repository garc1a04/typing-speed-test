import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { ButtonSelector } from '../../../../shared/components/button-selector/button-selector';
import { Selector } from '../../../../shared/components/selector/selector';

export type TypingMode = 'timed' | 'passage';

@Component({
  selector: 'app-selector-mode',
  imports: [Selector, ButtonSelector],
  templateUrl: './selector-mode.html',
  styleUrl: './selector-mode.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectorMode {
  readonly modeSelected = output<TypingMode>();
  protected readonly selectedMode = signal<TypingMode>('timed');

  selectMode(mode: TypingMode): void {
    this.selectedMode.set(mode);
    this.modeSelected.emit(mode);
  }
}

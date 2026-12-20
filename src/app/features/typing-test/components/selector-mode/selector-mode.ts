import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { ButtonSelector } from '../../../../shared/components/button-selector/button-selector';
import { Dropdown, type DropdownOption } from '../../../../shared/components/dropdown/dropdown';
import { Selector } from '../../../../shared/components/selector/selector';

export type TypingMode = 'timed' | 'passage';

@Component({
  selector: 'app-selector-mode',
  imports: [Selector, ButtonSelector, Dropdown],
  templateUrl: './selector-mode.html',
  styleUrl: './selector-mode.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectorMode {
  readonly modeSelected = output<TypingMode>();
  protected readonly selectedMode = signal<TypingMode>('timed');
  protected readonly options: readonly DropdownOption<TypingMode>[] = [
    { label: 'Timed (60s)', value: 'timed' },
    { label: 'Passage', value: 'passage' },
  ];

  selectMode(mode: string): void {
    this.selectedMode.set(mode as TypingMode);
    this.modeSelected.emit(mode as TypingMode);
  }
}

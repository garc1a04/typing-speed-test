import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

export interface DropdownOption<T extends string = string> {
  label: string;
  value: T;
}

@Component({
  selector: 'app-dropdown',
  templateUrl: './dropdown.html',
  styleUrl: './dropdown.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'close()',
  },
})
export class Dropdown {
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  readonly options = input.required<readonly DropdownOption[]>();
  readonly selected = input.required<string>();
  readonly selectedChange = output<string>();

  protected readonly isOpen = signal(false);
  protected readonly selectedLabel = computed(
    () => this.options().find((opt) => opt.value === this.selected())?.label ?? this.selected(),
  );

  toggle(): void {
    this.isOpen.update((open) => !open);
  }

  select(value: string): void {
    this.selectedChange.emit(value);
    this.isOpen.set(false);
  }

  close(): void {
    this.isOpen.set(false);
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  }
}

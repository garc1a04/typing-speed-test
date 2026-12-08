import { Component, input } from '@angular/core';

@Component({
  selector: 'app-button-selector',
  imports: [],
  templateUrl: './button-selector.html',
  styleUrl: './button-selector.css',
})
export class ButtonSelector {
  readonly isActive = input<boolean>(false);
} 
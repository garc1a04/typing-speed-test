import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-selector',
  imports: [],
  templateUrl: './selector.html',
  styleUrl: './selector.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Selector {}

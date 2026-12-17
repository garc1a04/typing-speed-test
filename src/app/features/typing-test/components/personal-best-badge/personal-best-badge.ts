import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Badge } from '../../../../shared/components/badge/badge';
import { StorageService } from '../../../../shared/services/storage.service';

@Component({
  selector: 'app-personal-best-badge',
  imports: [Badge],
  templateUrl: './personal-best-badge.html',
  styleUrl: './personal-best-badge.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PersonalBestBadge {
  private readonly storage = inject(StorageService);
  readonly score = input<number>();
  protected readonly displayScore = computed(
    () => this.score() ?? this.storage.get<number>('personal-best', 0),
  );
}

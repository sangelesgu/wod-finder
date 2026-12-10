import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import type { Wod } from '../../models/wod.model';
import { WodCardComponent } from '../wod-card/wod-card.component';

@Component({
  selector: 'app-wod-list',
  imports: [WodCardComponent, ScrollingModule],
  templateUrl: './wod-list.component.html',
  styleUrl: './wod-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WodList {
  @Input({ required: true }) wods: Wod[] = [];

  @Output() wodSelected = new EventEmitter<Wod>();

  selectWod(wod: Wod): void {
    this.wodSelected.emit(wod);
  }
  trackByWodId(index: number, wod: Wod): number {
    return wod.id;
  }
}

import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { WorldStateService } from '@core/services/world-state.service';
import { CollapsibleDirective } from '@shared/directives/collapsible.directive';
import { CountdownPipe } from '@shared/pipes/countdown.pipe';
import { Skeleton } from '@shared/skeleton/skeleton';
import { Observable, map } from 'rxjs';
import { WorldEvent, WorldState } from 'warframe-worldstate-parser';

@Component({
  selector: 'app-events',
  imports: [CommonModule, MatCardModule, MatIconModule, CountdownPipe, Skeleton, CollapsibleDirective],
  templateUrl: './event-list.html',
  styleUrl: './event-list.scss',
})
export class EventList implements OnInit {
  events$!: Observable<WorldEvent[]>;
  
  private readonly worldStateService = inject(WorldStateService);

  ngOnInit(): void {
    this.events$ = this.worldStateService.getWorldState().pipe(map((data: WorldState) => data.events));
  }
}

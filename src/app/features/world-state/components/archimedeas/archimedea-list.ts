import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { WorldStateService } from '@core/services/world-state.service';
import { Skeleton } from '@shared/skeleton/skeleton';
import { map, Observable } from 'rxjs';
import { Archimedea, WorldState } from 'warframe-worldstate-parser';
import { ArchimedeaSection } from './archimedea-section/archimedea-section';

@Component({
  selector: 'app-archimedeas',
  imports: [CommonModule, ArchimedeaSection, Skeleton],
  templateUrl: './archimedea-list.html',
  styleUrl: './archimedea-list.scss',
})
export class ArchimedeaList implements OnInit {
  archimedeas$!: Observable<Archimedea[]>;

  private readonly worldStateService = inject(WorldStateService);

  ngOnInit(): void {
    this.archimedeas$ = this.worldStateService.getWorldState().pipe(map((data: WorldState) => data.archimedeas));
  }
}

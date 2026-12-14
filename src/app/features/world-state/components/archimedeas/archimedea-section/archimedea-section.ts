import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CollapsibleDirective } from '@shared/directives/collapsible.directive';
import { CountdownPipe } from '@shared/pipes/countdown.pipe';
import { Skeleton } from '@shared/skeleton/skeleton';
import { Archimedea } from 'warframe-worldstate-parser';

@Component({
  selector: 'app-archimedea-section',
  imports: [CommonModule, CollapsibleDirective, MatIconModule, MatCardModule, Skeleton, CountdownPipe],
  templateUrl: './archimedea-section.html',
  styleUrl: './archimedea-section.scss',
})
export class ArchimedeaSection {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) archimedea!: Archimedea;
}

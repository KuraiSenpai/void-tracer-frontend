import { Component, HostListener } from '@angular/core';
import { AlertList } from './components/alerts/alert-list';
import { ArchimedeaList } from './components/archimedeas/archimedea-list';
import { Calendar1999 } from './components/calendar/calendar';
import { EventList } from './components/events/event-list';
import { FissureList } from './components/fissures/fissure-list';
import { InvasionList } from './components/invasions/invasion-list';
import { VendorList } from './components/vendors/vendor-list';


@Component({
  selector: 'app-world-state',
  imports: [Calendar1999, VendorList, AlertList, FissureList, InvasionList, ArchimedeaList, EventList],
  templateUrl: './world-state.html',
  styleUrl: './world-state.scss',
})
export class WorldState {
  private widgets = ['alerts', 'events', 'vendors', 'calendar', 'archimedeas', 'invasions', 'fissures'];
  private columnCount = 3;

  @HostListener('window:resize')
  onResize() {
    this.setColumnCount();
  }

  ngOnInit() {
    this.setColumnCount();
  }

  setColumnCount() {
    const width = window.innerWidth;
    if (width <= 768) this.columnCount = 1;
    else if (width <= 1400) this.columnCount = 2;
    else this.columnCount = 3;
  }

  getColWidgets(colIdx: number) {
    return this.widgets.filter((_, i) => i % this.columnCount === colIdx);
  }

  get columnIndices() {
    return Array.from({ length: this.columnCount }, (_, i) => i);
  }
}

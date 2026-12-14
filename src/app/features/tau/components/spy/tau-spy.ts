import { Component, HostListener, signal } from '@angular/core';
import { TAU_SYMBOLS, TauSymbol } from '@data/tau-symbols';

@Component({
  selector: 'app-tau-spy',
  imports: [],
  templateUrl: './tau-spy.html',
  styleUrl: './tau-spy.scss',
})
export class TauSpy {
  readonly symbols = TAU_SYMBOLS;
  readonly slots = [0, 1, 2];
  selected = signal<TauSymbol[]>([]);

  selectSymbol(symbol: TauSymbol): void {
    const current = this.selected();
    if (current.length >= 3) {
      this.selected.set([symbol]);
    } else {
      this.selected.set([...current, symbol]);
    }
  }

  @HostListener('window:keydown.r')
  reset(): void {
    this.selected.set([]);
  }
}

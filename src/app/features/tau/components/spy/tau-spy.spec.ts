import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TauSpy } from './tau-spy.js';

describe('TauSpy', () => {
  let component: TauSpy;
  let fixture: ComponentFixture<TauSpy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TauSpy],
    }).compileComponents();

    fixture = TestBed.createComponent(TauSpy);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

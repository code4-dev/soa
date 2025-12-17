import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Servise } from './servise';

describe('Servise', () => {
  let component: Servise;
  let fixture: ComponentFixture<Servise>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Servise]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Servise);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

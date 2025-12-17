import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Makeup } from './makeup';

describe('Makeup', () => {
  let component: Makeup;
  let fixture: ComponentFixture<Makeup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Makeup]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Makeup);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

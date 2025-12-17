import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppRoute } from './app-route';

describe('AppRoute', () => {
  let component: AppRoute;
  let fixture: ComponentFixture<AppRoute>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppRoute]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppRoute);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

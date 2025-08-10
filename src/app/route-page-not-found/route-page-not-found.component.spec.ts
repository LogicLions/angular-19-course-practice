import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoutePageNotFoundComponent } from './route-page-not-found.component';

describe('RoutePageNotFoundComponent', () => {
  let component: RoutePageNotFoundComponent;
  let fixture: ComponentFixture<RoutePageNotFoundComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoutePageNotFoundComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoutePageNotFoundComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetectiveComicsComponent } from './detective-comics.component';

describe('DetectiveComicsComponent', () => {
  let component: DetectiveComicsComponent;
  let fixture: ComponentFixture<DetectiveComicsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetectiveComicsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetectiveComicsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

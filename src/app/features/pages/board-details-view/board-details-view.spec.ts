import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoardDetailsView } from './board-details-view';

describe('BoardDetailsView', () => {
  let component: BoardDetailsView;
  let fixture: ComponentFixture<BoardDetailsView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BoardDetailsView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BoardDetailsView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

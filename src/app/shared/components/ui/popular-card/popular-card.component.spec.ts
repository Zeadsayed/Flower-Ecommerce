import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopularCardComponent } from './popular-card.component';
import { commonTestProviders } from '../../../../../testing/test-providers';

describe('PopularCardComponent', () => {
  let component: PopularCardComponent;
  let fixture: ComponentFixture<PopularCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [...commonTestProviders],
      imports: [PopularCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PopularCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

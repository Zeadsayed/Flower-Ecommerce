import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllCategoryComponent } from './all-category.component';
import { commonTestProviders } from '../../../../testing/test-providers';

describe('AllCategoryComponent', () => {
  let component: AllCategoryComponent;
  let fixture: ComponentFixture<AllCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [...commonTestProviders],
      imports: [AllCategoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

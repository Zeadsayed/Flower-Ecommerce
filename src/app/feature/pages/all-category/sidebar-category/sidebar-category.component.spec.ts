import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SidebarCategoryComponent } from './sidebar-category.component';
import { commonTestProviders } from '../../../../../testing/test-providers';

describe('SidebarCategoryComponent', () => {
  let component: SidebarCategoryComponent;
  let fixture: ComponentFixture<SidebarCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [...commonTestProviders],
      imports: [SidebarCategoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SidebarCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GallaryComponent } from './gallary.component';
import { commonTestProviders } from '../../../../../../testing/test-providers';

describe('GallaryComponent', () => {
  let component: GallaryComponent;
  let fixture: ComponentFixture<GallaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [...commonTestProviders],
      imports: [GallaryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GallaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

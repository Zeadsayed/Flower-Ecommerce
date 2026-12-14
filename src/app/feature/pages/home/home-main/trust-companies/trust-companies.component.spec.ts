import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrustCompaniesComponent } from './trust-companies.component';
import { commonTestProviders } from '../../../../../../testing/test-providers';

describe('TrustCompaniesComponent', () => {
  let component: TrustCompaniesComponent;
  let fixture: ComponentFixture<TrustCompaniesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [...commonTestProviders],
      imports: [TrustCompaniesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrustCompaniesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

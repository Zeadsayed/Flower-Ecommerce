import { TestBed } from '@angular/core/testing';

import { CheckoutService } from './checkout.service';
import { commonTestProviders } from '../../../../testing/test-providers';

describe('CheckoutService', () => {
  let service: CheckoutService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...commonTestProviders],
      });
    service = TestBed.inject(CheckoutService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

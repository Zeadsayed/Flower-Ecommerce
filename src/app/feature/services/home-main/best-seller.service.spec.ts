import { TestBed } from '@angular/core/testing';

import { BestSellerService } from './best-seller.service';
import { commonTestProviders } from '../../../../testing/test-providers';

describe('BestSellerService', () => {
  let service: BestSellerService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...commonTestProviders],
      });
    service = TestBed.inject(BestSellerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

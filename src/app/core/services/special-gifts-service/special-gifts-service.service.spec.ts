import { TestBed } from '@angular/core/testing';

import { SpecialGiftsServiceService } from './special-gifts-service.service';
import { commonTestProviders } from '../../../../testing/test-providers';

describe('SpecialGiftsServiceService', () => {
  let service: SpecialGiftsServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...commonTestProviders],
      });
    service = TestBed.inject(SpecialGiftsServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

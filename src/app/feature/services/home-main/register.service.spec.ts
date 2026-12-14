import { TestBed } from '@angular/core/testing';

import { RegisterService } from './register.service';
import { commonTestProviders } from '../../../../testing/test-providers';

describe('RegisterService', () => {
  let service: RegisterService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...commonTestProviders],
      });
    service = TestBed.inject(RegisterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

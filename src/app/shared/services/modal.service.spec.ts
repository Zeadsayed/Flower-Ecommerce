import { TestBed } from '@angular/core/testing';

import { ModalService } from './modal.service';
import { commonTestProviders } from '../../../testing/test-providers';

describe('ModalService', () => {
  let service: ModalService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...commonTestProviders],
      });
    service = TestBed.inject(ModalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

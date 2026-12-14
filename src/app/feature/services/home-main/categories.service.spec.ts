import { TestBed } from '@angular/core/testing';

import { CategoriesService } from './categories.service';
import { commonTestProviders } from '../../../../testing/test-providers';

describe('CategoriesService', () => {
  let service: CategoriesService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...commonTestProviders],
      });
    service = TestBed.inject(CategoriesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

import { TestBed } from '@angular/core/testing';

import { EurovisionService } from './eurovision-service';

describe('EurovisionService', () => {
  let service: EurovisionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EurovisionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

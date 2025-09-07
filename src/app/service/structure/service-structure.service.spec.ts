import { TestBed } from '@angular/core/testing';

import { ServiceStructureService } from './service-structure.service';

describe('ServiceStructureService', () => {
  let service: ServiceStructureService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceStructureService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

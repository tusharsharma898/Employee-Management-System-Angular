import { TestBed } from '@angular/core/testing';
import { Jwtintercepterservice } from './jwtintercepterservice';

describe('Jwtintercepterservice', () => {
  let service: Jwtintercepterservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Jwtintercepterservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

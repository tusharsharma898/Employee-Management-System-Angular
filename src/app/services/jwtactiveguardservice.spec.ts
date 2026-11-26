import { TestBed } from '@angular/core/testing';
import { Jwtactiveguardservice } from './jwtactiveguardservice';

describe('Jwtactiveguardservice', () => {
  let service: Jwtactiveguardservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Jwtactiveguardservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

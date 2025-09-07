import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceStructureComponent } from './service-structure.component';

describe('ServiceStructureComponent', () => {
  let component: ServiceStructureComponent;
  let fixture: ComponentFixture<ServiceStructureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceStructureComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ServiceStructureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

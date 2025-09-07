import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddServiceStructureComponent } from './add-service-structure.component';

describe('AddServiceStructureComponent', () => {
  let component: AddServiceStructureComponent;
  let fixture: ComponentFixture<AddServiceStructureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddServiceStructureComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddServiceStructureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

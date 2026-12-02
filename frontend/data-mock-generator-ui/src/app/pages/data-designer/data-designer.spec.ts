import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataDesigner } from './data-designer';

describe('DataDesigner', () => {
  let component: DataDesigner;
  let fixture: ComponentFixture<DataDesigner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataDesigner],
    }).compileComponents();

    fixture = TestBed.createComponent(DataDesigner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImportantEventComponent } from './important-event.component';

describe('ImportantEventComponent', () => {
  let component: ImportantEventComponent;
  let fixture: ComponentFixture<ImportantEventComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImportantEventComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImportantEventComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

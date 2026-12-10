import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WodPage } from './wod-page.component';

describe('WodPage', () => {
  let component: WodPage;
  let fixture: ComponentFixture<WodPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WodPage],
    }).compileComponents();

    fixture = TestBed.createComponent(WodPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

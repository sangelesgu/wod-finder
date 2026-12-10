import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WodDetailPage } from './wod-detail-page.component';

describe('WodDetailPage', () => {
  let component: WodDetailPage;
  let fixture: ComponentFixture<WodDetailPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WodDetailPage],
    }).compileComponents();

    fixture = TestBed.createComponent(WodDetailPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

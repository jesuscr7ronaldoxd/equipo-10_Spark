import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tab4',
  templateUrl: './tab4.page.html',
  styleUrls: ['./tab4.page.scss'],
  standalone: false,
})
export class Tab4Page implements OnInit {

  analysisResult: any = null;

  constructor() { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    if (history.state && history.state.analysisResult) {
      this.analysisResult = history.state.analysisResult;
    }
  }
}

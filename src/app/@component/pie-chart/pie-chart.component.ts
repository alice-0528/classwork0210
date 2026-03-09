import { Chart } from 'chart.js/auto';
// import { backgroundColor } from './../../../../node_modules/chart.js/dist/plugins/plugin.tooltip.d';
import { Component } from '@angular/core';

@Component({
  selector: 'app-pie-chart',
  imports: [],
  templateUrl: './pie-chart.component.html',
  styleUrl: './pie-chart.component.scss'
})
export class PieChartComponent {



  ngAfterViewInit(): void {
    // 獲取 canvas 元素
    for(let chartList of this.chartArray){
      let ctx = document.getElementById(chartList.id) as HTMLCanvasElement;


    // 設定數據
    let data = {
      // x 軸文字
      labels: chartList.labels,
      datasets: [
        {
          // 上方分類文字
          label: chartList.label,
          // 數據
          data: chartList.data,
          // 線與邊框顏色
          backgroundColor: chartList.backgroundColor,
          //設定hover時的偏移量，滑鼠移上去表會偏移，方便觀看選種的項目
          hoverOffset: 40,
        },
      ],
    };

    // 創建圖表
    let chart = new Chart(ctx, {
      //pie是圓餅圖,doughnut是環狀圖
      type: 'pie',
      data: data,
    });
    }

  }


  chartArray=[
    {
      id:'qes1',
      labels:['早餐','午餐','晚餐'],
      label:'花費',
      data:[200,680,1000],
      backgroundColor:['#aa6b57','#77b15d','#58a4a7']
    },
    {
      id:'qes2',
      labels:['睡覺','滑手機','划船'],
      label:'興趣',
      data:[12,8,4],
      backgroundColor:['#485c94','#784f8f','#944771']
    },
  ]

}

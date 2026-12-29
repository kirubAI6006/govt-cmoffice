import React from 'react';
import ReactECharts from 'echarts-for-react';
import { useAuthStore } from '../stores/authStore';
import { StateScorecard } from '../types';
import { TrendingUp, Activity } from 'lucide-react';

interface Props {
  scorecard: StateScorecard;
}

export const StateScoreGauge: React.FC<Props> = ({ scorecard }) => {
  const { language } = useAuthStore();
  const score = scorecard.stateScore;

  const option = {
    series: [
      {
        type: 'gauge',
        startAngle: 180,
        endAngle: 0,
        center: ['50%', '75%'],
        radius: '100%',
        min: 0,
        max: 100,
        splitNumber: 5,
        axisLine: {
          lineStyle: {
            width: 12,
            color: [
              [0.7, '#9F2B2B'],
              [0.85, '#C88A2E'],
              [1, '#184E3B']
            ]
          }
        },
        pointer: {
          icon: 'path://M12.8,0.7l12,40.1H0.7L12.8,0.7z',
          length: '12%',
          width: 10,
          offsetCenter: [0, '-60%'],
          itemStyle: { color: '#132620' }
        },
        axisTick: { length: 6, lineStyle: { color: 'auto', width: 1.5 } },
        splitLine: { length: 12, lineStyle: { color: 'auto', width: 2 } },
        axisLabel: {
          color: '#666E77',
          fontSize: 10,
          distance: -32,
          fontFamily: 'IBM Plex Mono',
          formatter: (value: number) => value.toFixed(0)
        },
        title: {
          offsetCenter: [0, '-20%'],
          fontSize: 10,
          color: '#666E77',
          fontFamily: 'IBM Plex Mono'
        },
        detail: {
          fontSize: 32,
          offsetCenter: [0, '0%'],
          valueAnimation: true,
          formatter: (value: number) => value.toFixed(1),
          color: '#17191C',
          fontWeight: 'bold',
          fontFamily: 'IBM Plex Mono'
        },
        data: [
          {
            value: score,
            name: language === 'ta' ? 'மாநில ஆளுமை குறியீடு' : 'STATE HEALTH INDEX'
          }
        ]
      }
    ]
  };

  const dimensions = [
    { key: 'economic_health', labelEn: 'Economy & Revenue', labelTa: 'பொருளாதாரம் & வரி', val: scorecard.dimensions.economic_health.score },
    { key: 'public_health', labelEn: 'Public Health', labelTa: 'பொது சுகாதாரம்', val: scorecard.dimensions.public_health.score },
    { key: 'law_and_order', labelEn: 'Law & Order', labelTa: 'சட்டம் ஒழுங்கு', val: scorecard.dimensions.law_and_order.score },
    { key: 'scheme_delivery', labelEn: 'Welfare Delivery', labelTa: 'மக்கள் நலத்திட்டங்கள்', val: scorecard.dimensions.scheme_delivery.score },
    { key: 'water_and_agriculture', labelEn: 'Water & Agriculture', labelTa: 'நீர் & விவசாயம்', val: scorecard.dimensions.water_and_agriculture.score }
  ];

  return (
    <div className="dossier-card rounded p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between pb-3 border-b border-[#EAE4D7]">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-[#184E3B]" />
          <h2 className="font-editorial text-base font-semibold text-[#17191C]">
            {language === 'ta' ? 'மாநில ஒட்டுமொத்த செயல்திறன்' : 'State Composite Index'}
          </h2>
        </div>
        <div className="flex items-center gap-1 px-2 py-0.5 rounded-sm bg-[#EDF6F1] border border-[#BBD9CA] text-[#184E3B] text-[11px] font-mono font-semibold">
          <TrendingUp className="w-3 h-3" />
          <span>{scorecard.deltaLastWeek}</span>
        </div>
      </div>

      <div className="h-44 -my-2">
        <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
      </div>

      <div className="space-y-2.5 pt-2">
        {dimensions.map((d) => (
          <div key={d.key} className="space-y-1">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#4A5159] font-medium">
                {language === 'ta' ? d.labelTa : d.labelEn}
              </span>
              <span className="font-mono font-semibold text-[#17191C]">{d.val.toFixed(1)}</span>
            </div>
            <div className="w-full h-1.5 bg-[#EFECE3] rounded-xs overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  d.val >= 90 ? 'bg-[#184E3B]' : d.val >= 85 ? 'bg-[#1E3A5F]' : 'bg-[#A66E1A]'
                }`}
                style={{ width: `${d.val}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

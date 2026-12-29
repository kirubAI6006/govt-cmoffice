import React, { useState, useEffect } from 'react';
import ReactECharts from 'echarts-for-react';
import { useAuthStore } from '../stores/authStore';
import { IndianRupee, TrendingUp, ShieldAlert, BarChart3 } from 'lucide-react';
import { StatCard, PageHeader } from './common';

export const RevenueAnalyticsView: React.FC = () => {
  const { language } = useAuthStore();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/v1/executive/revenue-analytics')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json && Array.isArray(json.monthly_data) && json.monthly_data.length > 0) {
          setData(json);
        }
      })
      .catch(() => {});
  }, []);

  const chartOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#FFFDF9',
      borderColor: '#C5BDA9',
      textStyle: { color: '#17191C', fontSize: 12, fontFamily: 'IBM Plex Sans' }
    },
    legend: {
      data: ['Target Total', 'Commercial Tax', 'Stamp Duty & Regn', 'Excise'],
      textStyle: { color: '#4A5159', fontSize: 11, fontFamily: 'IBM Plex Sans' },
      top: 0
    },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: {
      type: 'category',
      data: Array.isArray(data?.monthly_data) ? data.monthly_data.map((m: any) => m.month) : ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
      axisLine: { lineStyle: { color: '#C5BDA9' } },
      axisLabel: { color: '#4A5159', fontFamily: 'IBM Plex Mono', fontSize: 11 }
    },
    yAxis: {
      type: 'value',
      name: '₹ Crores',
      nameTextStyle: { color: '#666E77', fontSize: 11 },
      axisLine: { lineStyle: { color: '#C5BDA9' } },
      splitLine: { lineStyle: { color: '#EAE4D7' } },
      axisLabel: { color: '#4A5159', fontFamily: 'IBM Plex Mono', fontSize: 11 }
    },
    series: [
      {
        name: 'Target Total',
        type: 'line',
        data: Array.isArray(data?.monthly_data) ? data.monthly_data.map((m: any) => m.target_total_cr) : [13500, 13800, 14200, 14400, 14600, 14800],
        lineStyle: { color: '#9F2B2B', width: 2, type: 'dashed' },
        itemStyle: { color: '#9F2B2B' }
      },
      {
        name: 'Commercial Tax',
        type: 'bar',
        stack: 'total',
        data: Array.isArray(data?.monthly_data) ? data.monthly_data.map((m: any) => m.commercial_tax_cr) : [11200, 11450, 11800, 11600, 11950, 12200],
        itemStyle: { color: '#132620' }
      },
      {
        name: 'Stamp Duty & Regn',
        type: 'bar',
        stack: 'total',
        data: Array.isArray(data?.monthly_data) ? data.monthly_data.map((m: any) => m.stamp_duty_cr) : [1650, 1720, 1810, 1790, 1880, 1950],
        itemStyle: { color: '#A66E1A' }
      },
      {
        name: 'Excise',
        type: 'bar',
        stack: 'total',
        data: Array.isArray(data?.monthly_data) ? data.monthly_data.map((m: any) => m.excise_cr) : [1050, 1080, 1120, 1100, 1150, 1180],
        itemStyle: { color: '#4A6B82' }
      }
    ]
  };

  return (
    <div className="space-y-6">
      <PageHeader
        badgeText={language === 'ta' ? 'மாநில நிதித் துறை பதிவு' : 'State Treasury Ledger'}
        title={language === 'ta' ? 'வருவாய் மற்றும் வரி வசூல் பகுப்பாய்வு' : 'State Own Tax Revenue & Fiscal Ledger'}
        subtitle={
          language === 'ta'
            ? 'வணிக வரி, முத்திரைத்தாள் மற்றும் கலால் வரி வசூல் நிலவரம்.'
            : 'Half-yearly State Own Tax Revenue (SOTR) performance against budgeted fiscal targets.'
        }
        icon={IndianRupee}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label={language === 'ta' ? 'நடப்பு நிதி ஆண்டு வசூல்' : 'Total Revenue Collected (H1)'}
          value="₹87,280 Cr"
          subValue="YoY Growth"
          trend={{ value: '+11.4%', isPositive: true }}
          icon={IndianRupee}
          variant="amber"
        />
        <StatCard
          label={language === 'ta' ? 'இலக்கு சாதனை %' : 'Overall Target Achievement'}
          value="102.3%"
          subValue="Above budgeted fiscal expectations"
          icon={TrendingUp}
          variant="emerald"
        />
        <StatCard
          label={language === 'ta' ? 'வணிக வரி பங்கு' : 'Commercial Tax Share'}
          value="₹70,200 Cr"
          subValue="80.4% of Own Tax Revenue (SOTR)"
          icon={BarChart3}
          variant="cyan"
        />
        <StatCard
          label={language === 'ta' ? 'கண்டறியப்பட்ட வரி கசிவு' : 'Flagged Revenue Leakage'}
          value="₹60.7 Cr"
          subValue="2 Industrial Clusters under scrutiny"
          icon={ShieldAlert}
          variant="rose"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 dossier-card rounded p-5 space-y-3">
          <h3 className="font-editorial text-base font-semibold text-[#17191C]">
            {language === 'ta' ? 'மாதாந்திர வரி வருவாய் பகுப்பாய்வு' : 'Monthly Tax Revenue Breakdown & Outlay'}
          </h3>
          <div className="h-72">
            <ReactECharts option={chartOption} style={{ height: '100%', width: '100%' }} />
          </div>
        </div>

        <div className="lg:col-span-4 dossier-card rounded p-5 space-y-3 flex flex-col justify-between">
          <h3 className="font-editorial text-base font-semibold text-[#17191C]">
            {language === 'ta' ? 'முன்னணி வருவாய் மாவட்டங்கள்' : 'Top 5 Revenue Districts'}
          </h3>
          <div className="divide-y divide-[#EAE4D7]">
            {[
              { district: 'Chennai', code: 'CHE', collected: '₹28,450 Cr', targetPct: '106.2%' },
              { district: 'Coimbatore', code: 'CBE', collected: '₹14,200 Cr', targetPct: '105.1%' },
              { district: 'Kanchipuram', code: 'KAN', collected: '₹8,950 Cr', targetPct: '103.8%' },
              { district: 'Chengalpattu', code: 'CGL', collected: '₹8,420 Cr', targetPct: '104.5%' },
              { district: 'Salem', code: 'SLM', collected: '₹6,120 Cr', targetPct: '101.4%' }
            ].map((d, i) => (
              <div key={d.code} className="flex items-center justify-between py-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-sm bg-[#EFECE3] border border-[#D8D1C2] text-[#17191C] font-mono font-semibold text-[11px] flex items-center justify-center">
                    {i + 1}
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-[#17191C]">{d.district}</div>
                    <div className="text-[11px] font-mono text-[#666E77]">{d.collected}</div>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-sm bg-[#EDF6F1] border border-[#BBD9CA] text-[#184E3B] font-mono font-semibold text-xs">
                  {d.targetPct}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

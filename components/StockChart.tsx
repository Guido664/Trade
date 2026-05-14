import React, { useEffect, useRef } from 'react';
import { AnalysisResult } from '../types';

interface StockChartProps {
  data: AnalysisResult['data'];
  ticker: string;
}

const StockChart: React.FC<StockChartProps> = ({ ticker }) => {
  const containerId = 'tradingview_advanced_chart';
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Inject TradingView script
    const scriptId = 'tradingview-widget-script';
    
    const initWidget = () => {
      if (typeof window !== 'undefined' && (window as any).TradingView) {
        // Helper to format ticker for TradingView
        let tvSymbol = ticker;
        if (tvSymbol.includes('.MI')) {
          tvSymbol = 'MIL:' + tvSymbol.replace('.MI', '');
        } else if (tvSymbol.includes('.US')) {
          tvSymbol = tvSymbol.replace('.US', '');
        } else if (tvSymbol.includes('.L')) {
          tvSymbol = 'LSE:' + tvSymbol.replace('.L', '');
        } else if (tvSymbol.includes('.DE')) {
          tvSymbol = 'XETR:' + tvSymbol.replace('.DE', '');
        } else if (tvSymbol.includes('.PA')) {
          tvSymbol = 'EURONEXT:' + tvSymbol.replace('.PA', '');
        }

        new (window as any).TradingView.widget({
          autosize: true,
          symbol: tvSymbol,
          interval: "D",
          timezone: "Etc/UTC",
          theme: "dark",
          style: "1",
          locale: "it",
          enable_publishing: false,
          backgroundColor: "rgba(30, 41, 59, 1)",
          gridColor: "rgba(51, 65, 85, 1)",
          hide_top_toolbar: false,
          hide_legend: false,
          save_image: false,
          container_id: containerId,
        });
      }
    };

    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://s3.tradingview.com/tv.js';
      script.async = true;
      script.onload = initWidget;
      document.head.appendChild(script);
    } else {
      initWidget();
    }
  }, [ticker]);

  return (
    <div className="w-full h-[550px] bg-slate-800 rounded-xl border border-slate-700 p-4 shadow-xl">
      <h3 className="text-slate-200 font-semibold mb-4 flex items-center gap-2">
        Azione del Prezzo (TradingView)
      </h3>
      <div id={containerId} className="w-full h-full pb-8" ref={containerRef} />
    </div>
  );
};

export default StockChart;

import React from 'react';
import { PaymentMessage } from '../types';
import EditableText from './EditableText';

interface BillListProps {
  messages: PaymentMessage[];
  onBack: () => void;
  summaryMonth: string;
  setSummaryMonth: (val: string) => void;
  summaryExpense: string;
  setSummaryExpense: (val: string) => void;
  summaryIncome: string;
  setSummaryIncome: (val: string) => void;
}

const BillList: React.FC<BillListProps> = ({ 
  messages, 
  onBack,
  summaryMonth,
  setSummaryMonth,
  summaryExpense,
  setSummaryExpense,
  summaryIncome,
  setSummaryIncome
}) => {
  const sortedMessages = [...messages].reverse();

  return (
    <div className="flex flex-col min-h-screen bg-[#f7f7f7]">
      {/* Header */}
      <div className="flex items-center justify-between px-3 h-[48px] bg-[#f7f7f7] shrink-0">
        <button onClick={onBack} className="p-1 active:opacity-30">
          <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h1 className="text-[17px] font-medium text-black">账单</h1>
        <div className="p-1 active:opacity-30">
          <div className="flex space-x-0.5">
            <div className="w-[3px] h-[3px] bg-black rounded-full"></div>
            <div className="w-[3px] h-[3px] bg-black rounded-full"></div>
            <div className="w-[3px] h-[3px] bg-black rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center px-4 py-3 space-x-2 shrink-0">
        <button className="flex items-center bg-white px-3 py-1.5 rounded-full shadow-sm">
          <span className="text-[14px] text-gray-800">全部账单</span>
          <svg className="w-3 h-3 ml-1 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
          </svg>
        </button>
        <div className="flex-1 flex items-center bg-white px-3 py-1.5 rounded-full shadow-sm space-x-2">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span className="text-[14px] text-gray-400">查找交易</span>
        </div>
        <button className="text-[14px] text-[#576b95] font-medium">统计</button>
      </div>

      {/* Summary Header - Editable Section */}
      <div className="px-4 py-2 border-t border-gray-100 flex items-center justify-between text-[12px] text-[#888] bg-[#f7f7f7] shrink-0">
        <div className="flex items-center">
          <EditableText 
            value={summaryMonth} 
            onSave={setSummaryMonth}
            className="text-[#888]"
          />
          <svg className="w-3 h-3 ml-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
          </svg>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center">
            <span>支出 ¥</span>
            <EditableText 
              value={summaryExpense} 
              onSave={setSummaryExpense}
              className="ml-0.5"
            />
          </div>
          <div className="flex items-center">
            <span>收入 ¥</span>
            <EditableText 
              value={summaryIncome} 
              onSave={setSummaryIncome}
              className="ml-0.5"
            />
          </div>
        </div>
      </div>

      {/* List Items */}
      <div className="bg-white flex-1 overflow-y-auto hide-scrollbar">
        {sortedMessages.map((msg) => {
          const date = new Date(msg.arrivalTime.replace(/-/g, '/'));
          const dateStr = `${date.getMonth() + 1}月${date.getDate()}日 ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
          
          return (
            <div key={msg.id} className="flex items-center px-4 py-[14px] border-b border-gray-50 active:bg-gray-50">
              <div className="w-[42px] h-[42px] bg-[#f99b39] rounded-full flex items-center justify-center mr-3 overflow-hidden shadow-sm shrink-0">
                {msg.customIcon ? (
                  <img src={msg.customIcon} alt="Icon" className="w-full h-full object-cover" />
                ) : (
                  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                )}
              </div>
              <div className="flex-1 flex flex-col justify-center min-w-0">
                <span className="text-[16px] text-black leading-tight truncate">赞赏码-来自{msg.from}</span>
                <span className="text-[13px] text-[#b2b2b2] mt-0.5">{dateStr}</span>
              </div>
              <div className="text-[18px] font-medium text-[#fa9d3b] wechat-amount-font ml-2 shrink-0">
                +{msg.amount}
              </div>
            </div>
          );
        })}
        <div className="h-[100px]"></div>
      </div>
    </div>
  );
};

export default BillList;
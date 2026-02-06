
import React from 'react';
import { PaymentMessage } from '../types';
import EditableText from './EditableText';

interface PaymentCardProps {
  message: PaymentMessage;
  updateMessage: (id: string, updates: Partial<PaymentMessage>) => void;
  onCardClick?: () => void;
}

const PaymentCard: React.FC<PaymentCardProps> = ({ message, updateMessage, onCardClick }) => {
  return (
    <div className="flex flex-col items-center w-full px-3 mb-2">
      {message.timestampSeparator && (
        <div className="my-3 flex justify-center">
          <div className="bg-[#dadada] text-white text-[12px] px-1.5 py-[1px] rounded-[3px] leading-tight select-none">
            <EditableText 
              value={message.timestampSeparator} 
              onSave={(val) => updateMessage(message.id, { timestampSeparator: val })}
              className="hover:bg-white/20 border-none rounded-none"
            />
          </div>
        </div>
      )}
      
      <div 
        className="w-full bg-white rounded-[8px] overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.05)] cursor-pointer active:opacity-95 transition-all"
        onClick={onCardClick}
      >
        <div className="px-[14px] pt-[15px] pb-[12px]">
          <h2 className="text-[17px] text-black mb-3 font-normal">赞赏到账通知</h2>
          
          <div className="flex flex-col items-center mb-3">
            <span className="text-[13px] text-[#888888] mb-0.5">收款金额</span>
            <div className="flex items-baseline text-black wechat-amount-font" onClick={(e) => e.stopPropagation()}>
              <span className="text-2xl mr-0.5 relative top-[-1px]">¥</span>
              <EditableText 
                value={message.amount} 
                className="text-[32px] font-semibold"
                onSave={(val) => updateMessage(message.id, { amount: val })}
              />
            </div>
          </div>

          <div className="border-t border-gray-100 pt-3 space-y-[7px]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start">
              <span className="text-[13.5px] text-[#888888] w-[64px] flex-shrink-0 whitespace-nowrap">来自</span>
              <div className="text-[13.5px] text-black flex-1">
                <EditableText 
                  value={message.from} 
                  onSave={(val) => updateMessage(message.id, { from: val })}
                />
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-[13.5px] text-[#888888] w-[64px] flex-shrink-0 whitespace-nowrap">到账时间</span>
              <div className="text-[13.5px] text-black flex-1">
                <EditableText 
                  value={message.arrivalTime} 
                  onSave={(val) => updateMessage(message.id, { arrivalTime: val })}
                />
              </div>
            </div>
            <div className="flex items-start">
              <span className="text-[13.5px] text-[#888888] w-[64px] flex-shrink-0 whitespace-nowrap">备注</span>
              <div className="text-[13.5px] text-black flex-1 tracking-tighter leading-snug whitespace-nowrap">
                <span className="inline-block">今日收到赞赏</span>
                <EditableText 
                  value={message.remarksCount} 
                  onSave={(val) => updateMessage(message.id, { remarksCount: val })}
                  className="mx-0.5"
                />
                <span className="inline-block">笔，累计金额</span>
                <EditableText 
                  value={message.remarksTotal} 
                  prefix="¥"
                  onSave={(val) => updateMessage(message.id, { remarksTotal: val })}
                  className="ml-0.5 font-medium"
                />
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between px-[14px] py-[11px] border-t border-gray-100 active:bg-gray-50 transition-colors">
          <span className="text-[14px] text-black">查看详情</span>
          <svg className="w-[14px] h-[14px] text-[#cccccc]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default PaymentCard;

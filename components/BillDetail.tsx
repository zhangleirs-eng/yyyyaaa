
import React, { useRef } from 'react';
import { PaymentMessage } from '../types';

interface BillDetailProps {
  message: PaymentMessage;
  onClose: () => void;
  onViewAll: () => void;
  updateMessage: (id: string, updates: Partial<PaymentMessage>) => void;
}

const BillDetail: React.FC<BillDetailProps> = ({ message, onClose, onViewAll, updateMessage }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatDate = (dateStr: string) => {
    const parts = dateStr.split(' ');
    if (parts.length < 2) return dateStr;
    const dateParts = parts[0].split('-');
    if (dateParts.length < 3) return dateStr;
    return `${dateParts[0]}年${dateParts[1]}月${dateParts[2]}日 ${parts[1]}`;
  };

  const orderNumber = `1000108101${message.id.replace(/\D/g, '').substring(0, 10)}${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`;

  const handleIconClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateMessage(message.id, { customIcon: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f2f2f2]">
      {/* Top Half Section (White) */}
      <div className="flex flex-col bg-white shrink-0">
        {/* Header bar */}
        <div className="flex items-center justify-between px-4 h-[48px] bg-white shrink-0">
          <button onClick={onClose} className="p-1 -ml-1 active:opacity-40">
            <svg className="w-6 h-6 text-black opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <button onClick={onViewAll} className="text-[17px] text-black active:opacity-40">全部账单</button>
        </div>

        <div className="flex flex-col items-center pt-2 px-8 pb-7">
          {/* Custom Uploadable Icon */}
          <div 
            className="w-[60px] h-[60px] bg-[#df9e3c] rounded-full flex items-center justify-center mb-3 overflow-hidden shadow-inner cursor-pointer relative group"
            onClick={handleIconClick}
          >
            {message.customIcon ? (
              <img src={message.customIcon} alt="Icon" className="w-full h-full object-cover" />
            ) : (
              <svg viewBox="0 0 100 100" className="w-[38px] h-[38px] text-white" fill="currentColor">
                <path d="M78.6,48.2c0-0.7-0.1-1.3-0.2-2c-0.6-3.1-3.1-5.6-6.2-6.2c-0.6-0.1-1.3-0.2-2-0.2h-17V26.4c0-3.3-0.9-6.3-2.6-8.8 c-1.5-2.2-3.8-3.9-6.5-4.8c-0.8-0.3-1.6-0.5-2.5-0.7c-0.6-0.1-1.2-0.2-1.9-0.2c-1,0-2,0.1-3,0.3c-0.3,0.1-0.6,0.1-1,0.2 c-3,0.9-5.4,3.1-6.6,6c-0.4,1-0.6,2.1-0.6,3.3v4.6h-5.2c-3.3,0-6,2.7-6,6V66c0,3.3,2.7,6,6,6h44c3.3,0,6-2.7,6-6V48.2z M25.8,32.2 c0-1.1,0.9-2,2-2h3.2v37.8h-3.2c-1.1,0-2-0.9-2-2V32.2z M72.6,66c0,1.1-0.9,2-2,2H35V30.2h4.6c1.1,0,2-0.9,2-2v-6.8 c0-0.4,0.1-0.7,0.2-1.1c0.4-1.1,1.4-1.9,2.6-2.3c0.1,0,0.2-0.1,0.3-0.1c0.3-0.1,0.7-0.1,1-0.1c0.3,0,0.5,0,0.8,0.1 c1.2,0.3,2.2,1.2,2.8,2.3c0.7,1.2,1,2.5,1,3.8V42c0,1.1,0.9,2,2,2h20.3c0.4,0,0.7,0.1,1.1,0.2c1.1,0.4,1.9,1.4,2.3,2.6 c0.1,0.3,0.1,0.7,0.1,1.1V66z" />
                <path d="M51.8,55.3l-5.6-5.6c-0.4-0.4-1-0.4-1.4,0s-0.4,1,0,1.4l6.3,6.3c0.4,0.4,1,0.4,1.4,0l12.7-12.7c0.4-0.4,0.4-1,0-1.4 s-1-0.4-1.4,0L51.8,55.3z" />
              </svg>
            )}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px]">更换</div>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/*" 
            />
          </div>

          {/* Title & Amount */}
          <h2 className="text-[15px] text-black mb-3">赞赏码-来自{message.from}</h2>
          <div className="text-[40px] font-medium text-black mb-7 wechat-amount-font tracking-tight leading-none">
            +{message.amount}
          </div>

          {/* Info List */}
          <div className="w-full space-y-[15px]">
            <div className="flex justify-between items-start">
              <span className="text-[14px] text-[#888888] w-[80px] flex-shrink-0">当前状态</span>
              <span className="text-[14px] text-black flex-1 text-left">已存入零钱</span>
            </div>
            <div className="flex justify-between items-start">
              <span className="text-[14px] text-[#888888] w-[80px] flex-shrink-0">收款方备注</span>
              <span className="text-[14px] text-black flex-1 text-left">赞赏码</span>
            </div>
            <div className="flex justify-between items-start">
              <span className="text-[14px] text-[#888888] w-[80px] flex-shrink-0">收款时间</span>
              <span className="text-[14px] text-black flex-1 text-left">{formatDate(message.arrivalTime)}</span>
            </div>
            <div className="flex justify-between items-start">
              <span className="text-[14px] text-[#888888] w-[80px] flex-shrink-0">转账单号</span>
              <span className="text-[14px] text-black flex-1 text-left break-all font-sans tracking-tight leading-snug">
                {orderNumber}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Half Section (Gray) */}
      <div className="flex-1 bg-[#f2f2f2] flex flex-col items-center justify-end pb-[40px] px-10">
        <span className="text-[12px] text-[#b2b2b2] font-normal tracking-wide text-center">本服务由财付通提供</span>
      </div>
    </div>
  );
};

export default BillDetail;
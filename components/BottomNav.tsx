
import React, { useRef } from 'react';

interface BottomNavProps {
  icon?: string | null;
  onUpdateIcon?: (base64: string) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ icon, onUpdateIcon }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleIconClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onUpdateIcon) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateIcon(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 h-[50px] bg-white border-t border-gray-200 flex justify-center z-50">
      <div className="w-full max-w-md flex items-center px-1">
        {/* Left Toggle Icon (Customizable) */}
        <div 
          className="w-[48px] h-full flex items-center justify-center active:bg-gray-100 transition-colors cursor-pointer relative group overflow-hidden"
          onClick={handleIconClick}
        >
          {icon ? (
            <img src={icon} alt="NavIcon" className="w-[20px] h-[20px] object-cover rounded-[2px]" />
          ) : (
            <svg className="w-[20px] h-[20px] text-black opacity-90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="4" y="4" width="6" height="6" rx="1" />
              <rect x="14" y="4" width="6" height="6" rx="1" />
              <rect x="4" y="14" width="6" height="6" rx="1" />
              <rect x="14" y="14" width="6" height="6" rx="1" />
            </svg>
          )}
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="image/*" 
          />
        </div>

        {/* Menu Items */}
        <div className="flex-1 flex items-center h-full">
          <div className="w-[1px] h-[16px] bg-gray-200"></div>
          
          <button className="flex-1 h-full flex items-center justify-center active:bg-gray-100 transition-colors">
            <span className="text-[14px] text-[#333] font-normal">我的账单</span>
          </button>
          
          <div className="w-[1px] h-[16px] bg-gray-200"></div>
          
          <button className="flex-1 h-full flex items-center justify-center active:bg-gray-100 transition-colors">
            <span className="text-[14px] text-[#333] font-normal">支付服务</span>
          </button>
          
          <div className="w-[1px] h-[16px] bg-gray-200"></div>
          
          <button className="flex-1 h-full flex items-center justify-center active:bg-gray-100 transition-colors">
            <span className="text-[14px] text-[#333] font-normal">摇优惠</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BottomNav;

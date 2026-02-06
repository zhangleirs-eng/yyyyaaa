
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import PaymentCard from './components/PaymentCard';
import BottomNav from './components/BottomNav';
import BillList from './components/BillList';
import BillDetail from './components/BillDetail';
import TransitionLoading from './components/TransitionLoading';
import { PaymentMessage } from './types';

const STORAGE_KEY = 'wechat_mock_app_data';

const CHINESE_NICKNAMES = [
  "半夏", "时光凉", "清浅", "逆光", "小怪兽", "柠檬草", "梦醒时分", "浅笑安然", 
  "北纬", "离人愁", "墨色", "如约而至", "南风", "雨季", "微甜", "锦年", 
  "旧时光", "独行侠", "星空", "白茶", "云舒", "遇见", "晴天", "暖阳", 
  "沫沫", "落羽", "初夏", "安静", "简单", "流年", "尘埃", "听雨", 
  "风信子", "紫藤", "蔷薇", "木棉", "纸飞机", "蒲公英", "小确幸", "萤火虫",
  "鹿角", "深巷", "回眸", "浅酌", "醉梦", "清欢", "浮生", "归宿", "余温",
  "青提", "咸鱼", "起风了", "夏至", "冬眠", "白昼", "极光", "萤火", "海盐", "焦糖",
  "迷路", "发呆", "浅夏", "微澜", "星野", "荒岛", "灯火", "阑珊", "莫负", "如斯",
  "清风", "明月", "松林", "泉水", "竹影", "疏星", "晚风", "晨露", "花火", "余烬",
  "浮云", "野鹤", "清酒", "茶香", "墨痕", "琴声", "棋局", "书卷", "画意", "诗情",
  "南寻", "北觅", "东望", "西顾", "归去", "来兮", "知否", "应是", "寻常", "巷陌",
  "旧巷", "长街", "深海", "蓝天", "白云", "远方", "近邻", "故里", "他乡", "此时",
  "彼岸", "微光", "剪影", "重逢", "独奏", "默念", "心动", "温柔", "余生", "指尖",
  "掠影", "溯溪", "远山", "林间", "月半", "惊鸿", "无邪", "清冽", "疏离", "炽热",
  "Archer", "Bella", "Cyrus", "Daisy", "Ethan", "Felix", "Grace", "Hazel", "Ivan", "Juno", 
  "Kevin", "Luna", "Milo", "Nora", "Oscar", "Pearl", "Quinn", "Rose", "Silas", "Thea", 
  "Vera", "Will", "Xena", "Yuna", "Zoe", "Summer", "Jack", "Chloe", "Leon", "Oliver",
  "忘忧草", "月中仙", "白露生", "云中歌", "莫等闲", "半盏茶", "木槿花", "琉璃心", 
  "梨花雨", "清风徐", "南山下", "水中月", "镜中花", "拾荒者", "夜行客", "梦中人",
  "旧情书", "小森林", "风向仪", "慢半拍", "不倒翁", "冷色调", "暖色系", "极简派",
  "岁月静好", "人间值得", "未来可期", "万物可爱", "星河璀璨", "春华秋实", "坐看云起", 
  "不负遇见", "一别两宽", "浮生若梦", "十里春风", "南有嘉鱼", "白驹过隙", "闲看落花",
  "破晓时分", "暮色苍茫", "朝花夕拾", "半步天涯", "时光荏苒", "如梦初醒", "风卷残云",
  "一米阳光", "指尖流年", "墨染锦年", "青涩时光", "浅夏微凉", "故里寻芳", "陌上花开"
];

const pad = (n: number) => n.toString().padStart(2, '0');
const formatDate = (d: Date) => 
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
const formatSep = (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;

const generateInitialMessages = (): PaymentMessage[] => {
  const now = new Date();
  const d1 = new Date(now.getTime() - 120 * 60 * 1000);
  const d2 = new Date(now.getTime() - 110 * 60 * 1000);

  return [
    {
      id: 'msg-1',
      type: 'notification',
      title: '赞赏到账通知',
      subtitle: '收款金额',
      amount: '19.89',
      from: '。',
      arrivalTime: formatDate(d1),
      remarksCount: '1',
      remarksTotal: '19.89',
      timestampSeparator: formatSep(d1)
    },
    {
      id: 'msg-2',
      type: 'notification',
      title: '赞赏到账通知',
      subtitle: '收款金额',
      amount: '19.91',
      from: '清',
      arrivalTime: formatDate(d2),
      remarksCount: '2',
      remarksTotal: '39.80',
      timestampSeparator: formatSep(d2)
    }
  ];
};

type AppView = 'messages' | 'loading' | 'detail' | 'list';

function App() {
  const now = new Date();
  const currentMonthStr = `${now.getFullYear()}年${now.getMonth() + 1}月`;
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<PaymentMessage[]>([]);
  const [summaryMonth, setSummaryMonth] = useState(currentMonthStr);
  const [summaryExpense, setSummaryExpense] = useState('0.00');
  const [summaryIncome, setSummaryIncome] = useState('0.00');
  const [footerIcon, setFooterIcon] = useState<string | null>(null);
  
  const [currentView, setCurrentView] = useState<AppView>('messages');
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null);

  const scrollToBottom = (behavior: ScrollBehavior = 'auto') => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior });
    } else {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior
      });
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    let initialSet = false;
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.messages) {
          setMessages(data.messages);
          initialSet = true;
        }
        if (data.summaryMonth) setSummaryMonth(data.summaryMonth);
        if (data.summaryExpense) setSummaryExpense(data.summaryExpense);
        if (data.summaryIncome) setSummaryIncome(data.summaryIncome);
        if (data.footerIcon) setFooterIcon(data.footerIcon);
      } catch (e) {
        console.error("Failed to load saved data", e);
      }
    }
    
    if (!initialSet) {
      const initial = generateInitialMessages();
      setMessages(initial);
      const total = initial.reduce((acc, msg) => acc + parseFloat(msg.amount || "0"), 0).toFixed(2);
      setSummaryIncome(total);
    }
  }, []);

  useEffect(() => {
    if (currentView === 'messages' && messages.length > 0) {
      const timer = setTimeout(() => scrollToBottom('auto'), 50);
      return () => clearTimeout(timer);
    }
  }, [currentView, messages.length]);

  useEffect(() => {
    const data = {
      messages,
      summaryMonth,
      summaryExpense,
      summaryIncome,
      footerIcon
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [messages, summaryMonth, summaryExpense, summaryIncome, footerIcon]);

  const recalculateChain = (currentMessages: PaymentMessage[]) => {
    let runningTotal = 0;
    const updatedMessages = currentMessages.map((msg, index) => {
      const amountNum = parseFloat(msg.amount) || 0;
      runningTotal += amountNum;
      return {
        ...msg,
        remarksCount: (index + 1).toString(),
        remarksTotal: runningTotal.toFixed(2)
      };
    });
    setSummaryIncome(runningTotal.toFixed(2));
    return updatedMessages;
  };

  const updateMessage = (id: string, updates: Partial<PaymentMessage>) => {
    setMessages(prev => {
      if (updates.hasOwnProperty('customIcon')) {
        return prev.map(msg => ({ ...msg, customIcon: updates.customIcon }));
      }

      const newMessages = prev.map(msg => 
        msg.id === id ? { ...msg, ...updates } : msg
      );
      if (updates.hasOwnProperty('amount')) {
        return recalculateChain(newMessages);
      }
      return newMessages;
    });
  };

  const addMessage = () => {
    let nextDate: Date;
    
    if (messages.length === 0) {
      nextDate = new Date(Date.now() - 2 * 60 * 60 * 1000);
    } else {
      const lastMsg = messages[messages.length - 1];
      const lastDate = new Date(lastMsg.arrivalTime.replace(/-/g, '/'));
      const incrementSeconds = (Math.floor(Math.random() * 6) + 5) * 60 + Math.floor(Math.random() * 60);
      nextDate = new Date(lastDate.getTime() + incrementSeconds * 1000);
    }

    const currentAmountStr = "19.91";
    const arrivalTimeStr = formatDate(nextDate);
    const separatorStr = formatSep(nextDate);
    const randomName = CHINESE_NICKNAMES[Math.floor(Math.random() * CHINESE_NICKNAMES.length)];

    const existingIcon = messages.length > 0 ? messages[0].customIcon : undefined;

    const newMessage: PaymentMessage = {
      id: `msg-${Date.now()}`,
      type: 'notification',
      title: '赞赏到账通知',
      subtitle: '收款金额',
      amount: currentAmountStr,
      from: randomName,
      arrivalTime: arrivalTimeStr,
      remarksCount: (messages.length + 1).toString(),
      remarksTotal: "0",
      timestampSeparator: separatorStr,
      customIcon: existingIcon
    };
    
    setMessages(prev => recalculateChain([...prev, newMessage]));

    setTimeout(() => scrollToBottom('smooth'), 100);
  };

  const clearMessages = () => {
    setMessages([]);
    setSummaryIncome('0.00');
  };

  const handleCardClick = (id: string) => {
    setSelectedMessageId(id);
    setCurrentView('loading');
  };

  const selectedMessage = messages.find(m => m.id === selectedMessageId);

  if (currentView === 'loading') {
    return <TransitionLoading onFinish={() => setCurrentView('detail')} />;
  }

  if (currentView === 'detail' && selectedMessage) {
    return (
      <div className="flex flex-col h-screen bg-[#f2f2f2] safe-top-detail">
        <BillDetail 
          message={selectedMessage} 
          onClose={() => setCurrentView('messages')} 
          onViewAll={() => setCurrentView('list')}
          updateMessage={updateMessage}
        />
      </div>
    );
  }

  if (currentView === 'list') {
    return (
      <div className="flex flex-col h-screen bg-[#f7f7f7] safe-top">
        <BillList 
          messages={messages} 
          onBack={() => setCurrentView('detail')} 
          summaryMonth={summaryMonth}
          setSummaryMonth={setSummaryMonth}
          summaryExpense={summaryExpense}
          setSummaryExpense={setSummaryExpense}
          summaryIncome={summaryIncome}
          setSummaryIncome={setSummaryIncome}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#ededed] hide-scrollbar safe-top">
      <div className="w-full bg-[#ededed] sticky top-0 z-50">
        <div className="max-w-md mx-auto">
          <Header 
            onTitleClick={addMessage} 
            onSettingsClick={clearMessages}
          />
        </div>
      </div>
      
      <main className="flex-1 overflow-y-auto hide-scrollbar pt-1 pb-[60px]">
        <div className="max-w-md mx-auto">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center pt-20 text-gray-400">
              <svg className="w-16 h-16 opacity-20 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <p className="text-[14px]">暂无通知，点击上方“微信支付”添加</p>
            </div>
          ) : (
            messages.map((msg) => (
              <PaymentCard 
                key={msg.id} 
                message={msg} 
                updateMessage={updateMessage} 
                onCardClick={() => handleCardClick(msg.id)}
              />
            ))
          )}
          <div ref={messagesEndRef} className="h-4"></div>
        </div>
      </main>

      <BottomNav icon={footerIcon} onUpdateIcon={setFooterIcon} />
    </div>
  );
}

export default App;
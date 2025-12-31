import React, { useState, useEffect } from 'react';
import { 
  Check, 
  AlertCircle, 
  Clock, 
  Smartphone, 
  ArrowRight, 
  TrendingUp, 
  ShieldCheck, 
  Zap,
  MessageCircle,
  Calculator,
  X,
  QrCode,
  Loader2,
  Send
} from 'lucide-react';
// EmailJS 라이브러리 (없으면 npm install @emailjs/browser)
import emailjs from '@emailjs/browser';

// --- [사장님! EmailJS 키 값 3개를 다시 채워주세요] ---
const EMAILJS_SERVICE_ID = "service_h50oxjb";   
const EMAILJS_TEMPLATE_ID = "template_h759l8n"; 
const EMAILJS_PUBLIC_KEY = "Moizd4f_Mi8nmZa5C";   

const KAKAO_LINK = "https://open.kakao.com/o/s0BMed9h";

// 버튼별 맞춤 브릿지 문구 데이터 (요청하신 내용 반영 완료)
const BRIDGE_DATA = {
  saving: {
    title: "수수료 0원, 오늘 바로 50만원 더 버세요!",
    desc: "1:1 채팅방에서 맞춤 견적을 확인하세요.",
    highlight: "비용 절감"
  },
  bid: {
    // [수정됨] 요청하신 문구 적용 완료
    title: "당일 매칭, 당일 상차 완료!",
    desc: "1:1 채팅방 연결 후 바로 입찰 가능합니다.",
    highlight: "즉시 낙찰"
  },
  alert: {
    title: "알짜 매물 실시간 알림 서비스!",
    desc: "추천 정보를 받으실 채팅방으로 연결합니다.",
    highlight: "정보 선점"
  },
  entry: {
    title: "그래플 매칭 지원팀으로 연결 중입니다...",
    desc: "1:1 채팅방에서 승인 후 바로 활동해 보세요.",
    highlight: "안전 거래"
  }
};

// --- [Components] ---

// 1. PC 전용 브릿지 모달 (QR + 번호입력 + 이메일전송)
const PCBridgeModal = ({ type, onClose }) => {
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState('idle'); // idle, sending, success, error
  const data = BRIDGE_DATA[type] || BRIDGE_DATA.entry;

  const handleSendNumber = (e) => {
    e.preventDefault();
    if (phone.length < 10) {
      alert("올바른 휴대폰 번호를 입력해주세요.");
      return;
    }

    setStatus('sending');

    const templateParams = {
      phone: phone,
      type: data.highlight 
    };

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY)
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setStatus('success');
      }, (err) => {
        console.log('FAILED...', err);
        alert("전송에 실패했습니다. 잠시 후 다시 시도해주세요.");
        setStatus('idle');
      });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-slate-900/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl relative flex flex-col md:flex-row">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full hover:bg-slate-200 z-10 transition-colors">
          <X size={24} className="text-slate-500" />
        </button>

        {/* 왼쪽: QR 코드 섹션 */}
        <div className="w-full md:w-1/2 bg-slate-50 p-10 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-slate-200">
          <div className="mb-6">
            <span className="bg-yellow-400 text-slate-900 px-3 py-1 rounded-full text-xs font-black tracking-tighter mb-4 inline-block">
              {data.highlight}
            </span>
            <h3 className="text-2xl font-black text-slate-900 tracking-tighter mb-2 whitespace-pre-line">
              {data.title}
            </h3>
            <p className="text-slate-500 text-sm font-black tracking-tighter">
              {data.desc}
            </p>
          </div>
          
          <div className="bg-white p-4 rounded-2xl shadow-lg mb-4 border border-slate-100">
            <img 
              src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(KAKAO_LINK)}`} 
              alt="카카오톡 연결 QR" 
              className="w-40 h-40"
            />
          </div>
          <p className="text-slate-400 text-xs font-black tracking-tighter flex items-center gap-1">
            <Smartphone size={14} /> 휴대폰 카메라로 스캔하면 바로 연결됩니다
          </p>
        </div>

        {/* 오른쪽: 번호 입력 섹션 */}
        <div className="w-full md:w-1/2 p-10 flex flex-col justify-center bg-white">
          <div className="mb-8">
            <h3 className="text-2xl font-black text-slate-900 tracking-tighter mb-2">
              💬 문자로 링크 받기
            </h3>
            <p className="text-slate-500 text-sm font-black tracking-tighter leading-relaxed">
              PC 카톡이 없으신가요? <br/>
              번호를 남겨주시면 <strong>1:1 채팅방 링크</strong>를 보내드립니다.
            </p>
          </div>

          {status !== 'success' ? (
            <form onSubmit={handleSendNumber} className="space-y-4">
              <div>
                <input 
                  type="tel" 
                  placeholder="휴대폰 번호 입력 (숫자만)" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
                  disabled={status === 'sending'}
                  className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-blue-500 focus:outline-none font-black text-lg placeholder:text-slate-300 transition-colors disabled:opacity-50"
                />
              </div>
              <button 
                type="submit"
                disabled={status === 'sending'}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-black text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200 disabled:bg-slate-400"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="animate-spin" size={20} /> 전송 중...
                  </>
                ) : (
                  <>
                    링크 문자 받기 <Send size={20} />
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="bg-green-50 border border-green-100 rounded-2xl p-6 text-center animate-fade-in">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Check size={24} strokeWidth={3} />
              </div>
              <h4 className="text-lg font-black text-green-800 tracking-tighter mb-1">전송 요청 완료!</h4>
              <p className="text-green-700 text-sm font-black tracking-tighter leading-relaxed">
                잠시만 기다려 주시면 입력하신 번호로<br/>링크를 보내 드립니다. 확인해 주세요!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// 2. 모바일 전용 로딩 오버레이
const MobileBridgeOverlay = ({ type }) => {
  const data = BRIDGE_DATA[type] || BRIDGE_DATA.entry;
  
  return (
    <div className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center px-6 text-center">
      <div className="mb-8 relative">
        <div className="w-20 h-20 border-4 border-slate-100 border-t-yellow-400 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <img src="https://upload.wikimedia.org/wikipedia/commons/e/e3/KakaoTalk_logo.svg" alt="kakao" className="w-8 h-8 opacity-50" />
        </div>
      </div>
      
      <h3 className="text-2xl font-black text-slate-900 tracking-tighter mb-4 animate-pulse">
        그래플 매칭 지원팀으로<br/>연결 중입니다...
      </h3>
      
      <div className="bg-slate-50 p-6 rounded-2xl max-w-xs w-full mx-auto border border-slate-100 shadow-sm">
        <p className="text-slate-400 text-xs font-black tracking-tighter mb-2 text-blue-600">
          {data.highlight}
        </p>
        <p className="text-slate-600 text-lg font-black tracking-tighter leading-tight">
          {data.desc}
        </p>
      </div>
      <p className="mt-8 text-slate-300 text-xs font-black tracking-tighter">잠시 후 카카오톡이 실행됩니다.</p>
    </div>
  );
};

const Navbar = ({ onCTA }) => (
  <nav className="fixed top-12 w-full bg-white/80 backdrop-blur-md z-40 border-b border-slate-100 py-3 px-6">
    <div className="max-w-7xl mx-auto flex justify-between items-center">
      <div className="flex items-center gap-2">
        <span className="text-2xl font-black text-slate-900 tracking-tighter cursor-pointer" onClick={() => window.scrollTo(0,0)}>Grapple</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-black text-slate-600 tracking-tighter">
        <a href="#comparison" className="hover:text-blue-600 transition-colors">플랫폼 비교</a>
        <a href="#proof" className="hover:text-blue-600 transition-colors">성공 사례</a>
        <a href="#cta-section" className="hover:text-blue-600 transition-colors">무료 입장</a>
      </div>
      <button 
        onClick={() => onCTA('entry')}
        className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-black tracking-tighter hover:bg-blue-700 transition-all shadow-md shadow-blue-200"
      >
        무료 입장하기
      </button>
    </div>
  </nav>
);

const App = () => {
  const [timer, setTimer] = useState("D-Day 계산 중...");
  const [bridgeState, setBridgeState] = useState({ 
    isOpen: false,    
    mode: null,       
    type: 'entry'     
  });

  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes pulse-red {
          0%, 100% { background-color: #dc2626; }
          50% { background-color: #ef4444; }
      }
      .animate-pulse-red {
          animation: pulse-red 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
      }
      @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
      }
      .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
      }
      .hero-dark-bg {
          background-color: #0f172a;
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  useEffect(() => {
    const targetDate = new Date('2026-01-05T00:00:00').getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const diff = targetDate - now;
      if (diff < 0) {
        setTimer("유료화 시작됨");
        clearInterval(interval);
        return;
      }
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
      const s = Math.floor((diff % (1000 * 60)) / 1000).toString().padStart(2, '0');
      setTimer(`D-${d}일 ${h}:${m}:${s}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCTA = (buttonType) => {
    const userAgent = navigator.userAgent.toLowerCase();
    const isMobile = /iphone|ipad|ipod|android/i.test(userAgent);

    if (isMobile) {
      setBridgeState({ isOpen: true, mode: 'mobile', type: buttonType });
      setTimeout(() => {
        window.location.href = KAKAO_LINK;
        setTimeout(() => setBridgeState({ isOpen: false, mode: null, type: 'entry' }), 1000);
      }, 2500); 
    } else {
      setBridgeState({ isOpen: true, mode: 'pc', type: buttonType });
    }
  };

  const closeBridge = () => {
    setBridgeState({ ...bridgeState, isOpen: false });
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 overflow-x-hidden selection:bg-blue-100 selection:text-blue-700 font-black tracking-tighter">
      
      {/* Bridge Modals */}
      {bridgeState.isOpen && bridgeState.mode === 'pc' && (
        <PCBridgeModal type={bridgeState.type} onClose={closeBridge} />
      )}
      {bridgeState.isOpen && bridgeState.mode === 'mobile' && (
        <MobileBridgeOverlay type={bridgeState.type} />
      )}

      {/* 1. Header */}
      <div className="fixed top-0 w-full animate-pulse-red text-white py-3 px-4 z-[60] flex justify-center items-center gap-2 md:gap-4 text-sm md:text-base font-black tracking-tighter shadow-xl">
        <Clock size={18} className="animate-bounce" />
        <span className="tracking-tighter">
          고래장터 유료화 전환까지 <span className="text-yellow-300">{timer}</span>
        </span>
        <div className="hidden sm:block h-4 w-px bg-white/30 mx-2" />
        <span className="hidden sm:inline bg-white/20 px-2 py-0.5 rounded text-xs font-black tracking-tighter">무료 입찰방 신청 대기중</span>
      </div>

      <Navbar onCTA={handleCTA} />

      {/* 2. Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-32 pb-32 hero-dark-bg border-b-[12px] border-blue-600">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-blue-500/10 blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-indigo-500/10 blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-6xl px-6 text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-10 bg-blue-500/10 border border-blue-500/30 text-blue-300 rounded-full text-sm font-black tracking-tighter">
            <Zap size={14} className="text-yellow-400 fill-yellow-400" />
            고래장터 유료화 긴급 대피소
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black text-white leading-[1.1] mb-10 tracking-tighter">
            대표님의 <span className="text-yellow-400">피땀 어린 마진</span>, <br />
            플랫폼이 아닌 대표님이 <br />
            가져가야 마땅합니다.
          </h1>
          
          <p className="text-xl md:text-3xl text-slate-400 mb-14 max-w-4xl mx-auto leading-relaxed font-black tracking-tighter">
            고래장터 유료화로 인한 비용 부담, <span className="text-white">그래플</span>이 끝내겠습니다.<br className="hidden md:block" />
            <span className="text-white underline decoration-yellow-400 underline-offset-8 decoration-4">입찰 수수료 0원</span>으로 대표님의 마진을 지켜드립니다.
          </p>
          
          <div className="flex flex-col items-center gap-6">
            <button 
              className="group relative inline-flex items-center justify-center px-12 py-8 text-3xl font-black text-slate-900 bg-yellow-400 rounded-2xl hover:bg-yellow-300 transition-all transform hover:scale-105 shadow-[0_20px_50px_rgba(250,204,21,0.4)] active:scale-95 tracking-tighter"
              onClick={() => handleCTA('saving')}
            >
              지금 내 월이용료 50만원 지키기
              <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" strokeWidth={5} size={32} />
            </button>
            <div className="flex items-center gap-4 text-slate-500 text-sm font-black tracking-tighter">
              <span className="flex items-center gap-1"><ShieldCheck size={16} /> 신속한 사업자 인증 완료 후 즉시 입장</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Comparison Section */}
      <section id="comparison" className="relative py-28 bg-white px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tighter leading-tight">플랫폼 기부금 600만 원, <br />이제 대표님 수익으로 돌려드립니다.</h2>
            <p className="text-slate-500 text-xl font-black tracking-tighter leading-relaxed">월 50만 원의 서비스 이용료는 단순한 비용이 아닙니다.<br />대표님이 현장에서 흘린 땀의 가치입니다. 그 가치를 그래플이 보존해 드립니다.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
            {/* 좌측: 고래장터 */}
            <div className="bg-slate-50 rounded-3xl p-10 border-2 border-slate-100 relative overflow-hidden">
              <div className="flex items-center gap-2 mb-10">
                <span className="px-3 py-1 bg-slate-200 text-slate-600 text-xs font-black rounded-md tracking-tighter">기존 방식</span>
                <h3 className="text-2xl font-black text-slate-400 tracking-tighter">고래장터 (유료 모델)</h3>
              </div>
              <ul className="space-y-8">
                <li className="flex items-start gap-4 text-slate-400 line-through decoration-slate-300">
                  <AlertCircle size={24} className="shrink-0 text-slate-300" />
                  <span className="text-xl font-black tracking-tighter">월 이용료 최대 50만원 지출 발생</span>
                </li>
                <li className="flex items-start gap-4 text-slate-400 line-through decoration-slate-300">
                  <AlertCircle size={24} className="shrink-0 text-slate-300" />
                  <span className="text-xl font-black tracking-tighter">기약 없는 경매 마감 대기 (최장 며칠 소요)</span>
                </li>
                <li className="flex items-start gap-4 text-slate-400 line-through decoration-slate-300">
                  <AlertCircle size={24} className="shrink-0 text-slate-300" />
                  <span className="text-xl font-black tracking-tighter">회원권 등급별 차별 대우</span>
                </li>
              </ul>
            </div>

            {/* 우측: 그래플 */}
            <div className="bg-blue-600 rounded-3xl p-10 shadow-2xl shadow-blue-300 relative overflow-hidden border-2 border-blue-400 flex flex-col justify-between">
              <div>
                <div className="absolute top-0 right-0 bg-yellow-400 text-slate-900 px-6 py-2 rounded-bl-3xl text-sm font-black shadow-lg tracking-tighter">
                  현명한 선택
                </div>
                <div className="flex items-center gap-2 mb-10">
                  <span className="px-3 py-1 bg-blue-500 text-white text-xs font-black rounded-md tracking-tighter">새로운 기준</span>
                  <h3 className="text-2xl font-black text-white tracking-tighter">그래플 (Grapple)</h3>
                </div>
                <ul className="space-y-8">
                  <li className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center shrink-0">
                      <Check size={20} className="text-blue-900" strokeWidth={4} />
                    </div>
                    <div>
                      <span className="text-2xl font-black text-white block tracking-tighter">이용료 0원 (평생 무료)</span>
                      <p className="text-blue-100 text-base mt-1 font-black tracking-tighter opacity-80">플랫폼 수수료 전액 사장님 마진으로</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center shrink-0">
                      <Check size={20} className="text-blue-900" strokeWidth={4} />
                    </div>
                    <div>
                      <span className="text-2xl font-black text-white block tracking-tighter">당일 입찰 완료 원칙</span>
                      <p className="text-blue-100 text-base mt-1 font-black tracking-tighter opacity-80">견적 제출 당일 매칭 결과 & 상차일 확정</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center shrink-0">
                      <Check size={20} className="text-blue-900" strokeWidth={4} />
                    </div>
                    <div>
                      <span className="text-2xl font-black text-white block tracking-tighter">모두 동일한 파트너 권한</span>
                      <p className="text-blue-100 text-base mt-1 font-black tracking-tighter opacity-80">등급제 없는 공정한 입찰 기회</p>
                    </div>
                  </li>
                </ul>
              </div>
              
              {/* [복구 완료] 버튼: 클릭 시 'bid' 타입으로 인식되어 맞춤 문구 노출 */}
              <button 
                onClick={() => handleCTA('bid')}
                className="mt-12 w-full bg-white text-blue-600 py-5 rounded-2xl font-black text-xl tracking-tighter hover:bg-blue-50 transition-all shadow-xl transform active:scale-95"
              >
                지금 즉시 무료 낙찰받고 바로 상차가기
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Proof Section */}
      <section id="proof" className="relative py-28 bg-slate-50 border-y-2 border-slate-200 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tighter leading-tight">이미 증명된 실거래의 힘</h2>
            <p className="text-slate-500 text-2xl font-black tracking-tighter">이제 대표님 차례입니다.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {/* [카드 1] 알짜 매물 인증 */}
            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-200 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer" onClick={() => handleCTA('bid')}>
              <div className="h-64 bg-slate-800 relative flex items-center justify-center overflow-hidden">
                <img src="https://images.unsplash.com/photo-1605557202115-b6554b9b313d?q=80&w=2070&auto=format&fit=crop" alt="구리 0.9톤" className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700" />
                <div className="relative z-20 text-white text-center p-6">
                  <span className="text-2xl font-black tracking-tighter">구리 0.9톤</span>
                  <p className="text-sm font-black tracking-tighter opacity-80 mt-1">(약 1,000만원 규모)</p>
                </div>
                <div className="absolute top-4 left-4 z-20 bg-yellow-400 text-slate-900 px-4 py-1.5 rounded-full text-xs font-black shadow-lg tracking-tighter">알짜 매물 인증</div>
              </div>
              <div className="p-8">
                <h4 className="font-black text-2xl mb-4 text-slate-900 tracking-tighter leading-tight">수수료 0원, 대표님 마진이 100% 보존됩니다</h4>
                <p className="text-slate-500 font-black tracking-tighter leading-relaxed">"구리 0.9톤. 단 한 번의 상차로 1,000만 원 매출. 대표님이 피땀 흘려 작업해 만든 소중한 마진을 수수료 10원도 가져가지 않고 그래플이 끝까지 지켜드립니다"</p>
              </div>
            </div>

            {/* [카드 2] 실시간 매칭 */}
            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-200 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer" onClick={() => handleCTA('bid')}>
              <div className="h-64 bg-blue-50 relative flex flex-col items-center justify-center p-6 overflow-hidden">
                <div className="w-full space-y-4 relative z-10">
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-blue-100 w-[90%] transform -rotate-2">
                        <p className="text-xs font-black text-gray-800 tracking-tighter uppercase">"사장님, 고철 15톤 오늘 상차 가능한가요?"</p>
                    </div>
                    <div className="bg-blue-600 p-4 rounded-2xl shadow-md w-[90%] ml-auto transform rotate-2">
                        <p className="text-xs font-black text-white tracking-tighter">"견적 확인했습니다. 상차일 잡으시죠."</p>
                    </div>
                </div>
                <div className="absolute top-4 left-4 z-20 bg-blue-600 text-white px-4 py-1.5 rounded-full text-xs font-black shadow-lg tracking-tighter">실시간 매칭</div>
              </div>
              <div className="p-8">
                <h4 className="font-black text-2xl mb-4 text-slate-900 tracking-tighter leading-tight">지금 이 시간에도 공장에서 연락이 옵니다</h4>
                <p className="text-slate-500 font-black tracking-tighter leading-relaxed">"기약 없이 며칠 동안 경매 마감까지 대기하지 마세요. 그 시간에 대표님은 당일 낙찰 받고 바로 상차일 잡은 후에, 그래플에서 다른 입찰에 또 참여하세요."</p>
              </div>
            </div>

            {/* [카드 3] 지역권 선점 */}
            <div className="group bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-200 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer" onClick={() => handleCTA('saving')}>
              <div className="h-64 bg-slate-800 relative flex items-center justify-center overflow-hidden">
                <img src="https://picsum.photos/seed/factory/600/400" alt="방통 고철" className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700" />
                <div className="relative z-20 text-white text-center p-6">
                  <span className="text-2xl font-black tracking-tighter">직거래 공장 확보</span>
                </div>
                <div className="absolute top-4 left-4 z-20 bg-yellow-400 text-slate-900 px-4 py-1.5 rounded-full text-xs font-black shadow-lg tracking-tighter">지역권 선점</div>
              </div>
              <div className="p-8">
                <h4 className="font-black text-2xl mb-4 text-slate-900 tracking-tighter leading-tight">내 지역 공장 물량, 뺏기지 말고 선점하세요</h4>
                <p className="text-slate-500 font-black tracking-tighter leading-relaxed">"그래플은 사장님과 공장이 직접 신뢰를 쌓고 장기 거래를 하도록 돕습니다. 외부 경쟁자에게 우리 지역 물량을 뺏기지 말고, 나만의 든든한 거래처를 만드세요."</p>
              </div>
            </div>
          </div>
          
          {/* 실시간 거래 알림 받기 블록 */}
          <div className="relative bg-white border-2 border-blue-100 rounded-[2.5rem] p-10 md:p-14 shadow-xl flex flex-col md:flex-row items-center justify-between gap-10 z-20 overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-blue-50 rounded-full -translate-y-1/2 translate-x-1/2 -z-10" />
            <div className="flex items-center gap-8">
              <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center shadow-lg shadow-blue-200 shrink-0">
                <Smartphone className="text-white" size={40} strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter mb-2">실시간 거래 알림 받기</h3>
                <p className="text-slate-500 text-lg font-black tracking-tighter">지금 입장하시면 오늘의 시세와 낙찰 내역을 즉시 보내드립니다.</p>
              </div>
            </div>
            <button 
              onClick={() => handleCTA('alert')} 
              className="w-full md:w-auto px-12 py-6 bg-blue-600 text-white font-black text-xl tracking-tighter rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 transform hover:scale-105 active:scale-95 shrink-0"
            >
              알림 신청하기
            </button>
          </div>
        </div>
      </section>

      {/* 6. Final CTA Section */}
      <section id="cta-section" className="relative py-32 bg-slate-900 text-white px-6 overflow-hidden border-t-[12px] border-yellow-400">
        <div className="absolute inset-0 z-0 opacity-20">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-600 via-transparent to-transparent" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-7xl font-black mb-12 tracking-tighter leading-[1.1]">
            남들 <span className="text-red-500">월 50만원</span> 낼 때,<br /> 
            사장님은 <span className="text-yellow-400 underline underline-offset-8 decoration-8 decoration-yellow-400/20">'수익'</span>으로 남기세요
          </h2>
          <p className="text-xl md:text-2xl text-slate-400 mb-16 font-black tracking-tighter leading-relaxed">
            신청 즉시 1:1 카톡으로 연결되며,<br /> 
            <span className="text-white">1분 사업자 인증</span> 후 바로 실시간 입찰방에 입장하실 수 있습니다.
          </p>
          
          <div className="flex flex-col items-center gap-8">
            <button 
              className="w-full md:w-auto bg-yellow-400 text-slate-900 px-16 py-10 rounded-[2.5rem] text-4xl font-black tracking-tighter hover:bg-yellow-300 transition-all shadow-[0_30px_70px_rgba(250,204,21,0.4)] flex items-center justify-center gap-6 group active:scale-95"
              onClick={() => handleCTA('entry')}
            >
              <Smartphone size={48} strokeWidth={3} />
              무료 입찰방 입장하기
              <ArrowRight className="group-hover:translate-x-3 transition-transform" strokeWidth={5} size={48} />
            </button>
            <div className="bg-white/5 border border-white/10 px-8 py-4 rounded-full flex items-center gap-4">
              <AlertCircle size={24} className="text-yellow-400" strokeWidth={3} />
              <p className="text-base text-slate-400 font-black tracking-tighter">
                <span className="text-white">주의:</span> 사업자 확인이 안 될 경우 입장이 거절될 수 있습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-2 mb-6 justify-center md:justify-start">
              <span className="text-3xl font-black tracking-tighter text-slate-900">Grapple</span>
            </div>
            <p className="text-slate-400 text-base font-black tracking-tighter max-w-sm leading-relaxed">
              우리는 참여자 모두의 이익을 지향합니다.<br /> 
              거래의 모든 가치를 사장님께 돌려드립니다.
            </p>
          </div>
          <div className="flex gap-12 text-sm font-black tracking-tighter text-slate-500 uppercase">
            <a href="#" className="hover:text-blue-600 transition-colors">이용약관</a>
            <a href="#" className="hover:text-blue-600 transition-colors">개인정보처리방침</a>
            <a href="#" className="hover:text-blue-600 transition-colors">사업자정보확인</a>
          </div>
        </div>
        <div className="mt-16 text-center text-slate-300 text-xs font-black tracking-tighter">
          © 2025 GRAPPLE CORP. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </div>
  );
};

export default App;
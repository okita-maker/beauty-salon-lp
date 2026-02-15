import Image from "next/image";
import Link from "next/link";

export default function SalonPage() {
  return (
    <div className="min-h-screen bg-[#FDFDFD] text-[#4a5568] font-sans overflow-x-hidden">
      
      {/* ▼ ヘッダー */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-sm z-50 py-4 border-b border-gray-100">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <h1 className="text-xl font-medium tracking-widest text-[#5BA4CF]">
            Ciel <span className="text-xs text-gray-400 ml-2">private salon</span>
          </h1>
          <Link href="/booking">
            <button className="bg-[#5BA4CF] text-white px-6 py-2 rounded-full text-sm hover:bg-[#4a8eb5] transition duration-300 shadow-lg shadow-blue-100">
              ご予約・お問い合わせ
            </button>
          </Link>
        </div>
      </header>


      {/* ▼ ヒーローエリア（ナイス調整！bg-white/60） */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="/hero-bg.jpg"
            alt="Salon Interior"
            fill
            className="object-cover opacity-90"
            priority
            unoptimized
          />
          {/* ▼ あなたが調整したベストな濃さ！ */}
          <div className="absolute inset-0 bg-white/60"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <p className="text-[#5BA4CF] font-medium tracking-[0.3em] mb-6 animate-fade-in-up">
            New Open
          </p>
          <h2 className="text-4xl md:text-5xl font-medium leading-relaxed tracking-wider mb-8 text-gray-700">
            海と空に抱かれる、<br />
            私だけの休日。
          </h2>
          <p className="text-sm md:text-base text-gray-600 tracking-widest leading-loose">
            日常の喧騒を離れ、<br className="md:hidden"/>本来の自分に戻る時間を。
          </p>
        </div>
      </section>


      {/* ▼ コンセプトエリア */}
      <section className="py-24 container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
          <div className="md:w-1/2 relative h-[500px] w-full">
            <div className="absolute top-0 left-0 w-3/4 h-3/4 shadow-2xl rounded-tr-[100px] overflow-hidden z-10">
              <Image src="/concept2.jpg" alt="青い空と教会" fill className="object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 w-2/3 h-2/3 shadow-2xl rounded-bl-[100px] overflow-hidden border-8 border-white z-20">
              <Image src="/concept1.jpg" alt="鐘" fill className="object-cover" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-50 rounded-full -z-10 blur-3xl"></div>
          </div>
          <div className="md:w-1/2 flex justify-center md:justify-start">
            <div className="writing-vertical-rl text-lg md:text-xl leading-loose tracking-widest text-gray-700 h-[400px]">
              <p className="mb-12">透き通るような青、<br />包み込むような白。</p>
              <p className="mb-12">地中海の風を感じる空間で<br />心と身体を解き放つ。</p>
              <p>あなたの「素」の美しさを<br />引き出すお手伝いをいたします。</p>
            </div>
          </div>
        </div>
      </section>


      {/* ▼ メニューエリア */}
      <section className="py-24 bg-[#F0F7FA]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-3xl text-[#5BA4CF] font-medium tracking-widest mb-4">MENU</h3>
            <p className="text-xs text-gray-400">心と体を整えるメニュー</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "鍼灸コース", time: "60min", price: "¥8,800", desc: "全身のツボを刺激し、自律神経を整えます。", img: "/menu-harikyu.png" },
              { title: "美容鍼", time: "45min", price: "¥6,500", desc: "お顔のむくみやたるみに。内側から輝く肌へ。", img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2074&auto=format&fit=crop" },
              { title: "アロマ整体", time: "90min", price: "¥12,000", desc: "香りに包まれながら、深いリラクゼーションを。", img: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=2070&auto=format&fit=crop" },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition duration-300 border border-transparent hover:border-blue-100 group overflow-hidden">
                <div className="relative h-48 w-full">
                  <Image src={item.img} alt={item.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-8">
                  <div className="w-12 h-1 bg-[#5BA4CF] mb-6 group-hover:w-24 transition-all duration-500"></div>
                  <h4 className="text-xl font-medium mb-2 text-gray-700">{item.title}</h4>
                  <div className="flex items-end gap-2 mb-4">
                    <span className="text-sm text-gray-400">{item.time}</span>
                    <span className="text-xl text-[#5BA4CF]">{item.price}</span>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="border border-[#5BA4CF] text-[#5BA4CF] px-10 py-3 rounded-full hover:bg-[#5BA4CF] hover:text-white transition duration-300">すべてのメニューを見る</button>
          </div>
        </div>
      </section>


      {/* ▼ こだわりエリア */}
      <section className="py-24 container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#5BA4CF] tracking-widest mb-2">CONCEPT</p>
          <h3 className="text-2xl font-medium">3つのこだわり</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-12 text-center">
          {[
            { title: "完全個室", sub: "Private", img: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop" },
            { title: "丁寧なカウンセリング", sub: "Counseling", img: "/concept-counseling.png" },
            { title: "オーダーメイド施術", sub: "Original", img: "/concept-original.png" },
          ].map((point, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-40 h-40 rounded-full shadow-lg mb-6 border-4 border-[#F0F7FA] relative overflow-hidden group">
                <Image src={point.img} alt={point.title} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <h4 className="text-lg font-medium mb-2">{point.title}</h4>
              <p className="text-xs text-[#5BA4CF] tracking-widest">{point.sub}</p>
            </div>
          ))}
        </div>
      </section>


      {/* ▼ スタッフ紹介（画像を差し替えました！） */}
      <section className="py-24 bg-[#FDFDFD]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
            <div className="w-full md:w-1/3 relative h-80 rounded-2xl overflow-hidden shadow-md">
              {/* ▼ ここを変更：あなたの用意した画像を指定 */}
              <Image 
                src="/staff-okita.png" 
                alt="Staff Maker Okita" 
                fill 
                className="object-cover" 
              />
            </div>
            <div className="w-full md:w-2/3 text-center md:text-left">
              <p className="text-[#5BA4CF] tracking-widest text-sm mb-2">OWNER THERAPIST</p>
              <h3 className="text-2xl font-medium mb-6">田中 メイカ <span className="text-base text-gray-400 ml-2">Tanaka Meika</span></h3>
              <p className="text-gray-500 leading-loose mb-6">
                「本来の自分に戻る時間」を大切にしています。<br />
                日々頑張るあなたの心と身体に寄り添い、<br />
                内側からの美しさを引き出すお手伝いをさせてください。<br />
                初めての方も、どうぞお家に帰るような気持ちでお越しくださいね。
              </p>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                <span className="bg-[#F0F7FA] text-[#5BA4CF] px-3 py-1 rounded-full text-xs">鍼灸師</span>
                <span className="bg-[#F0F7FA] text-[#5BA4CF] px-3 py-1 rounded-full text-xs">アロマテラピー検定1級</span>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ▼ よくある質問 (Q&A) */}
      <section className="py-24 bg-[#F0F7FA]">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-16">
            <p className="text-[#5BA4CF] tracking-widest mb-2">Q & A</p>
            <h3 className="text-2xl font-medium">よくあるご質問</h3>
          </div>
          <div className="space-y-4">
            {[
              { q: "鍼（はり）は痛くないですか？", a: "髪の毛ほどの細い鍼を使用するため、ほとんど痛みは感じません。心地よい刺激で眠ってしまう方も多いですよ。" },
              { q: "メイクをしたままでも大丈夫ですか？", a: "はい、可能です。お顔の施術の際は、ポイントメイクはそのままで、必要な部分だけクレンジングさせていただきます。" },
              { q: "当日の予約は可能ですか？", a: "空き枠がある場合は可能です。お急ぎの場合は、お電話にてお問い合わせいただくとスムーズです。" },
              { q: "着替えは必要ですか？", a: "リラックスできる施術着をご用意しておりますので、手ぶらでお越しいただけます。" },
            ].map((faq, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
                <h4 className="flex items-center text-lg font-medium text-gray-700 mb-2">
                  <span className="text-[#5BA4CF] mr-3">Q.</span> {faq.q}
                </h4>
                <p className="text-gray-500 text-sm leading-relaxed pl-8">
                  <span className="font-bold text-gray-400 mr-2">A.</span> {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ▼ アクセス＆店舗情報（地図を東京に変更！） */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[#5BA4CF] tracking-widest mb-2">ACCESS</p>
            <h3 className="text-2xl font-medium">店舗情報</h3>
          </div>

          <div className="flex flex-col md:flex-row gap-12 max-w-6xl mx-auto items-start">
            <div className="md:w-1/2 space-y-8">
              <div>
                <h4 className="text-lg font-medium border-l-4 border-[#5BA4CF] pl-4 mb-4">Private Salon Ciel</h4>
                <p className="text-gray-500 leading-loose">
                  〒150-0001<br />
                  東京都渋谷区神宮前 1-2-3 メゾンCiel 301<br />
                  <span className="text-xs text-gray-400">（原宿駅から徒歩5分 / 明治神宮前駅から徒歩3分）</span>
                </p>
              </div>
              <div>
                <h4 className="text-lg font-medium border-l-4 border-[#5BA4CF] pl-4 mb-4">営業時間</h4>
                <p className="text-gray-500 leading-loose">
                  10:00 - 20:00（最終受付 19:00）<br />
                  定休日：火曜日・水曜日
                </p>
              </div>
              <div className="pt-4">
                <Link href="/booking">
                  <button className="bg-[#5BA4CF] text-white px-12 py-4 rounded-full shadow-lg hover:shadow-blue-200 hover:-translate-y-1 transition duration-300 w-full text-center text-lg">
                    Web予約はこちら
                  </button>
                </Link>
                <p className="text-xs text-gray-400 text-center mt-4">※施術中はお電話に出られない場合がございます</p>
              </div>
            </div>

            {/* 右側：地図（東京の地図画像に変更！） */}
            <div className="md:w-1/2 w-full h-80 bg-gray-100 rounded-3xl overflow-hidden shadow-inner relative group">
              {/* ▼ ここを変更：東京の地図っぽい画像を指定 */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1566403068105-048828300584?q=80&w=1974&auto=format&fit=crop')] bg-cover opacity-60 group-hover:opacity-70 transition"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="bg-white/90 backdrop-blur px-6 py-3 rounded-full shadow-lg text-[#5BA4CF] font-bold flex items-center gap-2">
                   📍 Google Mapを表示
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* ▼ フッター */}
      <footer className="bg-[#5BA4CF] text-white py-12 text-center">
        <h2 className="text-2xl font-medium tracking-widest mb-8">Ciel</h2>
        <div className="flex justify-center gap-6 mb-8 text-sm opacity-90">
          <a href="#" className="hover:opacity-100">Instagram</a>
          <a href="#" className="hover:opacity-100">Line</a>
          <a href="#" className="hover:opacity-100">Blog</a>
        </div>
        <p className="text-xs opacity-70">© 2026 Private Salon Ciel. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
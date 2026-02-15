"use client"; // 👈 ユーザーの入力を扱うので必須！

import { useState } from "react";
import Link from "next/link";

export default function BookingPage() {
  // 入力されたデータを保存しておく場所（State）
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    menu: "メニューを選択してください",
    date: "",
    message: "",
  });

  const [status, setStatus] = useState(""); // 送信状況（loading, success, error）

  // 入力欄が変わったらデータを更新する関数
  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 送信ボタンが押されたときの関数
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setStatus("loading"); // 「送信中...」にする

    try {
      // さっき作った裏方（API）にデータを送る
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success"); // 成功！
        setFormData({ name: "", email: "", menu: "", date: "", message: "" }); // フォームを空にする
      } else {
        setStatus("error"); // 失敗...
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-[#4a5568] font-sans">
      
      {/* ヘッダー */}
      <header className="p-6 border-b border-gray-100 flex justify-between items-center bg-white/80 backdrop-blur-sm fixed w-full top-0 z-50">
        <h1 className="text-xl font-medium tracking-widest text-[#5BA4CF]">Ciel</h1>
        <Link href="/" className="text-sm text-gray-400 hover:text-[#5BA4CF] transition">
          ← トップに戻る
        </Link>
      </header>

      <div className="max-w-2xl mx-auto py-24 px-6 mt-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-medium mb-4 text-[#5BA4CF] tracking-widest">Reservation</h2>
          <p className="text-sm text-gray-500">
            ご希望の日時とメニューをお選びください。<br/>
            心を込めて施術させていただきます。
          </p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] border border-gray-50">
          
          {/* 送信完了メッセージ */}
          {status === "success" ? (
            <div className="text-center py-10">
              <div className="text-4xl mb-4">🎉</div>
              <h3 className="text-xl font-medium mb-2">ご予約ありがとうございます！</h3>
              <p className="text-gray-500">
                送信が完了いたしました。<br/>
                確認メールが届いているかご確認ください。
              </p>
              <Link href="/">
                <button className="mt-8 text-[#5BA4CF] border-b border-[#5BA4CF] pb-1 hover:opacity-70 transition">
                  トップページへ戻る
                </button>
              </Link>
            </div>
          ) : (
            
            /* 入力フォーム */
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* お名前 */}
              <div>
                <label className="block text-sm font-medium text-[#5BA4CF] mb-2 tracking-widest">お名前</label>
                <input required name="name" type="text" placeholder="例：山田 花子" value={formData.name} onChange={handleChange} className="w-full bg-[#F0F7FA] border-none rounded-lg p-4 focus:ring-2 focus:ring-[#5BA4CF]/50 transition outline-none" />
              </div>

              {/* メールアドレス（返信に必要！） */}
              <div>
                <label className="block text-sm font-medium text-[#5BA4CF] mb-2 tracking-widest">メールアドレス</label>
                <input required name="email" type="email" placeholder="例：hanako@example.com" value={formData.email} onChange={handleChange} className="w-full bg-[#F0F7FA] border-none rounded-lg p-4 focus:ring-2 focus:ring-[#5BA4CF]/50 transition outline-none" />
              </div>

              {/* メニュー */}
              <div>
                <label className="block text-sm font-medium text-[#5BA4CF] mb-2 tracking-widest">ご希望メニュー</label>
                <select name="menu" value={formData.menu} onChange={handleChange} className="w-full bg-[#F0F7FA] border-none rounded-lg p-4 focus:ring-2 focus:ring-[#5BA4CF]/50 transition outline-none text-gray-600">
                  <option disabled>メニューを選択してください</option>
                  <option>鍼灸コース (60min)</option>
                  <option>美容鍼 (45min)</option>
                  <option>アロマ整体 (90min)</option>
                </select>
              </div>

              {/* 日時 */}
              <div>
                <label className="block text-sm font-medium text-[#5BA4CF] mb-2 tracking-widest">ご希望日時</label>
                <input required name="date" type="datetime-local" value={formData.date} onChange={handleChange} className="w-full bg-[#F0F7FA] border-none rounded-lg p-4 focus:ring-2 focus:ring-[#5BA4CF]/50 transition outline-none text-gray-600" />
              </div>

              {/* 備考 */}
              <div>
                <label className="block text-sm font-medium text-[#5BA4CF] mb-2 tracking-widest">ご相談・ご要望</label>
                <textarea name="message" rows={4} placeholder="肩こりがひどい、肌荒れが気になる、などお書きください" value={formData.message} onChange={handleChange} className="w-full bg-[#F0F7FA] border-none rounded-lg p-4 focus:ring-2 focus:ring-[#5BA4CF]/50 transition outline-none"></textarea>
              </div>

              {/* 送信ボタン */}
              <button 
                type="submit" 
                disabled={status === "loading"}
                className={`w-full text-white font-medium py-4 rounded-full shadow-lg transition duration-300 ${status === "loading" ? "bg-gray-400 cursor-not-allowed" : "bg-[#5BA4CF] hover:shadow-blue-200 hover:-translate-y-1"}`}
              >
                {status === "loading" ? "送信中..." : "予約内容を送信する"}
              </button>

              {status === "error" && (
                <p className="text-red-500 text-center text-sm">送信に失敗しました。もう一度お試しください。</p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
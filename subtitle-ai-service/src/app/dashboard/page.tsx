"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Upload, FileAudio, Download, Clock, AlertCircle } from "lucide-react";

interface User {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
  minutesUsed: number;
  minutesTotal: number;
  subscription: string;
}

interface Order {
  id: string;
  fileName: string;
  duration: number;
  status: string;
  japaneseSubtitleUrl: string | null;
  koreanSubtitleUrl: string | null;
  createdAt: string;
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    // In real app, fetch user data from API
    // For demo, using mock data
    setTimeout(() => {
      setUser({
        id: "1",
        email: "user@example.com",
        name: "사용자",
        image: null,
        minutesUsed: 120,
        minutesTotal: 1000,
        subscription: "FREE",
      });
      setOrders([
        {
          id: "1",
          fileName: "sample_audio.m4a",
          duration: 300,
          status: "COMPLETED",
          japaneseSubtitleUrl: "#",
          koreanSubtitleUrl: "#",
          createdAt: new Date().toISOString(),
        },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith(".m4a")) {
      alert("M4A 파일만 업로드 가능합니다.");
      return;
    }

    setUploading(true);
    // In real app, upload to R2 via API
    setTimeout(() => {
      setUploading(false);
      alert("업로드가 완료되었습니다. 처리가 시작됩니다.");
    }, 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  const minutesRemaining = (user?.minutesTotal || 0) - (user?.minutesUsed || 0);
  const usagePercent = ((user?.minutesUsed || 0) / (user?.minutesTotal || 1)) * 100;

  return (
    <div className="min-h-screen container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">대시보드</h1>
        <div className="flex items-center gap-4">
          {user?.image && (
            <img src={user.image} alt={user.name || ""} className="w-10 h-10 rounded-full" />
          )}
          <div>
            <p className="font-semibold">{user?.name}</p>
            <p className="text-sm text-gray-400">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Usage Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="사용 가능 분"
          value={`${minutesRemaining.toLocaleString()}분`}
          subtitle={`총 ${user?.minutesTotal.toLocaleString()}분 중`}
        />
        <StatCard
          title="사용한 분"
          value={`${user?.minutesUsed.toLocaleString()}분`}
          subtitle={`${usagePercent.toFixed(1)}% 사용`}
        />
        <StatCard
          title="구독 플랜"
          value={user?.subscription || "FREE"}
          subtitle="요금제 변경하기"
        />
      </div>

      {/* Usage Bar */}
      <div className="bg-card border border-border rounded-xl p-6 mb-8">
        <div className="flex justify-between mb-2">
          <span className="text-sm text-gray-400">사용량</span>
          <span className="text-sm text-gray-400">
            {user?.minutesUsed.toLocaleString()} / {user?.minutesTotal.toLocaleString()} 분
          </span>
        </div>
        <div className="h-3 bg-border rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-accent transition-all"
            style={{ width: `${Math.min(usagePercent, 100)}%` }}
          />
        </div>
      </div>

      {/* Upload Section */}
      <div className="bg-card border border-border rounded-xl p-8 mb-8">
        <h2 className="text-xl font-semibold mb-4">새로운 자막 제작 요청</h2>
        <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
          <input
            type="file"
            accept=".m4a"
            onChange={handleUpload}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="cursor-pointer">
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-lg mb-2">M4A 파일을 드래그하거나 클릭하여 업로드</p>
            <p className="text-sm text-gray-400">영상 파일은 M4A 로 변환 후 업로드해주세요</p>
          </label>
          {uploading && (
            <div className="mt-4">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary mx-auto"></div>
              <p className="text-sm text-gray-400 mt-2">업로드 중...</p>
            </div>
          )}
        </div>
        <div className="mt-4 flex items-start gap-2 text-sm text-gray-400">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <p>
            M4A 추출 도구가 필요합니다?{" "}
            <a href="/tools" className="text-primary hover:underline">
              여기서 다운로드
            </a>
          </p>
        </div>
      </div>

      {/* Orders List */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">내 요청 내역</h2>
        <div className="space-y-4">
          {orders.map((order) => (
            <OrderItem key={order.id} order={order} />
          ))}
          {orders.length === 0 && (
            <p className="text-gray-400 text-center py-8">아직 요청 내역이 없습니다.</p>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, subtitle }: { title: string; value: string; subtitle: string }) {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <p className="text-gray-400 text-sm mb-2">{title}</p>
      <p className="text-3xl font-bold mb-1">{value}</p>
      <p className="text-xs text-gray-500">{subtitle}</p>
    </div>
  );
}

function OrderItem({ order }: { order: Order }) {
  const statusColors: Record<string, string> = {
    PENDING: "bg-yellow-500/20 text-yellow-500",
    PROCESSING: "bg-blue-500/20 text-blue-500",
    EXTRACTING: "bg-purple-500/20 text-purple-500",
    TRANSLATING: "bg-pink-500/20 text-pink-500",
    COMPLETED: "bg-green-500/20 text-green-500",
    FAILED: "bg-red-500/20 text-red-500",
  };

  const statusText: Record<string, string> = {
    PENDING: "대기중",
    PROCESSING: "처리중",
    EXTRACTING: "자막 추출중",
    TRANSLATING: "번역중",
    COMPLETED: "완료",
    FAILED: "실패",
  };

  return (
    <div className="border border-border rounded-lg p-4 hover:bg-card-hover transition-colors">
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-3">
          <FileAudio className="w-5 h-5 text-primary" />
          <div>
            <p className="font-medium">{order.fileName}</p>
            <p className="text-sm text-gray-400">
              <Clock className="w-3 h-3 inline mr-1" />
              {Math.floor(order.duration / 60)}분 {order.duration % 60}초
            </p>
          </div>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            statusColors[order.status] || "bg-gray-500/20 text-gray-500"
          }`}
        >
          {statusText[order.status] || order.status}
        </span>
      </div>
      {order.status === "COMPLETED" && (
        <div className="flex gap-2 mt-3">
          {order.japaneseSubtitleUrl && (
            <a
              href={order.japaneseSubtitleUrl}
              download
              className="px-4 py-2 bg-primary/20 text-primary rounded-lg text-sm hover:bg-primary/30 transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              일본어 자막
            </a>
          )}
          {order.koreanSubtitleUrl && (
            <a
              href={order.koreanSubtitleUrl}
              download
              className="px-4 py-2 bg-secondary/20 text-secondary rounded-lg text-sm hover:bg-secondary/30 transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              한국어 자막
            </a>
          )}
        </div>
      )}
    </div>
  );
}

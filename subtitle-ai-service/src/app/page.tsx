"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Upload, FileAudio, Clock, CheckCircle, AlertTriangle } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            일본어 전용 AI 자막 제작 서비스
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            M4A 음성 파일을 업로드하면 AI 가 일본어 자막을 추출하고 한국어로 번역합니다.
            <br />
            빠르고 정확한 자막 제작을 경험해보세요.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/dashboard"
              className="px-8 py-3 bg-primary hover:bg-primary/90 rounded-lg font-semibold transition-colors"
            >
              시작하기
            </Link>
            <Link
              href="/pricing"
              className="px-8 py-3 bg-card border border-border hover:bg-card-hover rounded-lg font-semibold transition-colors"
            >
              요금제 보기
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<FileAudio className="w-12 h-12 text-primary" />}
            title="M4A 파일 업로드"
            description="음성 파일만 업로드하면 됩니다. 영상에서 M4A 추출 도구를 무료로 제공합니다."
          />
          <FeatureCard
            icon={<Clock className="w-12 h-12 text-secondary" />}
            title="빠른 처리"
            description="AI 기반 자동 추출로 빠른 자막 제작. 실시간으로 진행 상황을 확인하세요."
          />
          <FeatureCard
            icon={<CheckCircle className="w-12 h-12 text-accent" />}
            title="이중 자막 제공"
            description="일본어 원문 자막과 한국어 번역 자막을 각각 다운로드할 수 있습니다."
          />
        </div>
      </section>

      {/* Notice */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-card border border-border rounded-xl p-8 max-w-4xl mx-auto"
        >
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold mb-2">이용 안내</h3>
              <ul className="space-y-2 text-gray-400">
                <li>• AI 의 일본어 인식률은 지속적으로 개선되고 있으나, 5~9% 정도의 오류율이 발생할 수 있습니다.</li>
                <li>• 추출된 자막은 후보정을 통해 정리되지만, 최종 확인을 권장드립니다.</li>
                <li>• 자막 추출 및 번역은 별도 시스템에서 진행되어 물리적인 시간이 소요됩니다.</li>
                <li>• 가입 시 무료 1000 분이 제공되며, 영상 길이에 따라 소진됩니다.</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl font-bold mb-4">지금 바로 시작하세요</h2>
          <p className="text-gray-400 mb-8">
            구글 계정으로 간편 가입하고 무료 1000 분을 받아보세요.
          </p>
          <Link
            href="/api/auth/google"
            className="inline-flex items-center gap-2 px-8 py-3 bg-white text-black hover:bg-gray-200 rounded-lg font-semibold transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            구글로 시작하기
          </Link>
        </motion.div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
    >
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </motion.div>
  );
}

"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const plans = [
  {
    name: "FREE",
    minutes: 1000,
    price: "무료",
    description: "가입 시 기본 제공",
    features: ["자막 추출", "한국어 번역", "M4A 파일 업로드", "기본 지원"],
    cta: "시작하기",
    popular: false,
  },
  {
    name: "BASIC",
    minutes: 3000,
    price: "₩29,900",
    description: "월 구독",
    features: ["FREE 의 모든 기능", "3000 분 제공", "우선 처리", "이메일 지원", "고급 자막 편집"],
    cta: "구독하기",
    popular: false,
  },
  {
    name: "STANDARD",
    minutes: 5000,
    price: "₩49,900",
    description: "월 구독",
    features: ["BASIC 의 모든 기능", "5000 분 제공", "최우선 처리", "전화/이메일 지원", "API 접근 권한"],
    cta: "구독하기",
    popular: true,
  },
  {
    name: "PREMIUM",
    minutes: 10000,
    price: "₩89,900",
    description: "월 구독",
    features: ["STANDARD 의 모든 기능", "10000 분 제공", "전담 매니저", "맞춤 설정", "SLA 보장"],
    cta: "구독하기",
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen container mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          요금제
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          사용량에 맞는 플랜을 선택하세요. 모든 플랜에 일본어 자막 추출 및 한국어 번역이 포함됩니다.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className={`bg-card border rounded-xl p-6 ${
              plan.popular ? "border-primary shadow-lg shadow-primary/20" : "border-border"
            }`}
          >
            {plan.popular && (
              <span className="inline-block px-3 py-1 bg-primary text-sm rounded-full mb-4">
                인기
              </span>
            )}
            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
            <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
            <div className="mb-6">
              <span className="text-4xl font-bold">{plan.minutes.toLocaleString()}</span>
              <span className="text-gray-400 ml-2">분</span>
            </div>
            <p className="text-xl font-semibold mb-6">{plan.price}</p>
            <ul className="space-y-3 mb-8">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-gray-300">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            <button
              className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                plan.popular
                  ? "bg-primary hover:bg-primary/90"
                  : "bg-card-hover hover:bg-border"
              }`}
            >
              {plan.cta}
            </button>
          </motion.div>
        ))}
      </div>

      {/* FAQ */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-20 max-w-4xl mx-auto"
      >
        <h2 className="text-3xl font-bold mb-8 text-center">자주 묻는 질문</h2>
        <div className="space-y-6">
          <FAQItem
            question="분은 어떻게 계산되나요?"
            answer="업로드한 M4A 파일의 길이에 따라 분이 소진됩니다. 예를 들어 10 분 길이의 오디오 파일을 업로드하면 10 분이 차감됩니다."
          />
          <FAQItem
            question="구독 해지는 언제 가능한가요?"
            answer="언제든지 구독을 해지할 수 있습니다. 해지 시 현재 기간이 끝날 때까지 서비스를 이용할 수 있으며, 다음 달부터 청구되지 않습니다."
          />
          <FAQItem
            question="AI 의 정확도는 어느 정도인가요?"
            answer="일본어 인식률은 지속적으로 개선되고 있으며, 현재 5~9% 정도의 오류율이 발생할 수 있습니다. 추출된 자막은 후보정을 거치지만 최종 확인을 권장드립니다."
          />
          <FAQItem
            question="처리 시간은 얼마나 걸리나요?"
            answer="자막 추출 및 번역은 별도 시스템에서 진행되어 파일 길이와 서버 상황에 따라 차이가 있습니다. 일반적으로 실시간의 1/10~1/5 수준으로 처리됩니다."
          />
        </div>
      </motion.div>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-2">{question}</h3>
      <p className="text-gray-400">{answer}</p>
    </div>
  );
}

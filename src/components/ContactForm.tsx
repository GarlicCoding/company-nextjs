"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { businesses } from "@/data/business";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  category: string;
  message: string;
  agree: boolean;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  category: businesses[0].title,
  message: "",
  agree: false,
};

const categories = [...businesses.map((b) => b.title), "기타"];

function validate(v: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (v.name.trim().length < 2) {
    errors.name = "회사명 또는 성함을 2자 이상 입력해 주세요.";
  }
  if (!v.email.trim()) {
    errors.email = "이메일을 입력해 주세요.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
    errors.email = "올바른 이메일 형식이 아닙니다.";
  }
  if (v.phone.trim() && !/^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(v.phone.trim())) {
    errors.phone = "연락처 형식을 확인해 주세요. (예: 010-1234-5678)";
  }
  if (v.message.trim().length < 10) {
    errors.message = "문의 내용을 10자 이상 입력해 주세요.";
  }
  if (!v.agree) {
    errors.agree = "개인정보 수집·이용에 동의해 주세요.";
  }
  return errors;
}

const fieldBase =
  "w-full rounded-[10px] border bg-white px-4 py-3.5 text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;
    const next =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setValues((prev) => ({ ...prev, [name]: next }));
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // 백엔드 없이 전송 흐름만 시연합니다.
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="flex flex-col items-center rounded-[18px] border border-line bg-soft px-8 py-16 text-center"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-3xl text-white">
          ✓
        </div>
        <h3 className="mt-6 text-2xl font-black text-navy">
          문의가 접수되었습니다
        </h3>
        <p className="mt-3 text-muted">
          {values.name}님, 소중한 문의 감사합니다.
          <br />
          담당자가 확인 후 <b className="text-navy">{values.email}</b>로 1영업일
          이내에 연락드리겠습니다.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 rounded-[10px] border border-navy px-6 py-3 font-bold text-navy transition hover:bg-navy hover:text-white"
        >
          새 문의 작성
        </button>
      </div>
    );
  }

  const err = (key: keyof FormValues) =>
    errors[key] ? (
      <p id={`${key}-error`} className="mt-1.5 text-sm text-red-600">
        {errors[key]}
      </p>
    ) : null;

  const border = (key: keyof FormValues) =>
    errors[key] ? "border-red-500" : "border-line";

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-bold">
            회사명 / 성함 <span className="text-brand">*</span>
          </label>
          <input
            id="name"
            name="name"
            value={values.name}
            onChange={handleChange}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={`${fieldBase} ${border("name")}`}
            placeholder="한빛테크 / 홍길동"
          />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-bold">
            이메일 <span className="text-brand">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={`${fieldBase} ${border("email")}`}
            placeholder="name@company.com"
          />
          {err("email")}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-bold">
            연락처
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={handleChange}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={`${fieldBase} ${border("phone")}`}
            placeholder="010-1234-5678"
          />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="category" className="mb-1.5 block text-sm font-bold">
            문의 분야
          </label>
          <select
            id="category"
            name="category"
            value={values.category}
            onChange={handleChange}
            className={`${fieldBase} border-line`}
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-bold">
          문의 내용 <span className="text-brand">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          value={values.message}
          onChange={handleChange}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${fieldBase} ${border("message")} min-h-[160px] resize-y`}
          placeholder="프로젝트 규모, 일정, 요청 사항 등을 자유롭게 적어 주세요."
        />
        <div className="flex justify-between">
          {err("message") ?? <span />}
          <span className="mt-1.5 text-xs text-muted">
            {values.message.length}자
          </span>
        </div>
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-2.5 text-sm">
          <input
            type="checkbox"
            name="agree"
            checked={values.agree}
            onChange={handleChange}
            aria-invalid={!!errors.agree}
            aria-describedby={errors.agree ? "agree-error" : undefined}
            className="mt-1 h-4 w-4 accent-brand"
          />
          <span>
            문의 응대를 위한 개인정보(성함, 이메일, 연락처) 수집·이용에
            동의합니다. <span className="text-brand">*</span>
          </span>
        </label>
        {err("agree")}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="rounded-[10px] bg-navy py-4 font-bold text-white transition hover:bg-brand disabled:cursor-wait disabled:opacity-60"
      >
        {submitting ? "전송 중..." : "문의 보내기"}
      </button>
    </form>
  );
}

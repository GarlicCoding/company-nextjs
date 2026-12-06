import { businesses } from "./business";

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const company = {
  name: "(주)한빛테크",
  nameEn: "HANBIT TECH",
  ceo: "홍길동",
  founded: 2008,
  bizNumber: "000-00-00000",
  address: "서울특별시 OO구 OO대로 000, 한빛타워 12층",
  tel: "02-000-0000",
  fax: "02-000-0001",
  email: "contact@example.com",
  hours: "평일 09:00 – 18:00",
} as const;

export const navigation: NavItem[] = [
  {
    label: "회사소개",
    href: "/about",
    children: [
      { label: "CEO 인사말", href: "/about#greeting" },
      { label: "연혁", href: "/about#history" },
      { label: "오시는 길", href: "/about#location" },
    ],
  },
  {
    label: "사업분야",
    href: "/business",
    children: businesses.map((b) => ({
      label: b.title,
      href: `/business/${b.slug}`,
    })),
  },
  {
    label: "홍보센터",
    href: "/news",
    children: [{ label: "새 소식", href: "/news" }],
  },
  {
    label: "고객지원",
    href: "/contact",
    children: [
      { label: "문의하기", href: "/contact" },
      { label: "오시는 길", href: "/about#location" },
    ],
  },
];

export const stats = [
  { value: 18, label: "업력(년)" },
  { value: 520, label: "누적 고객사" },
  { value: 96, label: "재계약률(%)" },
];

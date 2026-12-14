export type CategoryId = "coats" | "knit" | "shoes"

export interface Product {
  id: string
  category: CategoryId
  title: string
  price: string
  description: string
  details: string
  image: string
  badge?: string
}

export const categories: Array<{ id: CategoryId; label: string }> = [
  { id: "coats", label: "Пальто" },
  { id: "knit", label: "Трикотаж" },
  { id: "shoes", label: "Обувь" },
]

const photo = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`

export const products: Product[] = [
  {
    id: "neva",
    category: "coats",
    title: "Пальто «Нева»",
    price: "42 000 ₽",
    description: "Двубортное, шерсть, подкладка из вискозы.",
    details: "Прямое пальто до колена. Плечо без лишнего объёма, пуговицы роговые. Размеры 42–52, партию шьём один раз за сезон.",
    image: photo("photo-1539533018447-63fcce2678e3"),
    badge: "Малая партия",
  },
  {
    id: "ladoga",
    category: "coats",
    title: "Тренч «Ладога»",
    price: "36 500 ₽",
    description: "Хлопок с водоотталкивающей пропиткой.",
    details: "Тренч на межсезонье: пояс, шлица и спокойный песочный цвет. Носится поверх свитера «Кижи».",
    image: photo("photo-1487222477894-8943e31ef7b2"),
  },
  {
    id: "valaam",
    category: "coats",
    title: "Пальто «Валаам»",
    price: "48 000 ₽",
    description: "Плотная шерсть, удлинённый силуэт.",
    details: "Тёплое пальто с запахом. Подкладку можно заменить при заказе по меркам. Срок пошива — от трёх недель.",
    image: photo("photo-1551028719-00167b16eac5"),
    badge: "На заказ",
  },
  {
    id: "kizhi",
    category: "knit",
    title: "Свитер «Кижи»",
    price: "18 900 ₽",
    description: "Меринос, плотная вязка, можно подвернуть.",
    details: "Свитер держит форму после носки. Горловина не растягивается, состав указан на вшивной бирке.",
    image: photo("photo-1434389677669-e08b4cac3105"),
  },
  {
    id: "onega",
    category: "knit",
    title: "Кардиган «Онега»",
    price: "21 400 ₽",
    description: "Шерсть с кашемиром, пуговицы под рог.",
    details: "Кардиган без капюшона. Длина закрывает пояс пальто, поэтому комплект собирается без лишних слоёв.",
    image: photo("photo-1611911813383-67769b37a149"),
  },
  {
    id: "svir",
    category: "knit",
    title: "Водолазка «Свирь»",
    price: "12 800 ₽",
    description: "Тонкий хлопок, ровная горловина.",
    details: "Базовый слой под пальто и свитер. Цвет чернильный, не линяет при деликатной стирке.",
    image: photo("photo-1576566588028-4147f3842f27"),
  },
  {
    id: "granit",
    category: "shoes",
    title: "Ботинки «Гранит»",
    price: "27 000 ₽",
    description: "Кожа, прошитый рант, резиновая подмётка.",
    details: "Ботинки на каждый день. Колодка не узкая, стельку можно заменить. Пара идёт с мешком для хранения.",
    image: photo("photo-1549298916-b41d501d3772"),
    badge: "Последний размер",
  },
  {
    id: "moika",
    category: "shoes",
    title: "Лоферы «Мойка»",
    price: "22 500 ₽",
    description: "Гладкая кожа, низкий каблук.",
    details: "Лоферы без броши и цепи. Подошва кожаная, для города советуем профилактику у сапожника после сезона.",
    image: photo("photo-1533867617858-e7b97e060509"),
  },
  {
    id: "zaliv",
    category: "shoes",
    title: "Сапоги «Залив»",
    price: "31 000 ₽",
    description: "Кожа, высота до середины икры.",
    details: "Сапоги на устойчивом каблуке 4 см. Голенище сидит спокойно и не сползает на шерстяной носок.",
    image: photo("photo-1543163521-1bf539c55dd2"),
  },
]

export const questions = [
  {
    id: "fitting",
    title: "Как проходит примерка?",
    content:
      "В ателье на Васильевском острове, 40 минут, по записи. Можно прийти вдвоём и спокойно пройтись в вещи по комнате.",
  },
  {
    id: "order",
    title: "Шьёте ли вы на заказ?",
    content: "Пальто и трикотаж повторяем по меркам. Срок — от трёх недель, ткань согласуем до раскроя.",
  },
  {
    id: "size",
    title: "Какой размерный ряд?",
    content: "С 42 по 52. Если мерки между размерами, на примерке смотрим посадку и говорим, что лучше ушить.",
  },
  {
    id: "care",
    title: "Как ухаживать за шерстью?",
    content: "Деликатная химчистка и широкие плечики. Памятка лежит в кармане каждой вещи.",
  },
]

export const navLinks = [
  { label: "Коллекция", href: "#collection" },
  { label: "Манифест", href: "#manifest" },
  { label: "Вопросы", href: "#faq" },
  { label: "Ателье", href: "#atelier" },
]

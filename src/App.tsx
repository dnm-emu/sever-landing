import { useMemo, useState, type FormEvent } from "react"
import {
  Accordion,
  Button,
  Input,
  Modal,
  Navbar,
  ProductCard,
  Tabs,
  ThemeProvider,
  type ThemeName,
} from "sever-ui-kit"
import { categories, navLinks, products, questions, type Product } from "./data"

const phoneDigits = (value: string) => value.replace(/\D/g, "")

export function App() {
  const [theme, setTheme] = useState<ThemeName>("light")
  const [product, setProduct] = useState<Product | null>(null)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [comment, setComment] = useState("")
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({})

  const tabs = useMemo(
    () =>
      categories.map((category) => ({
        id: category.id,
        label: category.label,
        content: (
          <div className="catalog">
            {products
              .filter((item) => item.category === category.id)
              .map((item) => (
                <ProductCard
                  key={item.id}
                  image={item.image}
                  title={item.title}
                  price={item.price}
                  description={item.description}
                  badge={item.badge}
                  actionLabel="Подробнее"
                  onAction={() => setProduct(item)}
                />
              ))}
          </div>
        ),
      })),
    [],
  )

  function openBooking() {
    setProduct(null)
    setBookingOpen(true)
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next: { name?: string; phone?: string } = {}
    if (name.trim().length < 2) next.name = "Напишите имя"
    if (phoneDigits(phone).length < 10) next.phone = "Введите телефон полностью"
    setErrors(next)
    if (Object.keys(next).length === 0) {
      setSent(true)
      setBookingOpen(false)
    }
  }

  return (
    <ThemeProvider theme={theme}>
      <div className="page" id="top">
        <Navbar
          logo="Север"
          links={navLinks}
          ctaLabel="Примерка"
          onCta={() => setBookingOpen(true)}
          extra={
            <Button
              variant="ghost"
              size="sm"
              aria-pressed={theme === "dark"}
              onClick={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
            >
              {theme === "light" ? "Тёмная тема" : "Светлая тема"}
            </Button>
          }
        />

        <main>
          <section className="hero wrap">
            <div>
              <p className="eyebrow">Осень — зима 2026</p>
              <h1>Одежда с прямым характером</h1>
              <p className="lead">
                Пальто, трикотаж и обувь небольшими партиями. Шьём и собираем в Петербурге, чтобы вещь
                сидела спокойно и носилась несколько сезонов.
              </p>
              <div className="hero__actions">
                <Button size="lg" onClick={() => document.getElementById("collection")?.scrollIntoView()}>
                  Смотреть коллекцию
                </Button>
                <Button size="lg" variant="outline" onClick={() => setBookingOpen(true)}>
                  Записаться на примерку
                </Button>
              </div>
            </div>
            <figure className="hero__figure">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80"
                alt="Пальто и спокойный городской образ"
              />
              <figcaption>Пальто «Нева» в мастерской на 6-й линии</figcaption>
            </figure>
          </section>

          <section className="section" id="collection">
            <div className="wrap">
              <div className="section-head">
                <h2 className="section-title">Коллекция</h2>
                <p>Три линии одного сезона. Карточка открывает состав и посадку.</p>
              </div>
              <Tabs items={tabs} label="Линии коллекции" defaultTabId="coats" />
            </div>
          </section>

          <section className="section" id="manifest">
            <div className="wrap">
              <div className="manifest">
                <div>
                  <p className="eyebrow">Манифест</p>
                  <h2>Меньше вещей, понятнее крой</h2>
                  <p>
                    Не выпускаем капсулы каждый месяц. Партия заканчивается — модель уходит, а лекала
                    остаются для заказа по меркам.
                  </p>
                </div>
                <dl className="facts">
                  <div>
                    <dt>40</dt>
                    <dd>вещей в одной партии</dd>
                  </div>
                  <div>
                    <dt>3</dt>
                    <dd>материала: шерсть, хлопок, кожа</dd>
                  </div>
                  <div>
                    <dt>40 мин</dt>
                    <dd>примерка, без очереди у зеркала</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          <section className="section" id="faq">
            <div className="wrap">
              <div className="section-head">
                <h2 className="section-title">Вопросы</h2>
                <p>Коротко о примерке, размерах и уходе.</p>
              </div>
              <div className="faq">
                <Accordion items={questions} defaultOpenIds={["fitting"]} />
              </div>
            </div>
          </section>

          <section className="section" id="atelier">
            <div className="wrap visit">
              <div>
                <p className="eyebrow">Ателье</p>
                <h2>Написать нам</h2>
                <p>Санкт-Петербург, 6-я линия Васильевского острова, 15. Вторник—воскресенье, 12:00–20:00.</p>
              </div>
              {sent ? (
                <div className="success">
                  <h3>Заявка записана</h3>
                  <p>Перезвоним в рабочее время и предложим окно для примерки.</p>
                </div>
              ) : (
                <form className="form" onSubmit={submit} noValidate>
                  <Input
                    label="Имя"
                    name="name"
                    value={name}
                    error={errors.name}
                    placeholder="Анна Ковалёва"
                    onChange={(event) => setName(event.target.value)}
                  />
                  <Input
                    label="Телефон"
                    name="phone"
                    type="tel"
                    value={phone}
                    error={errors.phone}
                    hint="Позвоним, чтобы подтвердить время"
                    placeholder="+7 900 000-00-00"
                    onChange={(event) => setPhone(event.target.value)}
                  />
                  <Input
                    label="Комментарий"
                    name="comment"
                    multiline
                    rows={4}
                    value={comment}
                    placeholder="Интересует пальто на зиму"
                    onChange={(event) => setComment(event.target.value)}
                  />
                  <div className="form-actions">
                    <Button type="submit" size="lg">
                      Отправить
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="wrap">
            <p>© 2026 Ателье «Север»</p>
            <p>Учебный лендинг на библиотеке sever-ui-kit</p>
          </div>
        </footer>

        <Modal
          open={product !== null}
          size="md"
          title={product?.title ?? ""}
          onClose={() => setProduct(null)}
          footer={
            <Button onClick={openBooking}>Записаться на примерку</Button>
          }
        >
          {product ? (
            <div className="product-view">
              <img src={product.image} alt={product.title} />
              <div>
                <p>{product.details}</p>
                <strong>{product.price}</strong>
              </div>
            </div>
          ) : null}
        </Modal>

        <Modal
          open={bookingOpen}
          title="Запись на примерку"
          onClose={() => setBookingOpen(false)}
          footer={
            <Button type="submit" form="booking-form">
              Оставить телефон
            </Button>
          }
        >
          <form id="booking-form" className="form" onSubmit={submit} noValidate>
            <Input
              label="Имя"
              name="booking-name"
              value={name}
              error={errors.name}
              onChange={(event) => setName(event.target.value)}
            />
            <Input
              label="Телефон"
              name="booking-phone"
              type="tel"
              value={phone}
              error={errors.phone}
              onChange={(event) => setPhone(event.target.value)}
            />
          </form>
        </Modal>
      </div>
    </ThemeProvider>
  )
}

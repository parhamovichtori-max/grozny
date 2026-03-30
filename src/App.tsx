import React from 'react';
import { motion } from 'motion/react';
import { Check, ArrowRight, MapPin, Calendar, Users, Heart, Sparkles, Wind, Sun } from 'lucide-react';

const App: React.FC = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <div className="app-wrapper">
      {/* 1. Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="vertical-text">Grozny / 2026</span>
            <h1 style={{ lineHeight: 1 }}>Ретрит в Грозном: место, где реальность начинает слушаться тебя</h1>
            <p>3 дня в новом «Дубае» Кавказа, где сила города, гор и молитвенного пространства помогает женщине выйти из старых сценариев и научиться управлять своей реальностью.</p>
            <ul className="hero-list">
              <li>— Место силы: мечети, горы, водопады и древние башни Чечни</li>
              <li>— Глубокие практики, расстановки и энергетическая работа</li>
              <li>— 5* отель Cosmos Selection Grozny City, СПА и авторская программа для женщин</li>
            </ul>
            <div className="hero-btns" style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              <a href="#booking" className="btn btn-primary">Забронировать место</a>
              <a href="#program" className="btn btn-outline">Смотреть программу по дням</a>
            </div>
          </motion.div>
        </div>
        <div className="hero-image-container">
          <motion.img 
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2 }}
            src="https://images.unsplash.com/photo-1590483736622-39da8af75bba?q=80&w=2000&auto=format&fit=crop" 
            alt="Grozny City Night Panorama" 
            className="hero-image"
            referrerPolicy="no-referrer"
          />
          <div className="hero-overlay"></div>
        </div>
      </section>

      {/* 2. Why old logic doesn't work */}
      <section className="logic-section container">
        <div className="editorial-grid">
          <motion.div className="editorial-image-wrapper" {...fadeIn}>
            <img 
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1200&auto=format&fit=crop" 
              alt="Meditation and Intuition" 
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div className="editorial-content" {...fadeIn}>
            <span className="vertical-text">Philosophy</span>
            <h2>Почему старая логика больше не работает</h2>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', opacity: 0.7 }}>Почему планирование из головы больше не спасает</h3>
            <p>Мир стал тоньше, усилились знаки и интуиция, одной логики мало. Мы привыкли достигать через усилие, бороться и конкурировать, но сейчас это ведет лишь к выгоранию.</p>
            <p>У женщины в балансе сердце и сакральный центр, и в городском шуме этот голос теряется. Мы забываем, как слышать себя, полагаясь только на расчеты и планы.</p>
            <div className="quote-block">
              Переход из контроля во внутреннюю опору и доверие Полю.
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Why Grozny is a Place of Power */}
      <section className="grozny-section container">
        <div className="editorial-grid reverse">
          <motion.div className="editorial-content" {...fadeIn}>
            <span className="vertical-text">Place of Power</span>
            <h2>Почему именно Грозный — место силы</h2>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', opacity: 0.7 }}>Грозный — новый “Дубай” Кавказа и древнее место силы</h3>
            <p>Город, возрожденный из пепла, современный, светящийся, гостеприимный. Это символ невероятной воли и способности к трансформации.</p>
            <p>Мечеть «Сердце Чечни» как духовное сердце города, её красота и масштаб поражают воображение, настраивая на молитвенный лад и внутренний покой.</p>
            <p>Аргунское ущелье, Нихалойские водопады, Ушкалойские башни, музей в комплексе Пхакоч как пространство, где встречаются природа, история и сила духа.</p>
            
            <div className="image-grid-2x2">
              <div className="grid-item">
                <img src="https://images.unsplash.com/photo-1518005020250-675f0f0fd174?q=80&w=800&auto=format&fit=crop" alt="Heart of Chechnya Mosque" referrerPolicy="no-referrer" />
                <span>Сердце Чечни</span>
              </div>
              <div className="grid-item">
                <img src="https://images.unsplash.com/photo-1590483736622-39da8af75bba?q=80&w=800&auto=format&fit=crop" alt="Argun Gorge" referrerPolicy="no-referrer" />
                <span>Аргунское ущелье</span>
              </div>
              <div className="grid-item">
                <img src="https://images.unsplash.com/photo-1524230572899-a752b3835840?q=80&w=800&auto=format&fit=crop" alt="Ancient Towers" referrerPolicy="no-referrer" />
                <span>Древние башни</span>
              </div>
              <div className="grid-item">
                <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop" alt="Caucasus Mountains" referrerPolicy="no-referrer" />
                <span>Сила гор</span>
              </div>
            </div>
          </motion.div>
          <motion.div className="editorial-image-wrapper" {...fadeIn}>
            <img 
              src="https://images.unsplash.com/photo-1590483736622-39da8af75bba?q=80&w=1200&auto=format&fit=crop" 
              alt="Grozny City Night" 
              referrerPolicy="no-referrer"
              style={{ clipPath: 'polygon(10% 0, 100% 0, 90% 100%, 0 100%)' }}
            />
          </motion.div>
        </div>
      </section>

      {/* 4. What you get */}
      <section className="cards-section">
        <div className="container">
          <motion.div style={{ textAlign: 'center', marginBottom: '60px' }} {...fadeIn}>
            <h2>Что ты получишь за 3 дня</h2>
            <h3 style={{ fontSize: '1.5rem', opacity: 0.7 }}>Что изменится в тебе после ретрита</h3>
          </motion.div>
          <div className="cards-grid">
            <motion.div className="card" {...fadeIn} transition={{ delay: 0.2 }}>
              <span className="card-num">01</span>
              <h3>«Внутренний компас»</h3>
              <p>Ясность, где твоё место (отношения, работа, город), настройка интуиции.</p>
            </motion.div>
            <motion.div className="card" {...fadeIn} transition={{ delay: 0.4 }}>
              <span className="card-num">02</span>
              <h3>«Сакральная опора»</h3>
              <p>Переход из головы в тело, ощущение своей силы и ценности.</p>
            </motion.div>
            <motion.div className="card" {...fadeIn} transition={{ delay: 0.6 }}>
              <span className="card-num">03</span>
              <h3>«Новый сценарий реальности»</h3>
              <p>Отпускание старых решений, внутренние инсайты, которые меняют жизнь сильнее, чем десятки книжек.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Program */}
      <section id="program" className="program-section container">
        <motion.h2 style={{ textAlign: 'center', marginBottom: '60px' }} {...fadeIn}>Программа по дням</motion.h2>
        <div className="program-timeline">
          <motion.div className="program-day" {...fadeIn} transition={{ delay: 0.1 }}>
            <h3>День 1</h3>
            <p style={{ fontWeight: 600, marginBottom: '20px' }}>Знакомство с силой города:</p>
            <ul>
              <li>— Прибытие в Грозный, заселение в Cosmos Selection Grozny City 5*</li>
              <li>— Поздний обед/ужин в ресторане «Купол»</li>
              <li>— Вечерняя обзорная экскурсия: Грозный‑Сити, мечеть «Сердце Чечни», Храм Архангела Михаила, прогулка по проспекту Махмуда Эсамбаева</li>
              <li>— Возвращение в отель, СПА, мягкая вводная практика</li>
            </ul>
          </motion.div>
          <motion.div className="program-day" {...fadeIn} transition={{ delay: 0.3 }}>
            <h3>День 2</h3>
            <p style={{ fontWeight: 600, marginBottom: '20px' }}>Горы, вода и глубинная работа:</p>
            <ul>
              <li>— Завтрак в отеле</li>
              <li>— Экскурсия в Аргунское ущелье: мечеть «Сердце Матери» в стиле хай‑тек, Нихалойские водопады, Ушкалойские башни</li>
              <li>— Обед по маршруту</li>
              <li>— Музей им. Хусейна Исаева в замковом комплексе Пхакоч</li>
              <li>— Вечерние практики и расстановки, ужин в ресторане «Купол», СПА</li>
            </ul>
          </motion.div>
          <motion.div className="program-day" {...fadeIn} transition={{ delay: 0.5 }}>
            <h3>День 3</h3>
            <p style={{ fontWeight: 600, marginBottom: '20px' }}>Интеграция:</p>
            <ul>
              <li>— Завтрак в отеле</li>
              <li>— Финальная практика на интеграцию</li>
              <li>— Освобождение номеров до 12:00, выезд в аэропорт</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 6. Included */}
      <section className="info-section">
        <div className="container">
          <div className="info-grid">
            <motion.div className="info-col" {...fadeIn}>
              <h3>Включено в стоимость</h3>
              <ul className="info-list">
                <li><span>Проживание в отеле 5* на базе завтраков</span></li>
                <li><span>Экскурсионное и транспортное обслуживание</span></li>
                <li><span>Питание: завтраки + 2 обеда + 1 ужин</span></li>
                <li><span>Входные билеты и экологические сборы</span></li>
                <li><span>Авторские практики, расстановки и сопровождение Елены</span></li>
              </ul>
            </motion.div>
            <motion.div className="info-col" {...fadeIn}>
              <h3>Для кого этот ретрит</h3>
              <ul className="check-list">
                <li><Check className="check-icon" size={20} /> <span>Ты чувствуешь, что старая логика и контроль больше не работают</span></li>
                <li><Check className="check-icon" size={20} /> <span>Хочешь научиться доверять интуиции и знакам</span></li>
                <li><Check className="check-icon" size={20} /> <span>Любишь сочетание глубины, красоты и комфорта</span></li>
                <li><Check className="check-icon" size={20} /> <span>Готова мягко, без ломки выйти на новый уровень себя</span></li>
              </ul>
            </motion.div>
          </div>
          <p className="small-print">Не включено: перелёт, личные расходы, дополнительные услуги СПА.</p>
        </div>
      </section>

      {/* 7. Guide */}
      <section className="guide-editorial">
        <motion.div 
          className="guide-visual"
          initial={{ opacity: 0, scale: 1.1 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop")' }}
        ></motion.div>
        <motion.div className="guide-text" {...fadeIn}>
          <span className="vertical-text">The Guide</span>
          <h2>Елена — проводник между мирами</h2>
          <div className="guide-quote">
            «Наш ретрит — это пространство между мирами, где время замирает, чтобы ты услышала Бога и Поле внутри себя».
          </div>
        </motion.div>
      </section>

      {/* 8. Final CTA */}
      <section id="booking" className="final-cta" style={{ textAlign: 'center', padding: '150px 5%' }}>
        <div className="container">
          <motion.div {...fadeIn}>
            <h2 style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', marginBottom: '40px' }}>Если ты чувствуешь отклик — это твой знак</h2>
            <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto 60px', opacity: 0.8 }}>
              Грозный — точка входа в новую реальность, город, возрожденный из пепла, и горы как хранители силы.
            </p>
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="#" className="btn btn-primary" style={{ padding: '25px 60px' }}>Забронировать место</a>
            </div>
            <p className="small-print" style={{ marginTop: '40px', opacity: 0.5 }}>
              Количество мест ограничено, группа камерная.
            </p>
          </motion.div>
        </div>
      </section>

      <footer style={{ padding: '60px 5%', textAlign: 'center', opacity: 0.3, fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
        <p>© 2026 Ретрит в Грозном. Все права защищены.</p>
      </footer>
    </div>
  );
};

export default App;

import {studio, mapWidget, routeUrl} from "../content/studio";
import Image from "next/image";
import {Menu,Action} from "../components/Controls";
import {hero} from "../content/site";


function Arrow(){return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M4 20 20 4M5 4h15v15"/></svg>}
function Header(){
  return <header>
    <div className="brand"><Image src="/es.png" unoptimized alt="" width={60} height={60}/><span>Emelyanova<small>Studio</small></span></div>
    <Menu/>
    <Action panel="book" className="outline">Записаться <Arrow/></Action>
  </header>
}
const directions = [
  { title:"Елена", panel:"about", image:"portrait.webp" },
  { title:"Студия красоты", panel:"services", image:"studio.webp" },
  { title:"Уход за собой", panel:"care", image:"care.webp" },
] as const;

export default function Home(){
  return <><Header/><main>
    <section className="hero" aria-labelledby="name">
      <picture><source media="(max-width: 720px)" srcSet="/portrait.webp"/><img src="/wide.webp" alt="Елена Емельянова в кресле стилиста" fetchPriority="high"/></picture>
      <div className="copy">
        <h1 id="name"><span>{hero.first}</span> <span>{hero.last}</span></h1>
        <p><span>Основатель Emelyanova Studio</span>Профессиональный уход за волосами</p>
        <Action panel="book" className="primary">Записаться на процедуру <Arrow/></Action>
      </div>
    </section>
    <div className="directions" role="group" aria-label="Направления">
      {directions.map(({title,panel,image})=>
        <Action key={panel} panel={panel} className={"tile "+panel}>
          <Image src={"/"+image} fill unoptimized alt=""/>
          <span>{title}</span>
        </Action>
      )}
    </div>
    <section className="philosophy" aria-labelledby="care-title">
      <svg aria-hidden="true" viewBox="0 0 360 240" preserveAspectRatio="none">
        <defs>
          <g id="strands">
            {Array.from({length:17}, (_,i) => (
              <path key={i} d={`M-12 ${24+i*6} C130 ${20+i*10} 110 ${314-i*11} 320 255`} />
            ))}
          </g>
        </defs>
        <use href="#strands"/>
      </svg>
      <h2 id="care-title">Волосы — наше естественное украшение</h2>
      <p>Меняются мода, длина и цвет. А сохранить мягкость и живой блеск волос помогает бережный уход — в студии и дома.</p>
      <svg aria-hidden="true" viewBox="0 0 360 240" preserveAspectRatio="none"><use href="#strands"/></svg>
    </section>
    <StudioInfo/>
  </main></>
}
function StudioInfo(){
  return <div className="studio-info">
    <section id="reviews" aria-labelledby="reviews-title">
      <h2 id="reviews-title">Отзывы клиентов</h2>
      <iframe title="Отзывы об Emelyanova Studio на Яндекс Картах" src={studio.maps.widget} loading="lazy"/>
      <a href={studio.maps.url+"reviews/"} target="_blank" rel="noopener">Все отзывы на Яндекс Картах <Arrow/></a>
    </section>
    <section id="studio" aria-labelledby="studio-title">
      <h2 id="studio-title">Как нас найти</h2>
      <iframe title="Emelyanova Studio на карте Курска" src={mapWidget} loading="lazy" allowFullScreen/>
      <div className="map-links">
        <a href={studio.maps.url} target="_blank" rel="noopener">Emelyanova Studio · {studio.city} <Arrow/></a>
        <a href={routeUrl} target="_blank" rel="noopener">Построить маршрут <Arrow/></a>
      </div>
    </section>
  </div>
}



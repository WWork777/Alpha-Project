import Image from "next/image";
import './Projects.scss'
import Link from "next/link";

export default function Projects() {
  return (
    <>
      <div className="home-block projects">
        <div className="card-project card-project-title">
          <span className="top-title">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10.5 5.625V10.125C10.5 10.2245 10.4605 10.3198 10.3902 10.3902C10.3198 10.4605 10.2245 10.5 10.125 10.5H1.875C1.77555 10.5 1.68017 10.4605 1.60984 10.3902C1.53951 10.3198 1.5 10.2245 1.5 10.125V5.625C1.49965 5.5264 1.51891 5.42871 1.55665 5.33761C1.59439 5.24652 1.64987 5.16384 1.71985 5.09437L5.46985 1.34437C5.61049 1.20383 5.80118 1.12488 6 1.12488C6.19883 1.12488 6.38952 1.20383 6.53016 1.34437L10.2802 5.09437C10.3501 5.16384 10.4056 5.24652 10.4434 5.33761C10.4811 5.42871 10.5004 5.5264 10.5 5.625Z" fill="#6196FE"/>
            </svg>
            Направления
          </span>
          <h2>СОЗДАЕМ ЭФФЕКТИВНЫЙ<br></br>КАРКАС ВАШЕГО ЗДАНИЯ</h2>
          <p className="text-title"><span>КМ</span> - конструкции металлические</p>
          <p className="text-title"><span>КМД</span> - конструкции металлические деталировочные</p>
          <p className="text-title"><span>КЖ</span> - конструкции железобетонные</p>
          <Link href="/presentation.pdf" className="presentation">Посмотреть презентацию</Link>
        </div>
        
        <Link href="/portfolio" className="card-project">
          <Image src={'/Home/Projects/авиаангары.jpg'} width={800} height={500} alt="авиаангары"/>
          <div className="card-fon">
            <p>Авиаангары</p>
          </div>
        </Link>
        <Link href="/portfolio" className="card-project">
          <Image src={'/Home/Projects/Паркинги.png'} width={800} height={500} alt="паркинги"/>
          <div className="card-fon">
            <p>Паркинги</p>
          </div>
        </Link>
        <Link href="/portfolio" className="card-project">
          <Image src={'/Home/Projects/Спорткомплексы.jpg'} width={800} height={500} alt="Спорткомплексы"/>
          <div className="card-fon">
            <p>Спортивные и&nbsp;культурные здания</p>
          </div>
        </Link>
        <Link href="/portfolio" className="card-project">
          <Image src={'/Home/Projects/сх.jpg'} width={800} height={500} alt="Склады и с/х здания"/>
          <div className="card-fon">
            <p>Склады и&nbsp;с/х здания</p>
          </div>
        </Link>
        <Link href="/portfolio" className="card-project">
          <Image src={'/Home/Projects/Производственные.jpg'} width={800} height={500} alt="Производственные здания"/>
          <div className="card-fon">
            <p>Производственные здания</p>
          </div>
        </Link>
        <Link href="/portfolio" className="card-project">
          <Image src={'/Home/Projects/офисы.png'} width={800} height={500} alt="офисы"/>
          <div className="card-fon">
            <p>Офисные и&nbsp;многоэтажные здания</p>
          </div>
        </Link>
        <Link href="/portfolio" className="card-project">
          <Image src={'/Home/Projects/тц.jpg'} width={800} height={500} alt="ТЦ и автосалоны"/>
          <div className="card-fon">
            <p>ТЦ и&nbsp;автосалоны</p>
          </div>
        </Link>
      </div>
    </>
  );
}

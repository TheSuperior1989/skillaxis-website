import { brand } from '../../data/media';
import { PlayVideo } from '../common/Media';
import Reveal from '../motion/Reveal';
import './BrandFilm.css';

// The 30-second brand film. Shows nothing until media.js has an `everyAxis` entry in its `brand` group
// (public/media/brand/every-axis-16x9.mp4 and every-axis-poster.jpg), so the slot can wait on the page.
const BrandFilm = () => {
  const film = brand.everyAxis;
  if (!film) return null;
  return (
    <section className="brand-film">
      <div className="container">
        <Reveal className="brand-film-frame ticks">
          <PlayVideo src={film.src} poster={film.poster} label={film.caption} />
        </Reveal>
      </div>
    </section>
  );
};

export default BrandFilm;

import { useTranslation } from 'react-i18next';
import { useDocumentTitle } from '../../hooks/useLang';
import { Ribbons } from '../../components/ui/Ribbons';
import { PawTrail } from '../../components/decor/Cats';
import { Hero } from './home/Hero';
import { About, Skills } from './home/About';
import { FeaturedProjects } from './home/FeaturedProjects';
import { Experience } from './home/Experience';
import { Contact } from './home/Contact';

export default function HomePage() {
  const { t } = useTranslation();
  useDocumentTitle(t('meta.siteTitle'));

  return (
    <>
      <Hero />
      <Ribbons />
      <About />
      <Skills />
      <FeaturedProjects />
      <Experience />
      <PawTrail />
      <Contact />
    </>
  );
}

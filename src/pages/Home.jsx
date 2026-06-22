import Hero from '../components/Hero';
import UrlShortener from '../components/UrlShortener';
import Features from '../components/Features';
import Statistics from '../components/Statistics';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';

export default function Home() {
  return (
    <>
      <section id="hero"><Hero /></section>
      <section id="shorten"><UrlShortener /></section>
      <section id="features"><Features /></section>
      <section id="stats"><Statistics /></section>
      <section id="howitworks"><HowItWorks /></section>
      <section id="testimonials"><Testimonials /></section>
    </>
  );
}

import { Link } from 'react-router-dom';
import { SeoHead } from '../seo/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found — Brand Studio Agra"
        description="The requested Brand Studio Agra page could not be found."
        noIndex
      />
      <section className="bg-white py-24 sm:py-36">
        <div className="bs-container max-w-2xl text-center space-y-6">
          <p className="bs-eyebrow">ERROR 404</p>
          <h1 className="bs-display-hero text-[#0A0A0A]">Quietly misplaced.</h1>
          <p className="text-sm text-[#6E6B66] leading-relaxed">
            The garment or editorial page you requested may have moved to a new seasonal archive.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="px-8 py-4 bg-[#0A0A0A] text-white text-[11px] tracking-[0.22em] uppercase font-medium"
            >
              RETURN HOME
            </Link>
            <Link
              to="/shop"
              className="px-8 py-4 border border-[#0A0A0A] text-[#0A0A0A] text-[11px] tracking-[0.22em] uppercase font-medium"
            >
              BROWSE COLLECTION
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

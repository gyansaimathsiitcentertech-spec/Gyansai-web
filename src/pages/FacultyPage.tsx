import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import { PageHero } from '../components/SectionHeading';
import { SafeImage } from '../components/SafeImage';
import {
  buildBreadcrumbSchema,
  buildFounderPersonSchema,
  buildOrganizationSchema,
  usePageSeo,
} from '../seo/seoUtils';

export function FacultyPage() {
  const { site, faculty } = useSite();

  usePageSeo({
    title: 'Faculty & KT Sir (Prof. Taterao Kendre) | Gyansai Maths IIT Center',
    description:
      'Meet Prof. Taterao Kendre (KT Sir) and the Maths faculty at Gyansai Maths IIT Center, New Usmanpura, mentoring JEE, MHT-CET & Board batches since 2009.',
    path: '/faculty',
    jsonLd: [
      buildOrganizationSchema(site),
      buildFounderPersonSchema(site),
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Faculty', path: '/faculty' },
      ]),
    ],
  });

  return (
    <>
      <PageHero
        kicker="Academic Leadership"
        title="Faculty and mentors"
        description="Experienced Mathematics educators led by Founder Prof. Taterao Kendre (KT Sir), staying with every batch from the first lecture to the final examination."
      />

      <section className="shell py-12 sm:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {faculty.map((member) => (
            <article
              key={member.id}
              className="surface surface-hover grid overflow-hidden sm:grid-cols-[0.42fr_0.58fr]"
            >
              <div className="aspect-[4/3] w-full bg-[#F5F7FB] sm:aspect-auto sm:h-full">
                <SafeImage src={member.photo_url} alt={member.name} className="h-full w-full" />
              </div>
              <div className="flex flex-col justify-center p-6">
                <p className="text-xs font-semibold text-[#AA2451]">{member.subject}</p>
                <h2 className="display-face mt-1.5 text-2xl font-bold text-[#1F386B]">
                  {member.name}
                </h2>
                <p className="mt-1 text-sm font-semibold text-slate-700">{member.role}</p>
                <p className="mt-2 text-xs text-slate-500">
                  {member.qualification} · {member.experience}
                </p>
                <p className="mt-3.5 text-sm leading-relaxed text-slate-600">{member.bio}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="surface mt-10 flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <h2 className="display-face text-lg font-bold text-[#1F386B]">
              Learn directly with KT Sir &amp; our Mathematics faculty
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Explore active Class 11th &amp; 12th, IIT-JEE, MHT-CET, Foundation, and Engineering
              Maths batches or read study guides by our mentors.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
            <Link
              to="/courses"
              className="rounded-lg border border-[#1F386B]/25 px-4 py-2 text-[#1F386B] hover:bg-[#F5F7FB]"
            >
              View Programmes
            </Link>
            <Link
              to="/results"
              className="rounded-lg border border-[#1F386B]/25 px-4 py-2 text-[#1F386B] hover:bg-[#F5F7FB]"
            >
              View Results
            </Link>
            <Link
              to="/admission"
              className="rounded-lg bg-[#AA2451] px-4 py-2 text-white hover:bg-[#8E1C42]"
            >
              Apply for Admission
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

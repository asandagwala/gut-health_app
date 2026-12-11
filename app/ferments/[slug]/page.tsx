/*
  One ferment recipe, e.g. /ferments/kombucha.
  generateStaticParams builds every recipe page ahead of time, so they load instantly.
*/
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FERMENTS, getFerment } from "@/lib/ferments";
import { Icon } from "@/components/Icon";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return FERMENTS.map((ferment) => ({ slug: ferment.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ferment = getFerment(slug);
  return { title: ferment ? ferment.name : "Recipe" };
}

export default async function FermentPage({ params }: Props) {
  const { slug } = await params;
  const ferment = getFerment(slug);
  if (!ferment) notFound(); // shows the 404 page for unknown recipes

  return (
    <article className="pb-10">
      {/* Coloured header in the recipe's own tone. Recipes with a photo show it beside the text. */}
      <header style={{ backgroundColor: ferment.tone }}>
        <div
          className={`mx-auto px-5 pb-14 pt-8 md:px-8 md:pt-12 ${
            ferment.photo ? "grid max-w-6xl items-center gap-10 md:grid-cols-[1.1fr_0.9fr]" : "max-w-4xl"
          }`}
        >
          <div>
            <Link href="/meals#ferments" className="inline-flex items-center gap-2 text-[0.95rem] font-medium text-cocoa-soft hover:text-cocoa">
              <Icon name="arrow" className="h-4 w-4 rotate-180" />
              All ferments
            </Link>
            <h1 className="display rise mt-10 text-[3rem] md:text-[4.4rem]">{ferment.name}</h1>
            {/* The short description reads as a subtitle under the name, not a label above it. */}
            <p className="display mt-2 text-[1.5rem] italic text-cocoa-soft">{ferment.kicker}</p>
            <p className="mt-5 max-w-2xl text-[1.08rem] text-cocoa">{ferment.intro}</p>
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-sm">
              <div>
                <dt className="label">Makes</dt>
                <dd className="mt-1">{ferment.makes}</dd>
              </div>
              <div>
                <dt className="label">Time</dt>
                <dd className="mt-1">{ferment.time}</dd>
              </div>
              <div>
                <dt className="label">Level</dt>
                <dd className="mt-1">{ferment.level}</dd>
              </div>
            </dl>
          </div>

          {/* The recipe's own photo, if it has one: an arch shape, gently zooming out. */}
          {ferment.photo ? (
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-t-full rounded-b-[2rem] shadow-[0_30px_60px_-35px_rgba(62,47,37,0.6)] md:max-w-none">
              <Image
                src={ferment.photo.src}
                alt={ferment.photo.alt}
                fill
                priority
                sizes="(min-width: 768px) 40vw, 90vw"
                className="kenburns object-cover"
              />
            </div>
          ) : null}
        </div>
      </header>

      <div className="mx-auto grid max-w-4xl gap-12 px-5 pt-12 md:grid-cols-[0.9fr_1.1fr] md:px-8">
        <section aria-labelledby="ingredients-title">
          <h2 id="ingredients-title" className="display text-[1.8rem]">
            You&apos;ll need
          </h2>
          <ul className="mt-5 divide-y divide-cocoa/10 border-y border-cocoa/10">
            {ferment.ingredients.map((item) => (
              <li key={item} className="py-3">
                {item}
              </li>
            ))}
          </ul>
          <h3 className="label mt-8">Equipment</h3>
          <ul className="mt-3 space-y-1.5 text-cocoa-soft">
            {ferment.equipment.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="method-title">
          <h2 id="method-title" className="display text-[1.8rem]">
            Method
          </h2>
          <ol className="mt-5 space-y-6">
            {ferment.steps.map((step, index) => (
              <li key={step} className="grid grid-cols-[2.5rem_1fr] gap-2">
                <span className="display text-[1.6rem] italic leading-none text-clay">{index + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div className="mx-auto mt-14 grid max-w-4xl gap-4 px-5 md:grid-cols-2 md:px-8">
        <div className="rounded-[1.25rem] bg-porcelain p-6 ring-1 ring-cocoa/5">
          <h2 className="label">How you know it worked</h2>
          <p className="mt-3">{ferment.ready}</p>
        </div>
        <div className="rounded-[1.25rem] bg-blush p-6">
          <h2 className="label">When to throw it out</h2>
          <p className="mt-3">{ferment.binIt}</p>
        </div>
        {ferment.tip && (
          <p className="display text-[1.35rem] italic text-cocoa md:col-span-2 md:mt-6 md:text-center">
            {ferment.tip}
          </p>
        )}
      </div>
    </article>
  );
}

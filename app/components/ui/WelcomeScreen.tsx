import React from 'react';
import Image from 'next/image';
import { ArrowDown, Check, Eye, Folder, Plus, Quote, SquarePen, Upload } from 'lucide-react';

interface WelcomeScreenProps {
  onCreateTest: () => void;
}

/**
 * The initial welcome screen shown to the user when no set is selected.
 * Provides a brief tutorial on how to use Grade Defumbler
 */
export function WelcomeScreen({ onCreateTest }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen overflow-y-auto text-stone-900">
      <section className="relative overflow-hidden border-b border-stone-200 px-6 pb-16 pt-16 md:px-12 md:pb-24 md:pt-24">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-8 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-amber-700">
              <Image src="https://appleroll.github.io/grade-defumbler/icon.png" loading="eager" alt="Grade Defumbler" width={180} height={30} className="rounded-lg object-cover" />
            </div>
            <h1 className="font-serif text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">don't get cooked</h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-stone-600 md:text-xl">
              Fumbled smth important? We've got you.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button onClick={onCreateTest} className="flex items-center gap-2 rounded-lg bg-stone-950 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-stone-900/10 transition hover:bg-amber-800">
                <Plus className="h-4 w-4" /> Create a question set
              </button>
              <a href="#how-it-works" className="flex items-center gap-2 px-2 py-3 text-sm font-semibold text-stone-600 transition hover:text-stone-900">
                See how it works <ArrowDown className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md border-l">
            <div className="relative rounded-[1.5rem] p-7 ">
              <div className="flex items-center justify-between pb-5">
                <span className="font-serif text-xl font-semibold">Why we "cooked"</span>
              </div>
              <div className="space-y-5 py-6">
                {[
                  ['it lwk works', 'We don\t need science proof, this the asian method.'],
                  ['made by students', 'We\'re high school students in need of better grades too'],
                  ['free tech support', 'Spam my email with issues for a same-day fix or reply'],
                  ['a 3-year-old can use it', 'Literally less than 5 clicks away from a revisable set'],
                ].map(([title, text], index) => (
                  <div key={title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-amber-800">0{index + 1}</span>
                    <div>
                      <p className="text-sm font-semibold text-stone-800">{title}</p>
                      <p className="mt-1 text-sm leading-6 text-stone-600">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-stone-100 px-4 py-3 text-xs leading-5 text-stone-500">Also, your fumbles stay on this device.</div>
            </div>
          </div>
        </div>
      </section>
 <section className=" py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6 md:px-12">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight md:text-5xl">What they've said</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-stone-600">ts is why you should trust me</p>
          </div>
          <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
            {[
              ['“hell nah”', 'James Vo, Year 10 (hey at least i\'m honest)'],
            ].map(([quote, name]) => (
              <blockquote key={name} className="flex min-h-52 w-[min(84vw,24rem)] shrink-0 snap-start flex-col justify-between  p-7">
                <Quote className="h-6 w-6" />
                <p className="mt-5 font-serif text-xl leading-8 text-stone-800">{quote}</p>
                <footer className="mt-6 text-xs font-semibold uppercase tracking-wider text-stone-500">{name}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-16 md:px-12 md:py-24">
        <div className="max-w-2xl">
          <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight md:text-5xl">How to use ts</h2>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {[
            { title: 'Check out your fumbles', text: 'Review the marked questions and note the answer you originally gave.' },
            { title: 'Create and upload', text: 'Make a question set, then add photos of the questions you want to revisit.' },
            { title: 'Hide it', text: 'Use Blackout to cover answers and notes so you don\'t cheat' },
            { title: 'Redo, reveal and repeat', text: 'Redo the question, reveal the answer, and hope you don\t fumble again. We have a mistake table so you can log and remember your fumbles' },
          ].map(({ title, text }, index) => (
            <article key={title} className="border-stone-300 py-6 md:px-3">
              <div className="flex items-start gap-5">
                <div>
                  <p className="mb-2 text-s font-semibold uppercase tracking-widest text-stone-600">{index + 1}</p>
                  <h3 className="font-serif text-2xl font-semibold">{title}</h3>
                  <p className="mt-2 leading-7 text-stone-600">{text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-5 pt-8">
          <button onClick={onCreateTest} className="flex items-center gap-2 rounded-lg border border-stone-400 px-5 py-3 text-sm font-semibold transition hover:border-stone-900 hover:bg-white"><Plus className="h-4 w-4" /> Create your first set</button>
        </div>
      </section>

     
    </div>
  );
}

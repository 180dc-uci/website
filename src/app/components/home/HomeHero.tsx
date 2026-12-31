import Image from 'next/image';
import Link from 'next/link';
import {homeHero, marqueeClients} from '@/data/homeData';

export default function HomeHero() {
    return (
        <header className="relative flex min-h-[100svh] flex-col text-white">
            <div className="duo duo-hero absolute inset-0">
                <Image
                    src="/images/heros/home_hero.webp"
                    alt=""
                    fill
                    fetchPriority="high"
                    loading="eager"
                    quality={90}
                    sizes="max(100vw, 190svh)"
                    style={{objectPosition: '50% 30%'}}
                />
            </div>

            <div className="relative flex flex-1 items-end">
                <div className="mx-auto w-full max-w-7xl px-6 pt-40 pb-16 lg:px-10 lg:pb-24">
                    <p className="eyebrow rise text-brand">{homeHero.eyebrow}</p>
                    <h1 className="display rise d1 mt-5 text-6xl md:text-8xl lg:text-[7.5rem]">
                        {homeHero.titleFirstLine}<br/>{homeHero.titleSecondLine} <span className="text-brand">{homeHero.titleAccent}</span>
                    </h1>
                    <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                        <p className="rise d2 max-w-xl text-lg leading-relaxed text-white/75 md:text-xl">
                            {homeHero.description}
                        </p>
                        <div className="rise d3 flex shrink-0 flex-wrap gap-3">
                            <Link href="/contact" className="pill pill-brand">Work with us <span aria-hidden="true">→</span></Link>
                            <Link href="/join-us" className="pill pill-ghost">Join our team</Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative border-t border-white/10 py-6">
                <div className="mx-auto max-w-7xl px-6 sm:flex sm:items-center sm:gap-8 lg:px-10">
                    <p className="eyebrow mb-4 shrink-0 text-white/80 sm:mb-0">{homeHero.clientsLabel}</p>
                    <div className="mask-x min-w-0 flex-1 overflow-hidden motion-reduce:mask-none">
                        <div className="marquee !gap-0 motion-reduce:w-full">
                            {[false, true].map(duplicate => (
                                <ul key={String(duplicate)} aria-hidden={duplicate || undefined}
                                    className={`flex shrink-0 items-center gap-8 pr-8 md:gap-10 md:pr-10 ${duplicate ? 'motion-reduce:hidden' : 'motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:pr-0'}`}>
                                    {marqueeClients.map(logo => (
                                        <li key={logo.file}>
                                            <Image
                                                src={`/images/clients/marquee/${logo.file}`}
                                                alt={duplicate ? '' : logo.name}
                                                width={logo.width}
                                                height={logo.height}
                                                style={{width: logo.width / 2, height: 'auto'}}
                                                unoptimized
                                                loading="eager"
                                                className="block opacity-75"
                                            />
                                        </li>
                                    ))}
                                </ul>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}

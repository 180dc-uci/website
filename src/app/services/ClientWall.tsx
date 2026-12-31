import React from 'react';
import Image from 'next/image';
import SectionHead from '@/app/components/ui/SectionHead';
import {featuredClients, featuredClientNames} from '@/data/siteData';

export default function ClientWall() {
    return (
        <section className="py-20 lg:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-10">
                <SectionHead
                    eyebrow="Clients"
                    title={<>50<span className="text-brand-deep">+</span> organizations since 2017</>}
                />
                <ul className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-x-4 gap-y-0">
                    {featuredClients.map(name => (
                        <li key={name} className="relative h-32">
                            <Image src={`/images/clients/${name}.webp`} alt={featuredClientNames[name]} fill sizes="(max-width: 640px) 33vw, (max-width: 768px) 25vw, (max-width: 1280px) 16vw, 190px" className="object-contain client-logo"/>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

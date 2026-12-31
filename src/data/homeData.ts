// All homepage copy lives here. Edit words without touching components.
import {featuredClients, featuredClientNames} from './siteData';
import marqueeLogoDimensions from './marqueeLogoDimensions.json';

export const homeHero = {
    eyebrow: "UC Irvine · Est. 2017",
    titleFirstLine: "180 Degrees",
    titleSecondLine: "Consulting",
    titleAccent: "UCI",
    description: "A consulting practice at UC Irvine, advising companies, startups, and nonprofits across industries since 2017.",
    clientsLabel: "Selected Clients",
};

export const heroStats = [
    {value: "50", suffix: "+", label: "client organizations"},
    {value: "5k", suffix: "+", label: "consulting hours delivered"},
    {value: "10", suffix: "+", label: "years on campus"},
];

// Cropped, 2× carousel assets are sized by their visible artwork.
export const marqueeClients = featuredClients.map(client => ({
    file: `${client}.webp`, name: featuredClientNames[client],
    ...marqueeLogoDimensions[client],
}));

export const practices = [
    {title: "Strategy", blurb: "Comprehensive plans aligned with your mission.", tags: ["Business strategy", "Project feasibility", "Fee-based modeling"]},
    {title: "Market research", blurb: "Data-driven insight into your market and the people you serve.", tags: ["Industry trends", "Target audience", "Competitive analysis"]},
    {title: "Marketing & fundraising", blurb: "Build the brand and a fundraising engine that lasts.", tags: ["Branding", "Fundraising strategy", "Event logistics"]},
    {title: "Operations & technology", blurb: "Streamline how you run and pick the tools to run on.", tags: ["Data management", "CRM selection", "PR & comms"]},
    {title: "Finance", blurb: "Financial planning and cost optimization.", tags: ["Cost management", "Investment feasibility", "Hiring plans"]},
    {title: "Organization", blurb: "Capacity, structure, and high-performing teams.", tags: ["Human capital", "Volunteer management", "Org structure"]},
];

export const insidePhotos = [
    {file: "case-comp.webp", alt: "Perplexity case competition"},
    {file: "west-monroe.webp", alt: "West Monroe office tour"},
    {file: "joshua-tree.webp", alt: "Joshua Tree retreat"},
    {file: "brunch.webp", alt: "Alumni brunch"},
    {file: "san-diego.webp", alt: "San Diego retreat"},
    {file: "laguna-hike.webp", alt: "Laguna hike"},
];

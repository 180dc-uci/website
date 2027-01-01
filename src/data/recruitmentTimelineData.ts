import { Calendar, MapPin, Users, Briefcase, LucideIcon } from 'lucide-react';

interface RecruitmentEvent {
    group: string;
    date: string;
    title: string;
    time?: string;
    location?: string;
    icon: LucideIcon;
    highlight?: boolean;
    inviteOnly?: boolean;
    description?: string;
    // Secondary link on the card: RSVP form, Zoom room, map pin, calendar file.
    link?: string;
    linkLabel?: string;
    // Only on the application event. Gated by CYCLE.open in siteData.ts.
    submissionLink?: string;
}

// Winter 2027 dates come from the 180DC UCI Google Calendar.
// TODO confirm with exec board before launch: the room for Info Night #1
// and the Zoom link for Info Night #2 (add as link + linkLabel).
export const recruitmentTimelineEvents: RecruitmentEvent[] = [
    {
        group: 'Boothing & Info Sessions',
        date: 'Monday 1/11',
        title: 'MUSA Business Fair',
        time: '5:00 PM - 7:00 PM',
        location: 'Merage Courtyard',
        icon: MapPin,
        description: 'MUSA’s winter business org fair. Stop by our table to meet members and hear how 180DC compares to the other business organizations on campus.',
    },
    {
        group: 'Boothing & Info Sessions',
        date: 'Monday 1/11',
        title: 'Information Night & Case Workshop #1',
        time: '7:00 PM - 8:00 PM',
        location: 'Location TBA',
        icon: Users,
        description: 'Join 180 Degrees Consulting for an info session and case workshop. Meet our members, learn about opportunities at 180DC, and get a guided introduction to the consulting case interview format.',
        // TODO add link: RSVP form, if the team runs one this cycle.
    },
    {
        group: 'Boothing & Info Sessions',
        date: 'Tue 1/12 - Thu 1/14',
        title: 'Ring Road Boothing',
        time: '11:00 AM - 2:00 PM',
        location: 'Ring Mall',
        icon: MapPin,
        description: 'Casual boothing between classes. Come ask about the application, the interview rounds, or the weekly time commitment.',
    },
    {
        group: 'Boothing & Info Sessions',
        date: 'Wednesday 1/13',
        title: 'Information Night & Case Workshop #2',
        time: '6:00 PM - 7:00 PM',
        location: 'Online',
        icon: Users,
        description: 'The same info session and case workshop, for anyone who could not make the first night. Meet our members, learn about opportunities at 180DC, and get a guided introduction to the consulting case interview format.',
    },
    {
        group: 'Recruitment Timeline',
        date: 'Thursday 1/14',
        title: 'Applications Due',
        time: '11:59 PM',
        icon: Calendar,
        highlight: true,
        description: 'Submit your application to be considered for 180DC membership. Our application collects basic information, short essays, and relevant documents such as your resume and transcript.',
        // Add the application URL here, then set open to true in recruitmentCycle.json.
        submissionLink: 'https://airtable.com/appB3lxUDycX323jt/paguyQ9DKewVMW4Dl/form',
    },
    {
        group: 'Recruitment Timeline',
        date: 'Saturday 1/16',
        title: 'Round 1 Interviews',
        time: '9:00 AM - 5:00 PM',
        location: 'Location on invite',
        icon: Briefcase,
        inviteOnly: true,
        description: 'Round 1 is a group case interview where you’ll collaborate with other applicants on a case or discussion activity. This round helps us evaluate teamwork, problem-solving, and communication skills in a dynamic, interactive setting.',
    },
    {
        group: 'Recruitment Timeline',
        date: 'Sunday 1/17',
        title: 'Round 2 Interviews',
        time: '9:00 AM - 5:00 PM',
        location: 'Location on invite',
        icon: Briefcase,
        inviteOnly: true,
        description: 'Round 2 is an individual interview: behavioral questions, a case, and a market sizing question. It is how we assess your thought process as you build a framework, so we care far more about how you structure the problem than about the final answer.',
    },
];

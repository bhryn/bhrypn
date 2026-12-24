// What the site shows when no content sheet is connected, or the sheet can't be read.
// The group edits the real content in Sanity Studio (see docs/editing-the-site.md).

export type Settings = {
  tagline: string;
  whatWeDoIntro: string;
  about: string[];
  boardIntro: string;
  eventsIntro: string;
  joinIntro: string;
  email: string;
  linkedin: string;
  aboutImage: string;
  aboutImageAlt: string;
  contactImage: string;
  contactImageAlt: string;
};

export type EventItem = { id?: string; title: string; type: string; date: string; isoDate?: string; startTime?: string; endTime?: string; timeZone?: string; time?: string; location: string; description: string; link: string; status: 'Upcoming' | 'Past' };
export type BoardMember = { name: string; role: string; organisation: string; bio: string; photo: string };

export type SiteContent = {
  fromCms: boolean;
  settings: Settings;
  events: EventItem[];
  board: BoardMember[];
};

export const defaultSettings: Settings = {
  tagline: 'A network for emerging professionals working at the intersection of business and human rights.',
  whatWeDoIntro: 'Speaker Series, social events and resources for young professionals working in business and human rights.',
  about: [
    'We bring together young professionals with a shared interest in business and human rights — creating space for connection, conversation and collective learning.',
    'Our ambition is to help emerging professionals find a community, exchange perspectives and grow their contribution to the field. Whether your path is in business, law, civil society or research, there is value in learning from one another.',
  ],
  boardIntro: 'Meet the people shaping our community.',
  eventsIntro: 'Explore our programming, community gatherings and the wider events where we come together.',
  joinIntro: 'Sign up for news about upcoming gatherings, opportunities and community updates.',
  email: 'BHRYPN@gmail.com',
  linkedin: 'https://www.linkedin.com/groups/13029451',
  // Free Unsplash photos, stored in Sanity so the group can swap them in the editor.
  aboutImage: 'https://cdn.sanity.io/images/7hnfpvg8/production/4d5b31369842205f78f87b8f592f748398e40772-1600x1067.jpg?w=1200&h=900&fit=crop&auto=format',
  aboutImageAlt: 'People talking at an indoor community event',
  contactImage: 'https://cdn.sanity.io/images/7hnfpvg8/production/efd9bed0774b04bb45f1b070f270a47a7147722a-1600x2400.jpg?w=1000&h=1250&fit=crop&auto=format',
  contactImageAlt: 'Two women speaking on a panel discussion',
};

export const defaultEvents: EventItem[] = [
  { title: 'Business & human rights in practice', type: 'Speaker Series', date: '', location: '', status: 'Upcoming', link: '', description: 'A conversation bringing emerging professionals together to exchange perspectives on responsible business.' },
  { title: 'Community connections', type: 'Community & social', date: '', location: '', status: 'Upcoming', link: '', description: 'An informal gathering to meet peers and connect across the business and human rights field.' },
  { title: "Where you'll find us", type: 'Conference presence', date: '', location: '', status: 'Upcoming', link: '', description: 'A space for conference appearances and events where we have a presence.' },
  { title: 'An evening of shared perspectives', type: 'Community & social', date: '', location: '', status: 'Past', link: '', description: 'An illustrative archive entry for a previous community gathering.' },
  { title: 'Learning together', type: 'Speaker Series', date: '', location: '', status: 'Past', link: '', description: 'An illustrative archive entry for a discussion or learning session.' },
];

export const defaultBoard: BoardMember[] = [1, 2, 3, 4, 5].map(() => ({ name: '', role: '', organisation: '', bio: '', photo: '' }));

export const defaultContent: SiteContent = { fromCms: false, settings: defaultSettings, events: defaultEvents, board: defaultBoard };

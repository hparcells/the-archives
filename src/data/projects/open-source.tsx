import { Project } from '../../types/project';

export const OPEN_SOURCE_PROJECTS: Project[] = [
  {
    type: 'open-source',
    date: '2018-10-03',
    startDate: '2018-10-03',
    name: 'Discord Donuts Deliver Command',
    tagline: 'Added core Discord bot functionality.',
    images: [],
    status: 'complete',
    description: (
      <p>
        Added a core command to an open source Discord bot. Used <code>discord.js</code> to manage
        server invites and send embeds in messages.
      </p>
    ),
    technologies: ['JavaScript', 'discord.js', 'Sequelize'],
    links: {
      github: 'https://github.com/Yamgirly/discord-donuts-archive',
      pullRequest: 'https://github.com/Yamgirly/discord-donuts-archive/pull/1'
    },
    featured: false,
    defaultHidden: false
  },
  {
    type: 'open-source',
    date: '2019-08-20',
    startDate: '2019-08-20',
    name: 'Update RLBotJS Documentation',
    tagline: 'Added missing details in the RLBotJS documentation.',
    images: [],
    status: 'complete',
    description: (
      <p>
        RLBotJS had missing details for one of Rocket League&apos;s quick chats. I opened a simple
        pull request to add it.
      </p>
    ),
    technologies: [],
    links: {
      github: 'https://github.com/SuperVK/RLBotJS',
      pullRequest: 'https://github.com/SuperVK/RLBotJS/pull/15'
    },
    featured: false,
    defaultHidden: true
  },
  {
    type: 'open-source',
    date: '2024-11-26',
    startDate: '2024-11-26',
    name: 'osu-metronome Music Gain Slider',
    tagline: 'Added an additional volume control slider to a Python osu! metronome project.',
    images: ['osu-metronome.png'],
    status: 'complete',
    description: (
      <>
        <p>
          This application was made to add a synced metronome over an osu! beatmap&apos;s song. It
          did so by editing a local audio file by overlaying metronome sounds throughout the song.
          It came with a slider to adjust how loud the added metronome would be.
        </p>
        <p>
          In my case, I wanted a tool to entirely replace a song with a metronome, but this
          application did not support changing the volume of the song itself. So I added a music
          gain slider to achieve this effect.
        </p>
      </>
    ),
    technologies: ['Python', 'tkinter', 'pydub'],
    links: {
      github: 'https://github.com/nekiak/osu-metronome',
      pullRequest: 'https://github.com/nekiak/osu-metronome/pull/1'
    },
    featured: false,
    defaultHidden: false
  },
  {
    type: 'open-source',
    date: '2026-06-03',
    startDate: '',
    name: 'Migrate chromix-too Extension to Manifest V3',
    tagline:
      'Update an essential Chrome extension in my workflow to work in the latest versions Chrome.',
    images: [],
    status: 'complete',
    description: (
      <>
        <p>
          A core part of my workflow is the use of <code>chromix-too</code>, a tool that allows the
          control of Google Chrome from the command line. Specifically, I use it to manage my open
          tabs, either opening a URL or focusing it if it exists or or bulk closing tabs.
        </p>
        <p>
          As of July 2025, Manifest V2 extensions have been entirely disabled. This pull request
          updates the extension to Manifest V3 by using a service worker.
        </p>
      </>
    ),
    technologies: ['CoffeeScript'],
    links: {
      github: 'https://github.com/smblott-github/chromix-too',
      pullRequest: 'https://github.com/smblott-github/chromix-too/pull/27'
    },
    featured: false,
    defaultHidden: false
  }
];

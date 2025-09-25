import React from 'react';
import type { Page } from '../types';
import { ContributionIcon } from '../components/Icons';

export const guidelinePage: Page = {
  id: 'guideline',
  title: 'Contribution Guidelines',
  icon: <ContributionIcon />,
  sections: [
    {
      subtitle: 'Introduction',
      content: [
        "Thank you for considering contributing to this documentation project! We welcome contributions from the community to help make this resource even better. Whether you're fixing a typo, adding a new section, or improving an example, your help is greatly appreciated.",
        "These guidelines will help you get started with the contribution process.",
      ],
    },
    {
      subtitle: 'Getting Started',
      content: [
        "To contribute, you'll need to set up a local development environment.",
        [
          "**Fork the Repository**: Start by forking the official repository on GitHub.",
          "**Clone Your Fork**: Clone your forked repository to your local machine: `git clone https://github.com/YOUR_USERNAME/js-ts-docs.git`",
          "**Install Dependencies**: Navigate into the project directory and install the necessary dependencies: `cd js-ts-docs && npm install`",
          "**Run the Development Server**: Start the local development server to see your changes live: `npm run dev` (or your project's equivalent)",
        ]
      ],
    },
    {
        subtitle: 'Adding or Modifying Content',
        content: [
            "All documentation content resides in the `src/content/` directory. Each file corresponds to a page in the documentation.",
            [
                "**File Structure**: Find the relevant `.tsx` file in `src/content/` to modify. To add a new page, create a new file (e.g., `src/content/myNewTopic.tsx`).",
                "**Page Interface**: Each content file must export a `Page` object. This object defines the page's `id`, `title`, `icon`, and an array of `sections`.",
                "**Icons**: If you need a new icon, add it as a React component to `src/components/Icons.tsx` and import it into your content file.",
                "**Register Your Page**: After creating a new page, you must import it into `src/constants.tsx` and add it to the appropriate page array (e.g., `JS_PAGES`, `TS_PAGES`) and also to the main `ALL_PAGES` array.",
            ],
            "Here's the basic template for a new content file:",
            {
                language: 'typescript',
                code: `import React from 'react';
import type { Page } from '../types';
import { YourNewIcon } from '../components/Icons';

export const myNewTopicPage: Page = {
  id: 'my-new-topic', // Must be unique
  title: 'My New Topic',
  icon: <YourNewIcon />,
  sections: [
    {
      subtitle: 'First Section Title',
      content: [
        'This is a paragraph of text.',
        ['This is a list item.', 'This is another list item.'],
        {
          language: 'javascript',
          code: \`console.log('Hello, world!');\`
        },
      ],
    },
    // ... more sections
  ],
};`
            }
        ]
    },
    {
        subtitle: 'Submitting a Pull Request',
        content: [
            "Once you are happy with your changes, follow these steps to submit them:",
            [
                "**Create a New Branch**: Create a descriptive branch for your changes: `git checkout -b feature/add-new-topic`",
                "**Commit Your Changes**: Make your changes and commit them with a clear commit message.",
                "**Push to Your Fork**: Push your branch to your forked repository on GitHub: `git push origin feature/add-new-topic`",
                "**Open a Pull Request**: Go to the original repository on GitHub and open a new Pull Request from your forked branch. Provide a clear title and description of the changes you've made.",
            ],
            "Your PR will be reviewed, and we may ask for changes before it is merged. Thank you for your contribution!",
        ]
    }
  ],
};

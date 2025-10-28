import type { RoleTypes } from "@/views/users/roles/list/components/types";

import facebook from "@/assets/images/app-calendar/facebook.png";
import slack from "@/assets/images/app-calendar/slack.png";
import zoom from "@/assets/images/app-calendar/zoom.png";
import googleanalytics from "@/assets/images/app-calendar/google-analytics.png";
import googlemeet from "@/assets/images/app-calendar/google-meet.png";
import googlemail from "@/assets/images/app-calendar/google-mail.png";
import stripe from "@/assets/images/app-calendar/stripe.png";

import avatar2 from "@/assets/images/users/avatar-2.jpg";
import avatar3 from "@/assets/images/users/avatar-3.jpg";
import avatar4 from "@/assets/images/users/avatar-4.jpg";
import avatar6 from "@/assets/images/users/avatar-6.jpg";
import avatar7 from "@/assets/images/users/avatar-7.jpg";
import avatar10 from "@/assets/images/users/avatar-10.jpg";
import avatar11 from "@/assets/images/users/avatar-11.jpg";
import avatar12 from "@/assets/images/users/avatar-12.jpg";

export const roleList: RoleTypes[] = [
  {
    role: 'Workspace Manager',
    workspace: {
      logo: facebook,
      name: 'Facebook'
    },
    tags: ['Manager', 'Product'],
    users: [
      { img: avatar4 },
      { text: 'P', variant: 'danger' },
      { img: avatar3 },
      { img: avatar6 }
    ],
    status: true,
  },
  {
    role: 'Product Owner',
    workspace: {
      logo: slack,
      name: 'Slack'
    },
    tags: ['Manager', 'Product', 'Data'],
    users: [
      { img: avatar6 },
      { img: avatar7 },
      { text: '+12', variant: 'info' },
    ],
    status: false,
  },
  {
    role: 'Product Designer',
    workspace: {
      logo: zoom,
      name: 'Zoom'
    },
    tags: ['Designer', 'Data'],
    users: [
      { img: avatar10 }
    ],
    status: true,
  },
  {
    role: 'Data Analyst',
    workspace: {
      logo: googleanalytics,
      name: 'Analytics'
    },
    tags: ['Data'],
    users: [
      { img: avatar10 },
      { img: avatar11 },
      { img: avatar12 }
    ],
    status: false,
  },
  {
    role: 'Tech Lead',
    tags: ['Product', 'Data', 'Supporter'],
    status: false,
  },
  {
    role: 'Product Manager',
    workspace: {
      logo: googlemeet,
      name: 'Meet'
    },
    tags: ['System Design'],
    users: [
      { text: 'A', variant: 'primary' },
      { text: 'J', variant: 'info' },
      { text: 'K', variant: 'warning' },
      { text: '+17', variant: 'danger' },
    ],
    status: true,
  },
  {
    role: 'Chief Product Owner',
    workspace: {
      logo: googlemail,
      name: 'Mail'
    },
    tags: ['Manager', 'Product'],
    users: [
      { img: avatar2 },
      { img: avatar12 }
    ],
    status: true,
  },
  {
    role: 'Support Team Head',
    workspace: {
      logo: stripe,
      name: 'Strip'
    },
    tags: ['QA'],
    users: [
      { text: 'K', variant: 'warning' },
    ],
    status: false,
  },
];
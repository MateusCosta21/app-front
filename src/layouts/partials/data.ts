import github from '@/assets/images/brands/github.svg'
import bitbucket from '@/assets/images/brands/bitbucket.svg'
import dribbble from '@/assets/images/brands/dribbble.svg'
import dropbox from '@/assets/images/brands/dropbox.svg'
import slack from '@/assets/images/brands/slack.svg'
import type { CategoryType, NotificationType } from '@/layouts/partials/types'
import type { MenuItemType } from '@/types/menu'

export const categories: CategoryType[] = [
  {
    image: github,
    name: 'GitHub',
    username: '@larkon'
  },
  {
    image: bitbucket,
    name: 'Bitbucket',
    username: '@larkon'
  },
  {
    image: dribbble,
    name: 'Dribbble',
    username: '@username'
  },
  {
    image: dropbox,
    name: 'Dropbox',
    username: '@username'
  },
  {
    image: slack,
    name: 'Slack',
    username: '@larkon'
  }
]

import avatar1 from '@/assets/images/users/avatar-1.jpg'
import avatar3 from '@/assets/images/users/avatar-3.jpg'
import avatar5 from '@/assets/images/users/avatar-5.jpg'

export const notifications: NotificationType[] = [
  {
    user: { avatar: avatar1 },
    content: 'Josephine Thompson commented on admin panel "Wow 😍! this admin looks good and awesome design"'
  },
  {
    user: { name: 'Donoghue Susan' },
    message: 'Hi, How are you? What about our next meeting'
  },
  {
    user: { name: 'Jacob Gines', avatar: avatar3 },
    message: "Answered to your comment on the cash flow forecast's graph 🔔."
  },
  {
    icon: 'iconamoon:comment-dots-duotone',
    title: 'You have received 20 new messages in the conversation'
  },
  {
    user: { name: 'Shawn Bunch', avatar: avatar5 },
    content: 'Commented on Admin'
  }
]

export const profileMenuItems: MenuItemType[] = [
  {
    key: 'profile',
    label: 'Profile',
    icon: 'bx-user-circle',
    route: { name: '' }
  },
  {
    key: 'message',
    label: 'Message',
    icon: 'bx-message-dots',
    route: { name: '' }
  },
  {
    key: 'pricing',
    label: 'Pricing',
    icon: 'bx-wallet',
    route: { name: '' }
  },
  {
    key: 'help',
    label: 'Help',
    icon: 'bx-help-circle',
    route: { name: '' }
  },
  {
    key: 'lock-screen',
    label: 'Lock Screen',
    icon: 'bx-lock',
    route: { name: '' }
  }
]

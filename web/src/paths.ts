export const paths = {
  home: '/',
  auth: {
    signIn: '/auth/sign-in',
    signUp: '/auth/sign-up',
    resetPassword: '/auth/reset-password'
  },
  credentials: {
    list: '/credentials',
    create: '/credentials/create',
    edit: (id: string) => `/credentials/${id}/edit`,
  },
  dashboard: {
    overview: '/dashboard/overview',
    settings: '/dashboard/settings',
    account: '/dashboard/account',
  },
  user: {
    logout: '/auth/sign-out',
  },
  errors: { notFound: '/errors/not-found' },
} as const;

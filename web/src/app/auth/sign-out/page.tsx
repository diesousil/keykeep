import * as React from 'react';
import type { Metadata } from 'next';

import { config } from '@/config';
import { Layout } from '@/components/auth/layout';
import { LogoutEffect } from '@/features/authentication/components/logoutEffect';

export const metadata = { title: `Sign Out | Auth | ${config.site.name}` } satisfies Metadata;

export default function Page(): React.JSX.Element {
  return (
    <Layout>
      <LogoutEffect />
    </Layout>
  );
}

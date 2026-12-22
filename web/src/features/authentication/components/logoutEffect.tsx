'use client';
import * as React from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/hooks/use-user';
import { authenticationApi } from '../api/authenticationApi';
import { paths } from '@/paths';

export function LogoutEffect(): React.JSX.Element {
    const { checkSession } = useUser();
    const router = useRouter();

    React.useEffect(() => {
        async function onLoad() {
            const response = await authenticationApi.signOut();
            await checkSession?.();
            router.push(paths.auth.signIn);
        }
        onLoad();
    }, [checkSession, router]);

    return <div>Signing out...</div>;
}
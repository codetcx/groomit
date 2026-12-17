import { safeNextPath } from '@/lib/utils';

import Brand from "@/components/brand";
import LocaleSwitch from "@/components/locale";
import Visual from "./visual";
import AuthPanel from './auth-panel';

export default async function Login({ params, searchParams }: {
    params: Promise<{ locale: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const { locale } = await params;
    const query = await searchParams;

    const nextValue = typeof query.next === 'string' ? query.next : null;
    const next = safeNextPath(nextValue, `/${locale}/dashboard`);
    const error = typeof query.error === 'string' ? query.error : undefined;

    return (
        <main className="min-h-dvh lg:grid lg:grid-cols-2">
            <Visual />
            <div className="relative flex min-h-dvh flex-col py-4 px-8 lg:py-10 lg:px-12">
                <div className="flex items-center justify-between lg:justify-end">
                    <Brand className="lg:hidden" alwayShowName size='sm:size-10' />
                    <LocaleSwitch />
                </div>
                <div className="flex flex-1 items-center justify-center py-10">
                    <AuthPanel next={next} initialError={error} />
                </div>
            </div>
        </main>
    );
}

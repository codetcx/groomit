import Link from 'next/link'

export default function NotFound() {
    return (
        <div className="flex flex-col gap-3 items-center justify-center min-h-screen">
            <h2 className='text-base font-medium'>Page Not Found</h2>
            <p className='text-muted-foreground'>Could not find the requested resource.</p>
            <Link href="/" className="text-primary underline">
                Return Home
            </Link>
        </div>
    )
}
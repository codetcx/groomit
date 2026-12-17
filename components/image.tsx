import clsx from 'clsx';

interface ImageProps {
    src: string;
    alt?: string;
    holder?: boolean;
    priority?: boolean;
    className?: string;
    fit?: string;
}

const MImage = ({ src, alt, holder = false, priority, className, fit = '' }: ImageProps) => {
    return (
        <div className={clsx('relative overflow-hidden', holder && 'bg-muted', className)}>
            <img
                src={src}
                alt={alt}
                className={clsx('absolute size-full', fit || 'object-cover')}
                loading='lazy'
                decoding='async'
                property={ priority ? 'high' : 'auto'}
            />
        </div>
    );
}

export default MImage;
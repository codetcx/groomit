'use server'

import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { requireUser } from '@/lib/auth';

const s3Client = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? '',
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? '',
    }
});

const generateKey = (ext: string): string => {
    const id = crypto.randomUUID().replace(/\-/gi, '');
    const folder = id.substring(0, 2);
    const sub = id.substring(0, 3);
    return `${folder}/${sub}/${id}.${ext.toLowerCase()}`;
}

const getMimeTypeFromExtension = (extension: string) => {
    extension = extension.toLocaleLowerCase();
    
    return {
        "jpeg": "image/jpeg",
        "jpg": "image/jpeg",
        "png": "image/png",
        "bmp": "image/bmp",
        "webp": "image/webp",
        "gif": "image/gif"
    }[extension];
}

export const signUrl = async (filename: string, locale: string = 'en'): Promise<{
    presignedUrl: string;
    key: string; 
}> => {
    await requireUser(locale);
    
    const ext = filename.split('.').pop();
    const contentType = getMimeTypeFromExtension(ext || 'none');
    if (!contentType) {
        throw new Error('文件扩展名必须为图片格式');
    }

    try {
        const key = generateKey(ext!);
        const command = new PutObjectCommand({
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: key,
            ContentType: contentType
        });

        const url =  await getSignedUrl(s3Client, command, { expiresIn: 30 * 60 });

        return { presignedUrl: url, key };
    } catch (error) {
        throw new Error('生成文件链接失败');
    }
}
import { signUrl } from "./actions/aws";

interface UploadProgress {
    sent: number;
    total: number;
}

class Uploader {
    private file: File;
    private key?: string;
    private singleXHR?: XMLHttpRequest;
    private onProgressFn?: (progress: UploadProgress) => void;
    private onErrorFn?: (error: Error) => void;
    private onCompletedFn?: (key: string) => void;
    
    constructor(file: File) {
        this.file = file;
    }

    public async start() {
        try {
            const fileName = this.file.name;
            const res = await signUrl(fileName);
            this.key = res.key;
            this.singleUpload(res.presignedUrl)
                .then(() => {
                    this.onCompletedFn?.(this.key!);
                }).catch((err) => {
                    this.onErrorFn?.(err);
                })

        } catch (error) {
            return this.onErrorFn?.(error as Error);
        }
    }

    private singleUpload(url: string): Promise<void> {
        return new Promise((resolve, reject) => {
            const xhr = (this.singleXHR = new XMLHttpRequest());
            xhr.open('PUT', url);
            xhr.upload.onprogress = (event) => {
                this.onProgressFn?.({
                    sent: event.loaded,
                    total: event.total
                });
            };
            xhr.onerror = (error) => reject(error);
            xhr.onabort = () => {
                reject(new Error('CANCELED'))
            };
            xhr.onloadend = () => {
                if (xhr.status === 200) {
                    resolve()
                } else {
                    reject(new Error('UPLOAD_FAILED'));
                }
            };
            xhr.send(this.file);
        });
    }

    public onProgress(fn: (progress: UploadProgress) => void) {
        this.onProgressFn = fn;
        return this;
    }

    public onError(fn: (error: Error) => void) {
        this.onErrorFn = fn;
        return this;
    }

    public onCompleted(fn: (key: string) => void) {
        this.onCompletedFn = fn;
        return this;
    }

    public abort() {
        this.singleXHR?.abort();
    }
}

export default Uploader;
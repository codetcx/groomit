const unsecuredCopyToClipboard = (text: string): Promise<void> => {
    return new Promise((resolve, reject) => {
        const textArea = document.createElement("textarea");
        document.body.appendChild(textArea);
        textArea.value = text;
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            resolve();
        } catch (err) {
            reject();
        }

        document.body.removeChild(textArea);
    })
};

const copy = (content: string): Promise<void> => {
    if (window.isSecureContext && navigator?.clipboard) {
        return navigator.clipboard.writeText(content);
    } else {
        return unsecuredCopyToClipboard(content);
    }
};

export function useClipboard() {
    return { copy }
}
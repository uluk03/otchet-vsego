
const apkUrl = "downloads/app-release.apk";

async function getFileInfo() {
    const sizeElement = document.getElementById("fileSize");
    const versionElement = document.getElementById("version");

    try {
        const response = await fetch(apkUrl, { method: "HEAD" });

        if (!response.ok) {
            throw new Error("Файл не найден");
        }

        const size = response.headers.get("content-length");

        if (size) {
            const mb = (Number(size) / (1024 * 1024)).toFixed(2);
            sizeElement.textContent = `Размер: ${mb} MB`;
        }

    } catch (error) {
        sizeElement.textContent = "Формат: APK";
        console.error(error);
    }

    versionElement.textContent = "Версия: 1.0";
}

getFileInfo();

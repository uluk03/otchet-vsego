const fallbackUrl = "downloads/app-release.apk";

async function loadRelease() {
    const versionEl = document.getElementById("version");
    const sizeEl = document.getElementById("fileSize");
    const notesEl = document.getElementById("notes");
    const button = document.getElementById("downloadBtn");

    let apkUrl = fallbackUrl;

    try {
        const res = await fetch("version.json", { cache: "no-store" });
        if (!res.ok) throw new Error("version.json не найден");
        const data = await res.json();

        if (data.url) {
            apkUrl = data.url;
            button.href = data.url;
        }
        versionEl.textContent = "Версия: " + data.versionName;
        if (data.notes) {
            notesEl.textContent = "Что нового: " + data.notes;
            notesEl.hidden = false;
        }
    } catch (error) {
        console.error(error);
        versionEl.textContent = "Версия: актуальная";
    }

    try {
        const res = await fetch(apkUrl, { method: "HEAD" });
        const size = res.headers.get("content-length");
        if (res.ok && size) {
            sizeEl.textContent = "Размер: " + (Number(size) / 1048576).toFixed(1) + " МБ";
        }
    } catch (error) {
        console.error(error);
    }
}

loadRelease();

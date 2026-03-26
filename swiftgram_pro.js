// Swiftgram Deep Redirect Pro (Remote)
// datetime=2026-03-26
let url = $request.url;

function buildTGUrl(path) {

    if (path.startsWith("joinchat/") || path.startsWith("+")) {
        let code = path.replace("joinchat/", "").replace("+", "");
        return "tg://join?invite=" + code;
    }

    if (path.includes("/")) {
        let parts = path.split("/");
        let domain = parts[0];
        let post = parts[1];

        if (!isNaN(post)) {
            return `tg://resolve?domain=${domain}&post=${post}`;
        }
    }

    return "tg://resolve?domain=" + path;
}

if (/https?:\/\/(t\.me|telegram\.me)\//.test(url)) {

    let path = url.replace(/^https?:\/\/(t\.me|telegram\.me)\//, "");
    let tgUrl = buildTGUrl(path);

    $done({
        response: {
            status: 302,
            headers: {
                "Location": tgUrl
            }
        }
    });
}

else if (url.startsWith("tg://")) {

    let swiftUrl = url.replace("tg://", "swiftgram://");

    $done({
        response: {
            status: 302,
            headers: {
                "Location": swiftUrl
            }
        }
    });
}

else {
    $done({});
}
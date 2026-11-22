let body = $response.body;

if (typeof body !== "string" || body.length === 0) {
    $done({});
} else {
    body = body
        .replace(/30tb\.ai\.pro\.m/g, "30tb.m")
        .replace(/20tb\.m\.v2/g, "20tb.m");

    $done({ body });
}

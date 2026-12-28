// 剔除 biquge 页面内联的广告加载器 script 块，其余内容原样保留
let body = $response.body;
const re = /<script[^>]*>(?:(?!<\/script>)[\s\S])*?(?:idia|\\x69\\x64\\x69\\x61|switch_domain_count)(?:(?!<\/script>)[\s\S])*?<\/script>/gi;
body = body.replace(re, "");
if (body !== $response.body) $done({ body });
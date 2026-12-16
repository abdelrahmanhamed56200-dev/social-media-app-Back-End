import { toMs } from "../../../pkg/utils/time.js";
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
};
export function setAuthCookies(res, accessToken, refreshToken) {
    res.cookie("access_token", accessToken, {
        ...cookieOptions,
        maxAge: toMs(15, "minutes"),
    });
    res.cookie("refresh_token", refreshToken, {
        ...cookieOptions,
        maxAge: toMs(7, "days"),
    });
}
export function clearAuthCookies(res) {
    res.clearCookie("access_token", cookieOptions);
    res.clearCookie("refresh_token", cookieOptions);
}
//# sourceMappingURL=cookies.js.map
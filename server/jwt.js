import jwt from 'jsonwebtoken';

const secret = "4872b8e79fdaa18f5fae4624555e43b27cd5e4ce3050197a89c09e3422d68793253ace0789ceda092bed8591b3909307c85080e92bf136d477eefeb6c9efc7f2";
const maxAge = 30 * 60;

export const generateJWT = (userid) => {
    return jwt.sign(
        { userid },
        secret,
        { expiresIn: maxAge, algorithm: "HS256" }
    );
}

export const clearJWT = (res) => {
    res.clearCookie('accessToken', cookieOptions);
}

export const cookieOptions = {
    httpOnly: true,
    secure: false, // change to true when using https
    sameSite: "lax",
    maxAge: maxAge * 1000,
    path: "/"
}

export const authenticateToken = (req, res, next) => {
    const token = req.cookies.accessToken;

    if (!token) {
        return res.status(401).json({
            success: false,
            authenticated: false
        });
    }

    try {
        const decoded = jwt.verify(token, secret, {
            algorithms: ["HS256"]
        });

        req.user = {
            userid: decoded.userid
        };

        next();
    }
    catch (error) {
        return res.status(401).json({
            success: false,
            authenticated: false
        });
    }
};
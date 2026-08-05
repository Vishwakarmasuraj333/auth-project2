import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1d";
const JWT_REMEMBER_EXPIRES_IN = process.env.JWT_REMEMBER_EXPIRES_IN || "30d";

if (!JWT_SECRET) {
  throw new Error(
    "JWT_SECRET is not defined. Please set it in your environment variables."
  );
}

export interface TokenPayload {
  userId: string;
  email: string;
  role: string;
}

/**
 * Sign a JWT for a given user payload.
 * @param payload - the data to embed in the token
 * @param rememberMe - when true, uses a longer expiry window
 */
export function signToken(payload: TokenPayload, rememberMe = false): string {
  const expiresIn = rememberMe ? JWT_REMEMBER_EXPIRES_IN : JWT_EXPIRES_IN;

  const options: SignOptions = {
    expiresIn: expiresIn as SignOptions["expiresIn"],
  };

  return jwt.sign(payload, JWT_SECRET as string, options);
}

/**
 * Verify a JWT and return its decoded payload.
 * Returns null if the token is invalid or expired.
 */
export function verifyToken(token: string): TokenPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET as string) as JwtPayload & TokenPayload;
    return {
      userId: decoded.userId,
      email: decoded.email,
      role: decoded.role,
    };
  } catch {
    return null;
  }
}

/**
 * Get expiry (in seconds) matching the token type, used for cookie maxAge.
 */
export function getExpirySeconds(rememberMe = false): number {
  const value = rememberMe ? JWT_REMEMBER_EXPIRES_IN : JWT_EXPIRES_IN;
  return parseDurationToSeconds(value);
}

function parseDurationToSeconds(duration: string): number {
  const match = /^(\d+)([smhdw])$/.exec(duration.trim());
  if (!match) {
    // fallback: 1 day
    return 60 * 60 * 24;
  }
  const value = parseInt(match[1], 10);
  const unit = match[2];
  const multipliers: Record<string, number> = {
    s: 1,
    m: 60,
    h: 60 * 60,
    d: 60 * 60 * 24,
    w: 60 * 60 * 24 * 7,
  };
  return value * multipliers[unit];
}

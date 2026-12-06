export function verifyDpopClaims(claims, method, url, nowSec) {
  return claims?.htm === method.toUpperCase() && claims?.htu === url && Boolean(claims?.jti) && Math.abs(nowSec - claims.iat) <= 120;
}

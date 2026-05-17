import jwt from 'jsonwebtoken'
import jwksRsa from 'jwks-rsa'
import type { Request, Response, NextFunction } from 'express'

const client = jwksRsa({
  jwksUri: `https://login.microsoftonline.com/${process.env.AZURE_TENANT_ID}/discovery/v2.0/keys`,
})

function getKey(header: jwt.JwtHeader, callback: jwt.SigningKeyCallback) {
  client.getSigningKey(header.kid!, (err, key) => {
    if (err) return callback(err)
    callback(null, key!.getPublicKey())
  })
}

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization
  if (!authHeader?.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Missing token' })
    return
  }

  const token = authHeader.slice(7)
  jwt.verify(token, getKey, { algorithms: ['RS256'] }, (err, decoded: any) => {
    if (err) {
      res.status(401).json({ error: 'Invalid token' })
      return
    }
    ;(req as any).user = { id: decoded.oid, email: decoded.preferred_username }
    next()
  })
}

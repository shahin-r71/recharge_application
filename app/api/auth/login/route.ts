import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const { email } = await req.json()
  // Minimal: accept any non-empty email as a demo user
  if (!email) {
    return NextResponse.json({ success:false, data:null, error:{ code:'BAD_REQUEST', message:'Email required' }, meta:null, requestId:null, timestamp:new Date().toISOString() }, { status:400 })
  }
  const res = NextResponse.json({ success:true, data:{ userId:'demo_user', email }, error:null, meta:null, requestId:null, timestamp:new Date().toISOString() })
  // Set a tiny session cookie (not secure for production)
  res.cookies.set('session', JSON.stringify({ userId:'demo_user', email }), {
    httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 60 * 60
  })
  return res
}

import { NextRequest, NextResponse } from 'next/server'
import crypto from 'node:crypto'
import { listBeneficiaries, addBeneficiary } from '@/lib/store'

function getUserId(req: NextRequest) {
  const raw = req.cookies.get('session')?.value
  if (!raw) return null
  try { return JSON.parse(raw).userId as string } catch { return null }
}

export async function GET(req: NextRequest) {
  const uid = getUserId(req)
  if (!uid) return NextResponse.json({ success:false, data:null, error:{ code:'UNAUTHORIZED', message:'Login required' }, meta:null, requestId:null, timestamp:new Date().toISOString() }, { status:401 })
  const data = listBeneficiaries(uid)
  return NextResponse.json({ success:true, data, error:null, meta:null, requestId:null, timestamp:new Date().toISOString() })
}

export async function POST(req: NextRequest) {
  const uid = getUserId(req)
  if (!uid) return NextResponse.json({ success:false, data:null, error:{ code:'UNAUTHORIZED', message:'Login required' }, meta:null, requestId:null, timestamp:new Date().toISOString() }, { status:401 })
  const { alias, operatorId, msisdn } = await req.json()
  if (!alias || !operatorId || !/^01\d{9}$/.test(msisdn)) {
    return NextResponse.json({ success:false, data:null, error:{ code:'BAD_REQUEST', message:'Invalid input' }, meta:null, requestId:null, timestamp:new Date().toISOString() }, { status:400 })
  }
  const created = addBeneficiary(uid, { id: crypto.randomUUID(), alias, operatorId, msisdn })
  return NextResponse.json({ success:true, data: created, error:null, meta:null, requestId:null, timestamp:new Date().toISOString() }, { status:201 })
}

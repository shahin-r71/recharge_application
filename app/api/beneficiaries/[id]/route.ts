import { NextRequest, NextResponse } from 'next/server'
import { getBeneficiary, updateBeneficiary, deleteBeneficiary } from '@/lib/store'

function getUserId(req: NextRequest) {
  const raw = req.cookies.get('session')?.value
  if (!raw) return null
  try { return JSON.parse(raw).userId as string } catch { return null }
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const uid = getUserId(req)
  if (!uid) return NextResponse.json({ success:false, data:null, error:{ code:'UNAUTHORIZED', message:'Login required' }, meta:null, requestId:null, timestamp:new Date().toISOString() }, { status:401 })
  const { id } = await params
  const b = getBeneficiary(uid, id)
  if (!b) return NextResponse.json({ success:false, data:null, error:{ code:'NOT_FOUND', message:'Not found' }, meta:null, requestId:null, timestamp:new Date().toISOString() }, { status:404 })
  return NextResponse.json({ success:true, data:b, error:null, meta:null, requestId:null, timestamp:new Date().toISOString() })
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const uid = getUserId(req)
  if (!uid) return NextResponse.json({ success:false, data:null, error:{ code:'UNAUTHORIZED', message:'Login required' }, meta:null, requestId:null, timestamp:new Date().toISOString() }, { status:401 })
  const { id } = await params
  const { alias, operatorId } = await req.json()
  const updated = updateBeneficiary(uid, id, { alias, operatorId })
  if (!updated) return NextResponse.json({ success:false, data:null, error:{ code:'NOT_FOUND', message:'Not found' }, meta:null, requestId:null, timestamp:new Date().toISOString() }, { status:404 })
  return NextResponse.json({ success:true, data:updated, error:null, meta:null, requestId:null, timestamp:new Date().toISOString() })
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const uid = getUserId(req)
  if (!uid) return NextResponse.json({ success:false, data:null, error:{ code:'UNAUTHORIZED', message:'Login required' }, meta:null, requestId:null, timestamp:new Date().toISOString() }, { status:401 })
  const { id } = await params
  const ok = deleteBeneficiary(uid, id)
  if (!ok) return NextResponse.json({ success:false, data:null, error:{ code:'NOT_FOUND', message:'Not found' }, meta:null, requestId:null, timestamp:new Date().toISOString() }, { status:404 })
  return NextResponse.json({ success:true, data:{ id, deleted:true }, error:null, meta:null, requestId:null, timestamp:new Date().toISOString() })
}

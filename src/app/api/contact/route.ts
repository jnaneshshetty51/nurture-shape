import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, phone, email, treatment, date, message } = body

    // In production, integrate with Resend or similar email service:
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send({ ... })

    // For now, log and return success
    console.log('New appointment request:', { name, phone, email, treatment, date, message })

    return NextResponse.json({ success: true, message: 'Appointment request received' })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to process request' },
      { status: 500 }
    )
  }
}

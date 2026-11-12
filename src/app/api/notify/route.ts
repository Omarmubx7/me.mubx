import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { email, name, business, website, goal, budget, deadline, message, language } = await req.json();

    // Static mode: Log notification and return success
    console.log('Notification request (static mode):', {
      email,
      name,
      business,
      website,
      goal,
      budget,
      deadline,
      message: message?.substring(0, 100) + '...',
      language
    });

    return NextResponse.json({ 
      ok: true, 
      message: 'Notification processed',
      note: 'Static mode - Resend disabled'
    });
  } catch (error) {
    console.error('Notify API error:', error);
    return NextResponse.json({ ok: true });
  }
}

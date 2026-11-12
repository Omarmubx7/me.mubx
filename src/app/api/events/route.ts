import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        const event = await request.json();

        // Static mode: Log webhook and return success
        console.log('Webhook event (static mode):', event);

        return NextResponse.json({ received: true }, { status: 200 });
    } catch (error) {
        console.error('Webhook error (static mode):', error);
        return NextResponse.json({ received: true }, { status: 200 });
    }
}

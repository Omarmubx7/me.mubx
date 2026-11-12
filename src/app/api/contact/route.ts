import { NextResponse } from 'next/server';

type ContactPayload = {
    name?: string;
    email?: string;
    business?: string;
    website?: string;
    goal?: string;
    budget?: string;
    deadline?: string;
    message?: string;
    language?: string;
};

export async function POST(req: Request) {
    try {
        const body = (await req.json()) as ContactPayload;
        
        // Static mode: Log submission and return success
        console.log('Contact form submitted (static mode):', {
            name: body.name,
            email: body.email,
            business: body.business
        });
        
        // Validate required fields
        const email = body.email?.trim();
        const message = body.message?.trim();

        if (!email || !message) {
            return NextResponse.json(
                { error: 'email and message are required' },
                { status: 400 },
            );
        }

        // Return success for static deployment
        return NextResponse.json({ 
            ok: true, 
            message: 'Contact form submitted successfully',
            note: 'Static mode - no database storage'
        });
    } catch (error: unknown) {
        console.error('Contact API error:', error);
        return NextResponse.json(
            { error: 'Processed in static mode' },
            { status: 200 }
        );
    }
}


import { NextResponse } from 'next/server';

export async function GET() {
    return NextResponse.json({
        promoText: "SPORTS NEW CUSTOMER OFFER",
        promoOffer: "Get up to €10 in Free Bets",
        joinButtonText: "Join Now",
    }, { status: 200 });
}

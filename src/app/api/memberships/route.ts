import { NextRequest, NextResponse } from 'next/server';
import { membershipService } from '@/services/membership.service';
import { z } from 'zod';

// Validation schema
const CreateMembershipSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string(),
  address: z.object({
    street: z.string(),
    city: z.string(),
    state: z.string(),
    zipCode: z.string()
  }),
  level: z.enum(['CLASSIC', 'PLUS', 'PREMIER']),
  billingFrequency: z.enum(['MONTHLY', 'ANNUAL']),
  paymentMethod: z.enum(['CARD', 'CHECK', 'AUTOPAY']),
  promoCode: z.string().optional()
});

/**
 * GET /api/memberships
 * Retrieve memberships based on query parameters
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const membershipId = searchParams.get('membershipId');
    const memberId = searchParams.get('memberId');

    if (membershipId) {
      const membership = await membershipService.getMembership(membershipId);
      return NextResponse.json({ success: true, data: membership });
    }

    // Search memberships based on criteria
    const memberships = await membershipService.searchMemberships({
      memberId,
      // Add other search criteria as needed
    });

    return NextResponse.json({
      success: true,
      data: memberships,
      count: memberships.length
    });
  } catch (error) {
    console.error('API Error - GET /api/memberships:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to fetch memberships'
      },
      { status: 500 }
    );
  }
}

/**
 * POST /api/memberships
 * Create a new membership
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request body
    const validated = CreateMembershipSchema.parse(body);

    // Create membership via service
    const membership = await membershipService.createMembership(validated);

    return NextResponse.json(
      {
        success: true,
        data: membership,
        message: 'Membership created successfully'
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('API Error - POST /api/memberships:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
          details: error.issues
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to create membership'
      },
      { status: 500 }
    );
  }
}
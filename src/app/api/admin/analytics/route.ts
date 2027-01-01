
import { NextResponse } from "next/server";
import { BetaAnalyticsDataClient } from "@google-analytics/data";
import { cookies } from "next/headers";
import { adminAuth, serviceAccountCredentials } from "@/lib/firebase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PROPERTY_ID = "529328374";

export async function GET() {
  try {
    // Verify admin session
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("admin_session")?.value;

    if (!sessionCookie) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const decodedToken = await adminAuth.verifySessionCookie(
      sessionCookie,
      true
    );

    if (
      decodedToken.email !== process.env.ADMIN_EMAIL ||
      !decodedToken.email_verified
    ) {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403 }
      );
    }

    // Connect to Google Analytics
  const analytics = new BetaAnalyticsDataClient({
  credentials: {
    client_email: serviceAccountCredentials.clientEmail,
    private_key: serviceAccountCredentials.privateKey,
  },
  projectId: serviceAccountCredentials.projectId,
});
    // Fetch today's statistics
    const [todayReport] = await analytics.runReport({
      property: `properties/${PROPERTY_ID}`,
      dateRanges: [{ startDate: "today", endDate: "today" }],
      metrics: [
        { name: "activeUsers" },
        { name: "screenPageViews" },
        { name: "sessions" },
      ],
    });

    // Fetch top countries
    const [countriesReport] = await analytics.runReport({
      property: `properties/${PROPERTY_ID}`,
      dateRanges: [{ startDate: "30daysAgo", endDate: "today" }],
      dimensions: [{ name: "country" }],
      metrics: [{ name: "activeUsers" }],
      limit: 10,
      orderBys: [
        {
          metric: { metricName: "activeUsers" },
          desc: true,
        },
      ],
    });

    // Fetch popular pages
    const [pagesReport] = await analytics.runReport({
      property: `properties/${PROPERTY_ID}`,
      dateRanges: [{ startDate: "30daysAgo", endDate: "today" }],
      dimensions: [{ name: "pageTitle" }],
      metrics: [{ name: "screenPageViews" }],
      limit: 10,
      orderBys: [
        {
          metric: { metricName: "screenPageViews" },
          desc: true,
        },
      ],
    });

    // Fetch active users in the last 30 minutes
    const [realtimeReport] = await analytics.runRealtimeReport({
      property: `properties/${PROPERTY_ID}`,
      metrics: [{ name: "activeUsers" }],
    });

    const today = todayReport.rows?.[0]?.metricValues ?? [];

    return NextResponse.json({
      today: {
        activeUsers: Number(today[0]?.value ?? 0),
        pageViews: Number(today[1]?.value ?? 0),
        sessions: Number(today[2]?.value ?? 0),
      },
      realtime: {
        activeUsers: Number(
          realtimeReport.rows?.[0]?.metricValues?.[0]?.value ?? 0
        ),
      },
      countries: (countriesReport.rows ?? []).map((row) => ({
        country: row.dimensionValues?.[0]?.value ?? "Unknown",
        activeUsers: Number(row.metricValues?.[0]?.value ?? 0),
      })),
      pages: (pagesReport.rows ?? []).map((row) => ({
        title: row.dimensionValues?.[0]?.value ?? "Unknown",
        pageViews: Number(row.metricValues?.[0]?.value ?? 0),
      })),
    });
  } catch (error) {
    console.error("Analytics API error:", error);

    return NextResponse.json(
      { error: "Could not load analytics data" },
      { status: 500 }
    );
  }
}

import { NextResponse } from 'next/server';
import { fetchGitHubProfile } from '@/lib/github';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get('username');

  if (!username) {
    return NextResponse.json(
      { error: 'Username is required' },
      { status: 400 }
    );
  }

  // Validate username format
  if (!/^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/.test(username)) {
    return NextResponse.json(
      { error: 'Invalid GitHub username format' },
      { status: 400 }
    );
  }

  try {
    const profile = await fetchGitHubProfile(username);
    return NextResponse.json({ data: profile });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error occurred';
    const status = message.includes('not found') ? 404
      : message.includes('rate limit') ? 429
      : 500;

    return NextResponse.json({ error: message }, { status });
  }
}

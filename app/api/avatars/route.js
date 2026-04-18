import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
  try {
    const stmt = db.prepare('SELECT * FROM avatars ORDER BY created_at DESC');
    const avatars = stmt.all();
    
    // Parse traits back to JSON
    const parsedAvatars = avatars.map(avatar => ({
      ...avatar,
      traits: JSON.parse(avatar.traits)
    }));
    
    return NextResponse.json(parsedAvatars);
  } catch (error) {
    console.error('Error fetching avatars:', error);
    return NextResponse.json({ error: 'Failed to fetch avatars' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { name, traits } = await request.json();
    
    if (!traits) {
      return NextResponse.json({ error: 'Missing traits' }, { status: 400 });
    }
    
    const stmt = db.prepare('INSERT INTO avatars (name, traits) VALUES (?, ?)');
    const info = stmt.run(name || 'Unnamed Avatar', JSON.stringify(traits));
    
    return NextResponse.json({ id: info.lastInsertRowid, message: 'Avatar saved successfully' });
  } catch (error) {
    console.error('Error saving avatar:', error);
    return NextResponse.json({ error: 'Failed to save avatar' }, { status: 500 });
  }
}

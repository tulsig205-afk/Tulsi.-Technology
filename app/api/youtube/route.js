import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Khuni Monday channel ID
    const channelId = 'UCIplaY7Mxw_fgY1HnQLPuOg';
    const url = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
    
    const res = await fetch(url, {
      next: { revalidate: 3600 } // Cache for 1 hour to prevent YouTube API rate limiting
    });
    
    if (!res.ok) {
      throw new Error(`Failed to fetch RSS feed: ${res.status}`);
    }
    
    const xml = await res.text();
    const entries = [];
    const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;
    let match;
    
    while ((match = entryRegex.exec(xml)) !== null) {
      const entryHtml = match[1];
      const videoIdMatch = entryHtml.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
      const titleMatch = entryHtml.match(/<title>([^<]+)<\/title>/);
      const publishedMatch = entryHtml.match(/<published>([^<]+)<\/published>/);
      const thumbnailMatch = entryHtml.match(/<media:thumbnail[^>]+url="([^"]+)"/);
      
      if (videoIdMatch && titleMatch) {
        const videoId = videoIdMatch[1];
        // Clean up title text (like removing CDATA wrappers or weird symbols if any)
        let title = titleMatch[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').trim();
        // Decode simple HTML entities that might appear in title
        title = title
          .replace(/&amp;/g, '&')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, "'");
          
        entries.push({
          id: videoId,
          title,
          published: publishedMatch ? publishedMatch[1] : new Date().toISOString(),
          image: thumbnailMatch ? thumbnailMatch[1] : `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
          link: `https://www.youtube.com/watch?v=${videoId}`
        });
      }
    }
    
    return NextResponse.json({ success: true, videos: entries });
  } catch (error) {
    console.error('Error fetching YouTube feed:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch YouTube content' },
      { status: 500 }
    );
  }
}

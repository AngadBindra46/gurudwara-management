/**
 * YouTube Live Streaming Integration
 *
 * This module provides functions to interact with YouTube Data API
 * for live streaming and video management.
 */

interface YouTubeVideo {
  id: string
  title: string
  description: string
  publishedAt: string
  thumbnailUrl: string
  viewCount: string
  likeCount: string
}

interface LiveStream {
  id: string
  title: string
  description: string
  isLive: boolean
  viewerCount: number
  scheduledStartTime?: string
}

/**
 * Get live stream status
 */
export async function getLiveStreamStatus(): Promise<LiveStream | null> {
  const apiKey = process.env.YOUTUBE_API_KEY
  const channelId = process.env.YOUTUBE_CHANNEL_ID

  if (!apiKey || !channelId) {
    console.error('YouTube API credentials not configured')
    return null
  }

  try {
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&type=video&eventType=live&key=${apiKey}`
    )

    const data = await response.json()

    if (data.items && data.items.length > 0) {
      const video = data.items[0]
      return {
        id: video.id.videoId,
        title: video.snippet.title,
        description: video.snippet.description,
        isLive: true,
        viewerCount: 0, // Would need to fetch from video details
      }
    }

    return null
  } catch (error) {
    console.error('Error fetching live stream:', error)
    return null
  }
}

/**
 * Get recent videos from the channel
 */
export async function getRecentVideos(maxResults: number = 10): Promise<YouTubeVideo[]> {
  const apiKey = process.env.YOUTUBE_API_KEY
  const channelId = process.env.YOUTUBE_CHANNEL_ID

  if (!apiKey || !channelId) {
    console.error('YouTube API credentials not configured')
    return []
  }

  try {
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&type=video&order=date&maxResults=${maxResults}&key=${apiKey}`
    )

    const data = await response.json()

    if (data.items) {
      return data.items.map((item: any) => ({
        id: item.id.videoId,
        title: item.snippet.title,
        description: item.snippet.description,
        publishedAt: item.snippet.publishedAt,
        thumbnailUrl: item.snippet.thumbnails.high.url,
        viewCount: '0',
        likeCount: '0',
      }))
    }

    return []
  } catch (error) {
    console.error('Error fetching recent videos:', error)
    return []
  }
}

/**
 * Get upcoming scheduled streams
 */
export async function getUpcomingStreams(): Promise<LiveStream[]> {
  const apiKey = process.env.YOUTUBE_API_KEY
  const channelId = process.env.YOUTUBE_CHANNEL_ID

  if (!apiKey || !channelId) {
    console.error('YouTube API credentials not configured')
    return []
  }

  try {
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&type=video&eventType=upcoming&key=${apiKey}`
    )

    const data = await response.json()

    if (data.items) {
      return data.items.map((item: any) => ({
        id: item.id.videoId,
        title: item.snippet.title,
        description: item.snippet.description,
        isLive: false,
        viewerCount: 0,
        scheduledStartTime: item.snippet.publishedAt,
      }))
    }

    return []
  } catch (error) {
    console.error('Error fetching upcoming streams:', error)
    return []
  }
}
